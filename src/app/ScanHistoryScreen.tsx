import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { AppButton } from '../components/AppButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { getCropById, getDiseaseById } from '../data/crops';
import { useScanHistory, type ScanRecord } from './ScanHistoryContext';
import { colors, gradients, radii, shadows } from '../theme';
import { useResponsive } from '../theme/responsive';

const formatFallbackLabel = (value: string) =>
  value === 'Unknown' ? 'Unknown leaf' : value.replace(/_{2,}/g, ' · ').replace(/_/g, ' ');

const formatDate = (timestamp: number) =>
  new Date(timestamp).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

const ScanHistoryScreen = () => {
  const navigation = useNavigation();
  const { gutter, isCompact } = useResponsive();
  const { history, isLoaded, clearHistory } = useScanHistory();

  const confirmClear = () => {
    if (Platform.OS === 'web') {
      const confirmed =
        typeof window !== 'undefined' &&
        window.confirm(
          'Clear scan history?\n\nThis removes every saved result from this browser. It cannot be undone.',
        );
      if (confirmed) {
        clearHistory();
      }
      return;
    }

    Alert.alert(
      'Clear scan history?',
      'This removes every saved result from this device. It cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear all', style: 'destructive', onPress: clearHistory },
      ],
    );
  };

  const renderRecord = (record: ScanRecord) => {
    const guide = record.diseaseId ? getDiseaseById(record.diseaseId) : undefined;
    const crop = guide ? getCropById(guide.cropId) : undefined;
    const recognized = Boolean(guide);
    const title = guide?.name ?? formatFallbackLabel(record.modelLabel);
    const confidence = Math.min(Math.max(Number(record.confidence) || 0, 0), 100);

    return (
      <View key={record.id} style={[styles.card, shadows.card]}>
        <View style={styles.cardTop}>
          <View style={[styles.thumbWrap, { backgroundColor: crop?.tint ?? colors.surfaceMuted }]}>
            <Image source={{ uri: record.imageUri }} style={styles.thumb} resizeMode="cover" />
          </View>
          <View style={styles.cardCopy}>
            <View style={styles.metaRow}>
              <Text style={[styles.metaText, crop && { color: crop.accent }]}>
                {crop ? `${crop.shortName} · ${guide?.category}` : 'Unidentified photo'}
              </Text>
              <Text style={styles.dateText}>{formatDate(record.createdAt)}</Text>
            </View>
            <Text style={styles.cardTitle}>{title}</Text>
            <View style={styles.confidenceRow}>
              <View
                style={[
                  styles.confidenceBadge,
                  { backgroundColor: recognized ? colors.primarySoft : colors.amberSoft },
                ]}
              >
                <Ionicons
                  name={recognized ? 'analytics-outline' : 'help-circle-outline'}
                  size={13}
                  color={recognized ? colors.primary : colors.wheat}
                />
                <Text
                  style={[
                    styles.confidenceText,
                    { color: recognized ? colors.primary : colors.wheat },
                  ]}
                >
                  {recognized ? `${confidence.toFixed(1)}% model confidence` : 'No reliable match'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {record.symptoms ? (
          <Text style={styles.symptoms} numberOfLines={3}>
            {record.symptoms}
          </Text>
        ) : null}

        {guide ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Open ${guide.name} guide`}
            hitSlop={8}
            onPress={() => navigation.navigate('DiseaseDetail', { diseaseId: guide.id })}
            style={({ pressed }) => [styles.guideLink, pressed && styles.pressed]}
          >
            <Text style={[styles.guideLinkText, { color: crop?.accent ?? colors.primary }]}>
              Open matched guide
            </Text>
            <Ionicons name="arrow-forward" size={15} color={crop?.accent ?? colors.primary} />
          </Pressable>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Start another scan"
            hitSlop={8}
            onPress={() => navigation.navigate('PredictionScreen')}
            style={({ pressed }) => [styles.guideLink, pressed && styles.pressed]}
          >
            <Text style={styles.guideLinkText}>Try a clearer photo</Text>
            <Ionicons name="camera-outline" size={15} color={colors.primary} />
          </Pressable>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <LinearGradient colors={gradients.screen} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.content, { paddingHorizontal: gutter, maxWidth: isCompact ? 760 : 840 }]}>
          <ScreenHeader
            eyebrow="Your activity"
            title="Scan history"
            subtitle="Revisit recent AI-assisted checks and open the guide that matched each photo."
            onBack={() => navigation.goBack()}
            compact={isCompact}
          />

          {!isLoaded ? (
            <View style={styles.loading}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={styles.loadingText}>Loading your scans…</Text>
            </View>
          ) : history.length === 0 ? (
            <View style={[styles.empty, shadows.card]}>
              <LinearGradient colors={gradients.primary} style={styles.emptyIcon}>
                <Ionicons name="time-outline" size={37} color={colors.white} />
              </LinearGradient>
              <Text style={styles.emptyTitle}>No scans yet</Text>
              <Text style={styles.emptyText}>
                Your completed checks will appear here, so you can compare results and return to
                the matching disease guide later.
              </Text>
              <AppButton
                label="Scan your first crop"
                icon="scan-outline"
                trailingIcon="arrow-forward"
                onPress={() => navigation.navigate('PredictionScreen')}
                style={styles.emptyButton}
              />
            </View>
          ) : (
            <>
              <View style={styles.historyBar}>
                <View style={styles.historyCount}>
                  <Ionicons name="layers-outline" size={18} color={colors.primary} />
                  <Text style={styles.historyCountText}>
                    {history.length} saved {history.length === 1 ? 'scan' : 'scans'}
                  </Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  onPress={confirmClear}
                  hitSlop={10}
                  style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
                >
                  <Ionicons name="trash-outline" size={15} color={colors.danger} />
                  <Text style={styles.clearText}>Clear history</Text>
                </Pressable>
              </View>
              {history.map(renderRecord)}
              <View style={styles.note}>
                <Ionicons name="phone-portrait-outline" size={18} color={colors.primary} />
                <Text style={styles.noteText}>
                  {Platform.OS === 'web'
                    ? 'History is stored in this browser. Up to 30 recent scans are kept.'
                    : 'History is stored on this device. Up to 30 recent scans are kept.'}
                </Text>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingTop: 14, paddingBottom: 38 },
  content: { width: '100%', alignSelf: 'center' },
  loading: { alignItems: 'center', paddingVertical: 60, gap: 12 },
  loadingText: { color: colors.muted, fontSize: 14, fontWeight: '600' },
  empty: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    paddingHorizontal: 24,
    paddingVertical: 34,
  },
  emptyIcon: {
    width: 82,
    height: 82,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emptyTitle: { color: colors.ink, fontSize: 22, fontWeight: '800', letterSpacing: -0.4 },
  emptyText: { color: colors.muted, fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 8, maxWidth: 380 },
  emptyButton: { marginTop: 21, width: '100%', maxWidth: 320 },
  historyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 14,
  },
  historyCount: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  historyCountText: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  clearButton: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 5 },
  clearText: { color: colors.danger, fontSize: 12, fontWeight: '800' },
  pressed: { opacity: 0.58 },
  card: { backgroundColor: colors.surface, borderRadius: radii.lg, padding: 14, marginBottom: 13 },
  cardTop: { flexDirection: 'row', gap: 12 },
  thumbWrap: { width: 82, height: 82, borderRadius: radii.md, overflow: 'hidden' },
  thumb: { width: '100%', height: '100%' },
  cardCopy: { flex: 1, minWidth: 0 },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 },
  metaText: { color: colors.primary, fontSize: 10, fontWeight: '800', letterSpacing: 0.7, textTransform: 'uppercase' },
  dateText: { color: colors.muted, fontSize: 10, fontWeight: '600' },
  cardTitle: { color: colors.ink, fontSize: 17, lineHeight: 22, fontWeight: '800', letterSpacing: -0.25, marginTop: 5 },
  confidenceRow: { flexDirection: 'row', marginTop: 7 },
  confidenceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  confidenceText: { fontSize: 10, fontWeight: '800' },
  symptoms: { color: colors.inkSoft, fontSize: 13, lineHeight: 19, marginTop: 11 },
  guideLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 11,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  guideLinkText: { color: colors.primary, fontSize: 12, fontWeight: '800' },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.lg,
    padding: 14,
    marginTop: 4,
  },
  noteText: { flex: 1, color: colors.inkSoft, fontSize: 12, lineHeight: 18, fontWeight: '500' },
});

export default ScanHistoryScreen;
