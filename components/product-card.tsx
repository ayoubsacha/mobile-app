import { Image } from 'expo-image';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeInUp,
  FadeOutLeft,
  interpolate,
  interpolateColor,
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { Product } from '@/data/products';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ProductCardProps = {
  product: Product;
  isFavorite: boolean;
  isRemoving?: boolean;
  index: number;
  onToggleFavorite: (productId: string) => void;
};

export function ProductCard({
  product,
  isFavorite,
  isRemoving = false,
  index,
  onToggleFavorite,
}: ProductCardProps) {
  const colorScheme = useColorScheme();
  const scale = useSharedValue(1);
  const removeProgress = useSharedValue(0);
  const isDark = colorScheme === 'dark';

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const removalStyle = useAnimatedStyle(() => {
    const progress = removeProgress.value;

    return {
      backgroundColor: interpolateColor(
        progress,
        [0, 0.28, 1],
        [isDark ? '#1F2937' : '#FFFFFF', isDark ? '#3B1F24' : '#FEE2E2', isDark ? '#1F2937' : '#FFFFFF']
      ),
      opacity: interpolate(progress, [0, 0.35, 1], [1, 1, 0]),
      transform: [
        { translateX: interpolate(progress, [0, 0.22, 1], [0, 10, -120]) },
        { scale: interpolate(progress, [0, 0.22, 1], [1, 1.02, 0.92]) },
        { rotateZ: `${interpolate(progress, [0, 1], [0, -2])}deg` },
      ],
    };
  });

  useEffect(() => {
    removeProgress.value = isRemoving
      ? withSequence(
          withTiming(0.28, { duration: 90, easing: Easing.out(Easing.quad) }),
          withTiming(1, { duration: 260, easing: Easing.in(Easing.cubic) })
        )
      : withTiming(0, { duration: 120 });
  }, [isRemoving, removeProgress]);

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
      layout={LinearTransition.springify().damping(18).stiffness(180)}
      style={[
        styles.card,
        {
          backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
          borderColor: isDark ? '#374151' : '#E5E7EB',
        },
        removalStyle,
      ]}>
      <Image contentFit="cover" source={product.image} style={styles.thumbnail} transition={120} />

      <View style={styles.content}>
        <Text selectable style={[styles.title, { color: isDark ? '#F9FAFB' : '#111827' }]}>
          {product.title}
        </Text>
        <Text selectable style={styles.price}>
          {product.price}
        </Text>
        <Text selectable style={[styles.meta, { color: isDark ? '#D1D5DB' : '#6B7280' }]}>
          {product.city} - {product.condition}
        </Text>
      </View>

      <Pressable
        accessibilityLabel={
          isRemoving
            ? 'Retrait du favori en cours'
            : isFavorite
              ? 'Retirer des favoris'
              : 'Ajouter aux favoris'
        }
        accessibilityRole="button"
        disabled={isRemoving}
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
    boxShadow: '0 1px 2px rgba(15, 23, 42, 0.08)',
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
    overflow: 'hidden',
    width: 72,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
});
