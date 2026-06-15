import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInUp,
  FadeOutLeft,
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { Product } from '@/data/products';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ProductCardProps = {
  product: Product;
  isFavorite: boolean;
  index: number;
  onToggleFavorite: (productId: string) => void;
};

export function ProductCard({ product, isFavorite, index, onToggleFavorite }: ProductCardProps) {
  const colorScheme = useColorScheme();
  const scale = useSharedValue(1);
  const isDark = colorScheme === 'dark';

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  function handleToggleFavorite() {
    scale.value = withSequence(
      withSpring(1.25, { damping: 8, stiffness: 260 }),
      withSpring(1, { damping: 10, stiffness: 260 })
    );

    onToggleFavorite(product.id);
  }

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 40).duration(220)}
      exiting={FadeOutLeft.duration(220)}
      layout={LinearTransition.duration(180)}
      style={[
        styles.card,
        {
          backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
          borderColor: isDark ? '#374151' : '#E5E7EB',
        },
      ]}>
      <View style={[styles.thumbnail, { backgroundColor: product.accentColor }]} />

      <View style={styles.content}>
        <Text selectable style={[styles.title, { color: isDark ? '#F9FAFB' : '#111827' }]}>
          {product.title}
        </Text>
        <Text selectable style={styles.price}>
          {product.price}
        </Text>
        <Text selectable style={[styles.meta, { color: isDark ? '#D1D5DB' : '#6B7280' }]}>
          {product.city} · {product.condition}
        </Text>
      </View>

      <Pressable
        accessibilityLabel={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        accessibilityRole="button"
        onPress={handleToggleFavorite}
        style={styles.favoriteButton}>
        <Animated.View style={heartStyle}>
          <IconSymbol
            color={isFavorite ? '#DC2626' : isDark ? '#D1D5DB' : '#6B7280'}
            name={isFavorite ? 'heart.fill' : 'heart'}
            size={28}
          />
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    borderCurve: 'continuous',
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: 12,
    minHeight: 96,
    padding: 12,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  favoriteButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  meta: {
    fontSize: 13,
    lineHeight: 18,
  },
  price: {
    color: '#DC2626',
    fontSize: 16,
    fontVariant: ['tabular-nums'],
    fontWeight: '700',
    lineHeight: 22,
  },
  thumbnail: {
    borderCurve: 'continuous',
    borderRadius: 8,
    height: 72,
    width: 72,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
});
