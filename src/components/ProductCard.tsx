import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/catalogue';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cover}>
        {/* The lime cover stays visible if the image URL is slow or fails to load. */}
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
      </View>
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            onPress={() => onAdd(product)}
            style={({ pressed }) => [styles.add, pressed && styles.pressed]}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cover: { aspectRatio: 1.45, backgroundColor: colors.lime },
  image: { width: '100%', height: '100%' },
  details: { flex: 1, padding: 11, gap: 5 },
  name: { color: colors.ink, fontSize: 16, fontWeight: '700', lineHeight: 20 },
  quantity: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 5,
    marginTop: 'auto',
    paddingTop: 4,
  },
  price: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  add: {
    minWidth: 56,
    minHeight: 44,
    paddingHorizontal: 9,
    backgroundColor: colors.lime,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addText: { color: colors.ink, fontSize: 12, fontWeight: '800', letterSpacing: 0.5 },
  pressed: { opacity: 0.7 },
});
