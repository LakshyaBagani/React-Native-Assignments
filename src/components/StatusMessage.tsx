import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

type StatusMessageProps = {
  title: string;
  message?: string;
  loading?: boolean;
  tone?: 'neutral' | 'error';
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
};

/** The card used for loading, error, empty and not-found states. */
export default function StatusMessage({
  title,
  message,
  loading = false,
  tone = 'neutral',
  actionLabel,
  onAction,
  children,
}: StatusMessageProps) {
  return (
    <View
      style={[styles.card, tone === 'error' && styles.errorCard]}
      accessibilityLiveRegion={tone === 'error' ? 'assertive' : 'polite'}
    >
      <View style={styles.titleRow}>
        {loading && <ActivityIndicator color={colors.pine} />}
        <Text style={styles.title} accessibilityRole={loading ? 'text' : 'header'}>{title}</Text>
      </View>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    gap: 8,
    padding: 18,
  },
  errorCard: { borderColor: '#D9A79A', backgroundColor: '#FFF7F2' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { flexShrink: 1, color: colors.ink, fontSize: 19, fontWeight: '700' },
  message: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  action: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 14,
    marginTop: 4,
    backgroundColor: colors.lime,
    borderRadius: 10,
  },
  actionText: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  pressed: { opacity: 0.7 },
});
