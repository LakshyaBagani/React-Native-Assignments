import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, headingFont, maxContentWidth } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title} accessibilityRole="header">Explore</Text>
        <Text style={styles.intro}>Campus essentials for every part of your day.</Text>
        <View style={styles.guide}>
          <Text style={styles.guideTitle} accessibilityRole="header">Between lectures</Text>
          <Text style={styles.guideText}>Head to Home to browse supplies for your next class or study break.</Text>
        </View>
        <View style={styles.guide}>
          <Text style={styles.guideTitle} accessibilityRole="header">Late library sessions</Text>
          <Text style={styles.guideText}>Keep a reusable bottle and an easy snack in your bag for longer days.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: maxContentWidth,
    padding: 20,
    paddingBottom: 28,
    gap: 12,
  },
  title: { color: colors.ink, fontFamily: headingFont, fontSize: 42 },
  intro: { color: colors.muted, fontSize: 16, lineHeight: 23, marginBottom: 8 },
  guide: {
    padding: 18,
    gap: 6,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
  },
  guideTitle: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  guideText: { color: colors.muted, fontSize: 15, lineHeight: 22 },
});
