import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import StatusMessage from '@/components/StatusMessage';
import { colors, headingFont, maxContentWidth } from '@/constants/theme';
import type { Category } from '@/types/category';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

type CategoryRow = { id: number | string; name: string; image: string };

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const [categoryList, setCategoryList] = useState<Category[]>([]);
  // Without a client there is nothing to load, so start in the configuration error state.
  const [loading, setLoading] = useState(supabase !== null);
  const [error, setError] = useState(supabase ? '' : (supabaseConfigError ?? 'Supabase is not configured.'));
  const [attempt, setAttempt] = useState(0);

  // Fetch the categories once per mount, and again after Try again.
  useEffect(() => {
    const client = supabase;
    if (!client) return;

    let active = true;

    const loadCategories = async () => {
      try {
        const { data, error: requestError } = await client
          .from('category')
          .select('id, name, image')
          .order('id', { ascending: true });
        if (!active) return;
        if (requestError) {
          setCategoryList([]);
          setError(requestError.message);
        } else {
          const rows = (data ?? []) as CategoryRow[];
          setCategoryList(rows.map((row) => ({ id: String(row.id), name: row.name, image: row.image })));
        }
      } catch (cause) {
        if (!active) return;
        setCategoryList([]);
        setError(cause instanceof Error ? cause.message : String(cause));
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadCategories();
    // Ignore a response that arrives after the screen unmounts or a newer request starts.
    return () => {
      active = false;
    };
  }, [attempt]);

  function retryCategories() {
    setLoading(true);
    setError('');
    setAttempt((count) => count + 1);
  }

  function handleCategoryPress(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark} accessible={false}>
              <View style={styles.bookPage} />
              <View style={styles.bookPage} />
            </View>
            <Text style={styles.brand}>CampusStore</Text>
          </View>
          <View style={styles.location}>
            <View style={styles.locationDot} />
            <Text style={styles.locationText}>North Campus</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroArch} />
          <View style={[styles.heroArch, styles.innerArch]} />
          <Text style={styles.heroTitle} accessibilityRole="header">
            Ready for your next class?
          </Text>
          <Text style={styles.heroText}>The little things that get you through the day.</Text>
        </View>

        <View style={styles.search}>
          <View style={styles.searchIcon}>
            <View style={styles.searchRing} />
            <View style={styles.searchHandle} />
          </View>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Try notebooks or snacks"
            placeholderTextColor={colors.muted}
            accessibilityLabel="Search campus essentials"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <Text style={styles.clearText}>×</Text>
            </Pressable>
          )}
        </View>
        {trimmedQuery.length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {trimmedQuery}</Text>
        )}

        <View style={styles.categories}>
          <Text style={styles.sectionTitle} accessibilityRole="header">Shop by Category</Text>
          <Text style={styles.sectionText}>Find what you need for class, breaks and campus life.</Text>
          {loading ? (
            <View style={styles.status}>
              <StatusMessage loading title="Loading categories…" />
            </View>
          ) : error ? (
            <View style={styles.status}>
              <StatusMessage
                tone="error"
                title="Couldn’t load categories"
                message={error}
                actionLabel={supabase ? 'Try again' : undefined}
                onAction={supabase ? retryCategories : undefined}
              />
            </View>
          ) : categoryList.length === 0 ? (
            <View style={styles.status}>
              <StatusMessage
                title="No categories yet"
                message="The catalogue is empty. New shelves appear here as soon as they are added."
              />
            </View>
          ) : (
            <View style={styles.categoryGrid}>
              {categoryList.map((category) => (
                <View style={styles.categoryCell} key={category.id}>
                  <CategoryCard category={category} onPress={handleCategoryPress} />
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: maxContentWidth,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: colors.pine,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  bookPage: {
    width: 7,
    height: 12,
    borderRadius: 2,
    backgroundColor: colors.lime,
  },
  brand: {
    color: colors.ink,
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  locationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.pine,
  },
  locationText: {
    color: colors.pine,
    fontSize: 12,
    fontWeight: '600',
  },
  hero: {
    backgroundColor: colors.pine,
    borderRadius: 22,
    overflow: 'hidden',
    padding: 21,
    gap: 10,
  },
  heroArch: {
    position: 'absolute',
    right: -28,
    bottom: -66,
    width: 140,
    height: 202,
    borderRadius: 70,
    borderColor: '#53705D',
    borderWidth: 1,
    transform: [{ rotate: '25deg' }],
  },
  innerArch: {
    right: -12,
    bottom: -75,
    width: 106,
    height: 190,
    borderRadius: 53,
  },
  heroTitle: {
    fontFamily: headingFont,
    color: colors.lime,
    fontSize: 44,
    lineHeight: 45,
    letterSpacing: -1.4,
    maxWidth: 310,
  },
  heroText: {
    color: colors.surface,
    fontSize: 14,
    lineHeight: 21,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 52,
    marginTop: 14,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
  },
  searchIcon: {
    width: 18,
    height: 19,
  },
  searchRing: {
    width: 13,
    height: 13,
    borderColor: colors.pine,
    borderWidth: 1.6,
    borderRadius: 7,
  },
  searchHandle: {
    position: 'absolute',
    left: 11,
    top: 12,
    width: 7,
    height: 1.6,
    borderRadius: 1,
    backgroundColor: colors.pine,
    transform: [{ rotate: '45deg' }],
  },
  searchInput: {
    flex: 1,
    color: colors.ink,
    fontSize: 15,
    paddingVertical: 13,
  },
  clearButton: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -8,
  },
  clearText: { color: colors.pine, fontSize: 25 },
  searchPreview: { color: colors.muted, fontSize: 14, marginTop: 9 },
  categories: {
    marginTop: 23,
    gap: 5,
  },
  sectionTitle: {
    color: colors.ink,
    fontFamily: headingFont,
    fontSize: 30,
    letterSpacing: -0.5,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginTop: 10,
  },
  categoryCell: { width: '48%' },
  status: { marginTop: 10 },
  sectionText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
});
