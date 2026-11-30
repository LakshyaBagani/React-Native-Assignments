import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { colors, headingFont, maxContentWidth } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';
import { Alert } from '@/utils/alert';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    Alert.alert(product.name, 'Cart is coming soon.');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.content}
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columns}
          renderItem={({ item }) => (
            <View style={styles.cell}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.title} accessibilityRole="header">{category.name}</Text>
              <Text style={styles.count}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.message}>
              <Text style={styles.messageTitle} accessibilityRole="header">No products yet</Text>
              <Text style={styles.messageText}>This shelf is empty. Check back for new campus essentials.</Text>
            </View>
          }
        />
      ) : (
        <View style={styles.content}>
          <View style={styles.message}>
            <Text style={styles.messageTitle} accessibilityRole="header">Category not found</Text>
            <Text style={styles.messageText}>This shelf isn’t in the CampusStore catalog.</Text>
            <Link href="/" dismissTo asChild>
              <Pressable style={styles.homeButton} accessibilityRole="link">
                <Text style={styles.homeText}>Back to Home</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  list: { alignSelf: 'center', width: '100%', maxWidth: maxContentWidth },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: maxContentWidth,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
  },
  columns: { justifyContent: 'space-between', marginBottom: 12 },
  cell: { width: '48%' },
  listHeader: { gap: 8, marginBottom: 16 },
  count: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: colors.lime,
    color: colors.pine,
    fontSize: 13,
    fontWeight: '700',
  },
  title: { color: colors.ink, fontFamily: headingFont, fontSize: 40, letterSpacing: -0.7 },
  message: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    gap: 8,
    padding: 18,
  },
  messageTitle: { color: colors.ink, fontSize: 19, fontWeight: '700' },
  messageText: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  homeButton: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 14,
    marginTop: 4,
    backgroundColor: colors.lime,
    borderRadius: 10,
  },
  homeText: { color: colors.ink, fontSize: 14, fontWeight: '700' },
});
