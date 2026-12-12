import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import type { Category } from '@/types/category';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.cover}>
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
      </View>
      <View style={styles.caption}>
        <Text style={styles.name}>{category.name}</Text>
        <Text style={styles.arrow} accessible={false}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    flex: 1,
  },
  pressed: { opacity: 0.75 },
  cover: {
    aspectRatio: 1.6,
    backgroundColor: colors.lime,
  },
  image: { width: '100%', height: '100%' },
  caption: {
    minHeight: 46,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 11,
    gap: 5,
  },
  name: { flex: 1, fontSize: 15, fontWeight: '700', color: colors.ink },
  arrow: { color: colors.pine, fontSize: 20, lineHeight: 22 },
});
