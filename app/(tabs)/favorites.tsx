import { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '@/components/product-card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useFavorites } from '@/context/favorites-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

const REMOVE_ANIMATION_DURATION = 380;

export default function FavoritesScreen() {
  const colorScheme = useColorScheme();
  const { favoriteProducts, isFavorite, removeFavorite } = useFavorites();
  const [removingIds, setRemovingIds] = useState<string[]>([]);
  const isDark = colorScheme === 'dark';
  const removingIdSet = useMemo(() => new Set(removingIds), [removingIds]);

  const handleRemoveFavorite = useCallback(
    (productId: string) => {
      setRemovingIds((currentIds) => {
        if (currentIds.includes(productId)) {
          return currentIds;
        }

        return [...currentIds, productId];
      });

      setTimeout(() => {
        removeFavorite(productId);
        setRemovingIds((currentIds) => currentIds.filter((id) => id !== productId));
      }, REMOVE_ANIMATION_DURATION);
    },
    [removeFavorite]
  );

  return (
    <FlatList
      ListEmptyComponent={
        <View style={styles.emptyState}>
          <View
            style={[
              styles.emptyIcon,
              { backgroundColor: isDark ? '#2F1F25' : '#FEE2E2' },
            ]}>
            <IconSymbol color="#DC2626" name="heart" size={34} />
          </View>
          <Text selectable style={[styles.emptyTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Aucun favori
          </Text>
          <Text selectable style={[styles.emptyText, { color: isDark ? '#D1D5DB' : '#6B7280' }]}>
            Appuyez sur le coeur pour garder une annonce ici.
          </Text>
        </View>
      }
      contentContainerStyle={[styles.list, favoriteProducts.length === 0 && styles.emptyList]}
      contentInsetAdjustmentBehavior="automatic"
      data={favoriteProducts}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => {
        const isRemoving = removingIdSet.has(item.id);

        return (
          <ProductCard
            index={index}
            isFavorite={!isRemoving && isFavorite(item.id)}
            isRemoving={isRemoving}
            onToggleFavorite={handleRemoveFavorite}
            product={item}
          />
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  emptyList: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    flex: 1,
    gap: 10,
    justifyContent: 'center',
    padding: 24,
  },
  emptyIcon: {
    alignItems: 'center',
    borderCurve: 'continuous',
    borderRadius: 8,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 21,
    maxWidth: 280,
    textAlign: 'center',
  },
  list: {
    gap: 12,
    padding: 16,
  },
});
