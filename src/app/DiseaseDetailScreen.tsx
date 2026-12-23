import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { AppButton, type IconName } from '../components/AppButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { getCropById, getDiseaseById, type DiseaseCategory } from '../data/crops';
import type { RootStackParamList } from '../Navigation/types';
import { colors, gradients, radii, shadows } from '../theme';
import { useResponsive } from '../theme/responsive';

const categoryIcons: Record<DiseaseCategory, IconName> = {
  Healthy: 'shield-checkmark-outline',
  Fungal: 'leaf-outline',
  Bacterial: 'bug-outline',
  Viral: 'pulse-outline',
  Oomycete: 'water-outline',
};

const DiseaseDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'DiseaseDetail'>>();
  const { gutter, contentWidth, isCompact, isTablet } = useResponsive();
  const guide = getDiseaseById(route.params.diseaseId);

  if (!guide) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <View style={[styles.missing, { paddingHorizontal: gutter }]}>
          <Ionicons name="document-text-outline" size={46} color={colors.muted} />
          <Text style={styles.missingTitle}>Guide not found</Text>
          <Text style={styles.missingText}>This guide may have moved or is no longer in the catalog.</Text>
          <AppButton label="Go back" icon="arrow-back" onPress={() => navigation.goBack()} />
        </View>
      </SafeAreaView>
    );
  }

  const crop = getCropById(guide.cropId);
  const healthy = guide.category === 'Healthy';
  const gap = isCompact ? 12 : 16;
  const cardWidth = isTablet ? Math.floor((contentWidth - gap) / 2) : contentWidth;

  const sections: { title: string; body: string; icon: IconName; color: string; tint: string }[] = [
    {
      title: healthy ? 'Healthy signs' : 'What to look for',
      body: guide.symptoms,
      icon: healthy ? 'checkmark-circle-outline' : 'search-outline',
      color: crop.accent,
      tint: crop.tint,
    },
    {
      title: healthy ? 'Why it matters' : 'What causes it',
      body: guide.cause,
      icon: healthy ? 'heart-outline' : 'analytics-outline',
      color: '#3D7890',
      tint: '#E4F1F5',
    },
    {
      title: healthy ? 'Keep it thriving' : 'How to manage it',
      body: guide.management,
      icon: 'medkit-outline',
      color: colors.primary,
      tint: colors.primarySoft,
    },
    {
      title: healthy ? 'Scout & protect' : 'Prevent it next season',
      body: guide.prevention,
      icon: 'shield-checkmark-outline',
      color: '#9B6B28',
      tint: colors.wheatSoft,
    },
  ];

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <LinearGradient colors={gradients.screen} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.content, { paddingHorizontal: gutter }]}>
          <ScreenHeader
            eyebrow={`${crop.name} · ${guide.category}`}
            title={guide.name}
            subtitle={
              healthy
                ? 'A healthy plant reference for field comparison.'
                : 'Signs, causes, management, and prevention in one guide.'
            }
            onBack={() => navigation.goBack()}
            compact={isCompact}
          />

          <LinearGradient colors={gradients.hero} style={styles.hero}>
            <View style={styles.heroGlow} />
            <View style={[styles.heroIcon, { backgroundColor: crop.tint }]}>
              <Ionicons name={categoryIcons[guide.category]} size={30} color={crop.accent} />
            </View>
            <View style={styles.heroCopy}>
              <View style={styles.heroPills}>
                <View style={styles.heroPill}>
                  <Text style={styles.heroPillText}>{crop.shortName}</Text>
                </View>
                <Text style={styles.heroCategory}>{guide.category}</Text>
              </View>
              <Text style={styles.heroSummary}>{guide.summary}</Text>
            </View>
          </LinearGradient>

          <View style={[styles.sections, { gap }]}>
            {sections.map((section) => (
              <View
                key={section.title}
                style={[styles.infoCard, shadows.card, { width: cardWidth }]}
              >
                <View style={styles.infoHeader}>
                  <View style={[styles.infoIcon, { backgroundColor: section.tint }]}>
                    <Ionicons name={section.icon} size={21} color={section.color} />
                  </View>
                  <Text style={styles.infoTitle}>{section.title}</Text>
                </View>
                <Text style={styles.infoBody}>{section.body}</Text>
              </View>
            ))}
          </View>

          {guide.galleryRoute ? (
            <View style={styles.galleryAction}>
              <View style={styles.galleryCopy}>
                <Text style={styles.galleryEyebrow}>SEE IT FOR YOURSELF</Text>
                <Text style={styles.galleryTitle}>Reference photo gallery</Text>
                <Text style={styles.galleryText}>
                  Compare the guide with real examples and zoom in on each photo.
                </Text>
              </View>
              <AppButton
                label="Open photo gallery"
                icon="images-outline"
                trailingIcon="arrow-forward"
                onPress={() => navigation.navigate(guide.galleryRoute!)}
              />
            </View>
          ) : null}

          <View style={styles.safety}>
            <View style={styles.safetyIcon}>
              <Ionicons name="information-circle-outline" size={22} color={colors.primary} />
            </View>
            <View style={styles.safetyCopy}>
              <Text style={styles.safetyTitle}>Use this guide as a starting point</Text>
              <Text style={styles.safetyText}>
                A photo cannot confirm every disease, and several disorders can look alike.
                For a serious outbreak, consult a local extension officer or plant diagnostic
                laboratory before applying restricted pesticides.
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [styles.backLink, pressed && styles.pressed]}
          >
            <Ionicons name="arrow-back" size={16} color={colors.primary} />
            <Text style={styles.backLinkText}>Back to previous screen</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingTop: 14, paddingBottom: 38 },
  content: { width: '100%', maxWidth: 1000, alignSelf: 'center' },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  missingTitle: { color: colors.ink, fontSize: 24, fontWeight: '800' },
  missingText: { color: colors.muted, textAlign: 'center', fontSize: 15, lineHeight: 22, marginBottom: 8 },
  hero: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    borderRadius: radii.xl,
    padding: 22,
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(214,242,125,0.09)',
    right: -70,
    top: -120,
  },
  heroIcon: { width: 62, height: 62, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  heroCopy: { flex: 1 },
  heroPills: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 11 },
  heroPill: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
  },
  heroPillText: { color: colors.white, fontSize: 11, fontWeight: '800', letterSpacing: 0.7, textTransform: 'uppercase' },
  heroCategory: { color: colors.lime, fontSize: 12, fontWeight: '700' },
  heroSummary: { color: 'rgba(255,255,255,0.86)', fontSize: 16, lineHeight: 24, fontWeight: '500' },
  sections: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 18 },
  infoCard: { backgroundColor: colors.surface, borderRadius: radii.lg, padding: 18 },
  infoHeader: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 12 },
  infoIcon: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  infoTitle: { color: colors.ink, fontSize: 17, fontWeight: '800', letterSpacing: -0.2, flex: 1 },
  infoBody: { color: colors.inkSoft, fontSize: 15, lineHeight: 23 },
  galleryAction: {
    marginTop: 18,
    padding: 18,
    borderRadius: radii.xl,
    backgroundColor: colors.primarySoft,
    gap: 16,
  },
  galleryCopy: { gap: 3 },
  galleryEyebrow: { color: colors.primary, fontSize: 10, fontWeight: '800', letterSpacing: 1.3 },
  galleryTitle: { color: colors.ink, fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  galleryText: { color: colors.inkSoft, fontSize: 14, lineHeight: 20, marginTop: 2 },
  safety: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginTop: 18,
  },
  safetyIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  safetyCopy: { flex: 1 },
  safetyTitle: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  safetyText: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 4 },
  backLink: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 22, paddingVertical: 8 },
  backLinkText: { color: colors.primary, fontSize: 13, fontWeight: '800' },
  pressed: { opacity: 0.6 },
});

export default DiseaseDetailScreen;
