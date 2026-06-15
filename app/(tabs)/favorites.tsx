import { FlatList, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '@/components/product-card';
import { useFavorites } from '@/context/favorites-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function FavoritesScreen() {
  const colorScheme = useColorScheme();
  const { favoriteProducts, isFavorite, toggleFavorite } = useFavorites();
  const isDark = colorScheme === 'dark';

  return (
    <FlatList
      ListEmptyComponent={
        <View style={styles.emptyState}>
          <Text selectable style={[styles.emptyTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Aucun favori
          </Text>
        </View>
      }
      contentContainerStyle={[styles.list, favoriteProducts.length === 0 && styles.emptyList]}
      contentInsetAdjustmentBehavior="automatic"
      data={favoriteProducts}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <ProductCard
          index={index}
          isFavorite={isFavorite(item.id)}
          onToggleFavorite={toggleFavorite}
          product={item}
        />
      )}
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
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  list: {
    gap: 12,
    padding: 16,
  },
});
