import { FlatList, StyleSheet } from 'react-native';

import { ProductCard } from '@/components/product-card';
import { products } from '@/data/products';
import { useFavorites } from '@/context/favorites-context';

export default function ProductsScreen() {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <FlatList
      contentContainerStyle={styles.list}
      contentInsetAdjustmentBehavior="automatic"
      data={products}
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
  list: {
    gap: 12,
    padding: 16,
  },
});
