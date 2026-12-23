import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ScreenHeader } from './ScreenHeader';
import type { CropInfo } from '../data/crops';
import { colors, gradients, radii, shadows } from '../theme';
import { useResponsive } from '../theme/responsive';

type CropDiseasesScreenProps = {
  crop: CropInfo;
};

const CropDiseasesScreen = ({ crop }: CropDiseasesScreenProps) => {
  const navigation = useNavigation();
  const { gutter, isCompact, isTablet } = useResponsive();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <LinearGradient colors={gradients.screen} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.content, { paddingHorizontal: gutter }]}>
          <ScreenHeader
            eyebrow="Crop health guide"
            title={`${crop.name} guides`}
            subtitle={`Recognize common ${crop.shortName.toLowerCase()} conditions and open a detailed care guide.`}
            onBack={() => navigation.goBack()}
            compact={isCompact}
          />

          <View style={[styles.introCard, { backgroundColor: crop.tint }]}>
            {crop.image ? (
              <Image source={crop.image} style={styles.introImage} resizeMode="cover" />
            ) : (
              <View style={[styles.introIcon, { backgroundColor: 'rgba(255,255,255,0.7)' }]}>
                <Ionicons name={crop.icon} size={36} color={crop.accent} />
              </View>
            )}
            <View style={styles.introCopy}>
              <Text style={[styles.introEyebrow, { color: crop.accent }]}>
                {crop.shortName} field notes
              </Text>
              <Text style={[styles.introTitle, { fontSize: isTablet ? 25 : 21 }]}>
                Know what you’re looking at.
              </Text>
              <Text style={styles.introText}>{crop.summary}</Text>
            </View>
          </View>

          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Conditions & healthy reference</Text>
            <View style={styles.listCount}>
              <Text style={[styles.listCountText, { color: crop.accent }]}>
                {crop.guides.length} guides
              </Text>
            </View>
          </View>

          {crop.guides.map((guide, index) => {
            const expanded = expandedId === guide.id;
            const healthy = guide.category === 'Healthy';
            return (
              <View key={guide.id} style={[styles.card, shadows.card]}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Open guide for ${guide.name}`}
                  onPress={() => navigation.navigate('DiseaseDetail', { diseaseId: guide.id })}
                  style={({ pressed }) => [styles.cardMain, pressed && styles.pressed]}
                >
                  <View style={[styles.iconTile, { backgroundColor: crop.tint }]}>
                    <Ionicons
                      name={healthy ? 'shield-checkmark-outline' : 'leaf-outline'}
                      size={23}
                      color={crop.accent}
                    />
                  </View>
                  <View style={styles.cardCopy}>
                    <Text style={[styles.cardIndex, { color: crop.accent }]}>
                      {String(index + 1).padStart(2, '0')}
                    </Text>
                    <Text style={styles.cardTitle}>{guide.name}</Text>
                    <View style={styles.metaRow}>
                      <View
                        style={[
                          styles.metaDot,
                          { backgroundColor: healthy ? colors.primaryBright : crop.accent },
                        ]}
                      />
                      <Text style={styles.cardMeta}>{guide.category}</Text>
                    </View>
                  </View>
                  <View style={styles.arrowTile}>
                    <Ionicons name="arrow-forward" size={18} color={colors.ink} />
                  </View>
                </Pressable>

                <View style={styles.cardFooter}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={expanded ? `Hide ${guide.name} summary` : `Read ${guide.name} summary`}
                    accessibilityState={{ expanded }}
                    hitSlop={6}
                    onPress={() => setExpandedId(expanded ? null : guide.id)}
                    style={({ pressed }) => [styles.actionButton, pressed && styles.textPressed]}
                  >
                    <Ionicons
                      name={expanded ? 'chevron-up' : 'document-text-outline'}
                      size={17}
                      color={colors.primary}
                    />
                    <Text style={styles.readButtonText}>
                      {expanded ? 'Hide summary' : 'Quick summary'}
                    </Text>
                  </Pressable>
                  {guide.galleryRoute ? (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`View ${guide.name} reference photos`}
                      hitSlop={6}
                      onPress={() => navigation.navigate(guide.galleryRoute!)}
                      style={({ pressed }) => [styles.actionButton, pressed && styles.textPressed]}
                    >
                      <Text style={styles.secondaryButtonText}>View photos</Text>
                      <Ionicons name="images-outline" size={16} color={colors.muted} />
                    </Pressable>
                  ) : (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Open full ${guide.name} guide`}
                      hitSlop={6}
                      onPress={() => navigation.navigate('DiseaseDetail', { diseaseId: guide.id })}
                      style={({ pressed }) => [styles.actionButton, pressed && styles.textPressed]}
                    >
                      <Text style={styles.secondaryButtonText}>Full guide</Text>
                      <Ionicons name="book-outline" size={16} color={colors.muted} />
                    </Pressable>
                  )}
                </View>

                {expanded ? (
                  <View style={styles.detailWrap}>
                    <View style={[styles.detailBar, { backgroundColor: crop.accent }]} />
                    <View style={styles.detailCopy}>
                      <Text style={styles.detailText}>{guide.summary}</Text>
                      <Text style={styles.detailSymptoms}>{guide.symptoms}</Text>
                      <Pressable
                        onPress={() => navigation.navigate('DiseaseDetail', { diseaseId: guide.id })}
                        style={styles.moreLink}
                      >
                        <Text style={[styles.moreLinkText, { color: crop.accent }]}>
                          See signs, causes, management & prevention
                        </Text>
                        <Ionicons name="arrow-forward" size={14} color={crop.accent} />
                      </Pressable>
                    </View>
                  </View>
                ) : null}
              </View>
            );
          })}

          <View style={styles.note}>
            <Ionicons name="information-circle-outline" size={19} color={colors.primary} />
            <Text style={styles.noteText}>
              These guides support field learning and do not replace advice from a local
              agronomist or plant diagnostic laboratory.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingTop: 14, paddingBottom: 36 },
  content: { width: '100%', maxWidth: 900, alignSelf: 'center' },
  introCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    borderRadius: radii.xl,
    padding: 15,
    marginBottom: 25,
  },
  introImage: { width: 88, height: 96, borderRadius: radii.lg, backgroundColor: colors.surfaceMuted },
  introIcon: { width: 88, height: 96, borderRadius: radii.lg, alignItems: 'center', justifyContent: 'center' },
  introCopy: { flex: 1 },
  introEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  introTitle: { color: colors.ink, lineHeight: 27, fontWeight: '800', letterSpacing: -0.4 },
  introText: { color: colors.inkSoft, fontSize: 13, lineHeight: 19, marginTop: 5 },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  listTitle: { color: colors.ink, fontSize: 18, fontWeight: '800', letterSpacing: -0.3, flexShrink: 1 },
  listCount: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  listCountText: { fontSize: 12, fontWeight: '800' },
  card: { backgroundColor: colors.surface, borderRadius: radii.lg, marginBottom: 14, overflow: 'hidden' },
  cardMain: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 15, paddingBottom: 11 },
  pressed: { opacity: 0.72, backgroundColor: colors.surfaceMuted },
  iconTile: { width: 50, height: 50, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' },
  cardCopy: { flex: 1 },
  cardIndex: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 2 },
  cardTitle: { color: colors.ink, fontSize: 17, lineHeight: 22, fontWeight: '800', letterSpacing: -0.2 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 5 },
  metaDot: { width: 6, height: 6, borderRadius: 3 },
  cardMeta: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  arrowTile: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 15,
    paddingBottom: 12,
  },
  actionButton: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 4 },
  readButtonText: { color: colors.primary, fontSize: 13, fontWeight: '800' },
  secondaryButtonText: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  textPressed: { opacity: 0.55 },
  detailWrap: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 15,
    marginBottom: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailBar: { width: 3, borderRadius: 2, opacity: 0.7 },
  detailCopy: { flex: 1 },
  detailText: { color: colors.ink, fontSize: 14, lineHeight: 21, fontWeight: '700' },
  detailSymptoms: { color: colors.inkSoft, fontSize: 13, lineHeight: 20, marginTop: 7 },
  moreLink: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 11 },
  moreLinkText: { fontSize: 12, fontWeight: '800', flexShrink: 1 },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.lg,
    padding: 15,
    marginTop: 5,
  },
  noteText: { flex: 1, color: colors.inkSoft, fontSize: 13, lineHeight: 19 },
});

export default CropDiseasesScreen;
