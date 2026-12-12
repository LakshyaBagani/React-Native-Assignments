import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import StatusMessage from '@/components/StatusMessage';
import { colors, headingFont, maxContentWidth } from '@/constants/theme';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { Alert } from '@/utils/alert';
import { isCategoryId, toCategory, toProduct, type CategoryRow, type ProductRow } from '@/utils/catalogue';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

type ScreenState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'not-found' }
  | { status: 'ready'; category: Category; products: Product[] };

// A grid slot is a real product, or null for the layout-only cell that keeps an odd last card half width.
type GridItem = { key: string; product: Product | null };

const LAYOUT_CELL_KEY = 'layout-cell';

export default function CategoryScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const routeId = typeof params.id === 'string' ? params.id.trim() : '';

  // A new key remounts the catalogue, so a different id never shows the previous category's products.
  return <CategoryCatalogue key={routeId} routeId={routeId} />;
}

function initialState(routeId: string): ScreenState {
  if (!supabase) return { status: 'error', message: supabaseConfigError ?? 'Supabase is not configured.' };
  if (!isCategoryId(routeId)) return { status: 'not-found' };
  return { status: 'loading' };
}

function CategoryCatalogue({ routeId }: { routeId: string }) {
  const [state, setState] = useState<ScreenState>(() => initialState(routeId));
  const [attempt, setAttempt] = useState(0);

  // Fetch the category and its products whenever the id changes, and again after Try again.
  useEffect(() => {
    const client = supabase;
    if (!client || !isCategoryId(routeId)) return;

    let active = true;

    const loadCatalogue = async () => {
      try {
        // The two requests do not depend on each other, so they run in parallel.
        const [categoryResult, productsResult] = await Promise.all([
          client.from('category').select('id, name, image').eq('id', routeId).maybeSingle(),
          client
            .from('products')
            .select('id, name, image, category_id, quantity, price')
            .eq('category_id', routeId)
            .order('id', { ascending: true }),
        ]);
        if (!active) return;

        const requestError = categoryResult.error ?? productsResult.error;
        if (requestError) {
          setState({ status: 'error', message: requestError.message });
        } else if (!categoryResult.data) {
          setState({ status: 'not-found' });
        } else {
          setState({
            status: 'ready',
            category: toCategory(categoryResult.data as CategoryRow),
            products: ((productsResult.data ?? []) as ProductRow[]).map(toProduct),
          });
        }
      } catch (cause) {
        if (active) setState({ status: 'error', message: cause instanceof Error ? cause.message : String(cause) });
      }
    };

    void loadCatalogue();
    // Ignore a response that arrives after the screen unmounts or a newer request starts.
    return () => {
      active = false;
    };
  }, [routeId, attempt]);

  function retry() {
    setState({ status: 'loading' });
    setAttempt((count) => count + 1);
  }

  function handleAdd(product: Product) {
    Alert.alert(product.name, 'Cart is coming soon.');
  }

  if (state.status !== 'ready') {
    return (
      <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.content}>
          {state.status === 'loading' ? (
            <StatusMessage loading title="Loading products…" />
          ) : state.status === 'error' ? (
            <StatusMessage
              tone="error"
              title="Couldn’t load this category"
              message={state.message}
              actionLabel={supabase ? 'Try again' : undefined}
              onAction={supabase ? retry : undefined}
            />
          ) : (
            <StatusMessage title="Category not found" message="This shelf isn’t in the CampusStore catalog.">
              <Link href="/" dismissTo asChild>
                <Pressable style={styles.homeButton} accessibilityRole="link">
                  <Text style={styles.homeText}>Back to Home</Text>
                </Pressable>
              </Link>
            </StatusMessage>
          )}
        </View>
      </SafeAreaView>
    );
  }

  const { category, products } = state;
  const gridItems: GridItem[] = products.map((product) => ({ key: product.id, product }));
  if (products.length % 2 === 1) gridItems.push({ key: LAYOUT_CELL_KEY, product: null });

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={gridItems}
        keyExtractor={(item) => item.key}
        numColumns={2}
        columnWrapperStyle={styles.columns}
        renderItem={({ item }) =>
          item.product ? (
            <View style={styles.cell}>
              <ProductCard product={item.product} onAdd={handleAdd} />
            </View>
          ) : (
            <View style={styles.cell} accessible={false} importantForAccessibility="no-hide-descendants" />
          )
        }
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.title} accessibilityRole="header">{category.name}</Text>
            <Text style={styles.count}>
              {products.length} {products.length === 1 ? 'item' : 'items'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <StatusMessage title="No products yet" message="This shelf is empty. Check back for new campus essentials." />
        }
      />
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
  columns: { gap: 12, marginBottom: 12 },
  // Both cells in a row share the width equally; minWidth 0 lets long names wrap instead of widening a card.
  cell: { flex: 1, minWidth: 0 },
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
