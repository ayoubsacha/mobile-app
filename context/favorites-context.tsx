import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  ReactNode,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { Product, products } from '@/data/products';

const FAVORITES_STORAGE_KEY = 'wishlist.favoriteIds.v1';

type FavoritesContextValue = {
  favoriteIds: string[];
  favoriteProducts: Product[];
  isFavorite: (productId: string) => boolean;
  removeFavorite: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function parseFavoriteIds(value: string | null) {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return Array.from(new Set(parsed.filter((id) => typeof id === 'string')));
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadFavorites() {
      const storedFavorites = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);

      if (isMounted) {
        setFavoriteIds(parseFavoriteIds(storedFavorites));
        setHasLoaded(true);
      }
    }

    loadFavorites().catch(() => {
      if (isMounted) {
        setHasLoaded(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hasLoaded) {
      return;
    }

    AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds)).catch(() => {});
  }, [favoriteIds, hasLoaded]);

  const favoriteIdSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const productById = useMemo(() => {
    return new Map(products.map((product) => [product.id, product]));
  }, []);

  const favoriteProducts = useMemo(() => {
    return favoriteIds
      .map((productId) => productById.get(productId))
      .filter((product): product is Product => Boolean(product));
  }, [favoriteIds, productById]);

  const isFavorite = useCallback(
    (productId: string) => {
      return favoriteIdSet.has(productId);
    },
    [favoriteIdSet]
  );

  const removeFavorite = useCallback((productId: string) => {
    setFavoriteIds((currentIds) => currentIds.filter((id) => id !== productId));
  }, []);

  const toggleFavorite = useCallback((productId: string) => {
    setFavoriteIds((currentIds) => {
      if (currentIds.includes(productId)) {
        return currentIds.filter((id) => id !== productId);
      }

      return [productId, ...currentIds];
    });
  }, []);

  const value = useMemo(
    () => ({
      favoriteIds,
      favoriteProducts,
      isFavorite,
      removeFavorite,
      toggleFavorite,
    }),
    [favoriteIds, favoriteProducts, isFavorite, removeFavorite, toggleFavorite]
  );

  return <FavoritesContext value={value}>{children}</FavoritesContext>;
}

export function useFavorites() {
  const context = use(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }

  return context;
}
