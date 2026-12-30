import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { AppButton } from '../components/AppButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { ALL_GUIDES, CROPS } from '../data/crops';
import { PRIVACY_POLICY_URL } from '../api/config';
import { colors, gradients, radii, shadows } from '../theme';
import { useResponsive } from '../theme/responsive';

const flowSteps = [
  { title: 'Choose a clear photo', text: 'Capture the affected plant part or choose an existing photo from your library.', icon: 'camera-outline' as const },
  { title: 'The model compares signs', text: 'Gemini vision compares visible patterns with a fixed catalog of crop conditions.', icon: 'scan-outline' as const },
  { title: 'Review the likely match', text: 'You see the proposed condition, model confidence, visible evidence, and lookalikes to compare.', icon: 'document-text-outline' as const },
];

const photoTips = [
  'Use soft, bright daylight and avoid harsh shadows.',
  'Fill most of the frame with the affected plant part in sharp focus.',
  'Photograph both the healthy edge and the affected area.',
  'Avoid filters, heavy zoom, screenshots, and photos of screens.',
];

const AboutScreen = () => {
  const navigation = useNavigation();
  const { gutter, isCompact, isTablet } = useResponsive();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <LinearGradient colors={gradients.screen} style={StyleSheet.absoluteFill} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.content, { paddingHorizontal: gutter, maxWidth: isTablet ? 920 : 780 }]}>
          <ScreenHeader
            eyebrow="Help & safety"
            title="How Crops Care works"
            subtitle="A field screening companion built to help you look closely, compare possibilities, and act responsibly."
            onBack={() => navigation.goBack()}
            compact={isCompact}
          />

          <LinearGradient colors={gradients.hero} style={styles.hero}>
            <View style={styles.heroGlow} />
            <View style={styles.heroIcon}>
              <Ionicons name="leaf-outline" size={31} color={colors.lime} />
            </View>
            <Text style={[styles.heroTitle, { fontSize: isCompact ? 27 : 33 }]}>
              Better field decisions start with a closer look.
            </Text>
            <Text style={styles.heroText}>
              Crops Care uses your photo, a carefully constrained disease catalog, and Gemini’s
              vision model to suggest a likely match. It is designed to inform your scouting and
              help you ask better questions.
            </Text>
          </LinearGradient>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>What’s inside</Text>
            <Text style={styles.sectionSubtitle}>
              {CROPS.length} crops and {ALL_GUIDES.length} guides share one connected catalog.
            </Text>
          </View>
          <View style={styles.catalogCard}>
            <View style={styles.catalogTop}>
              <View style={styles.catalogIcon}>
                <Ionicons name="library-outline" size={23} color={colors.primary} />
              </View>
              <View style={styles.catalogCopy}>
                <Text style={styles.catalogTitle}>Supported crops</Text>
                <Text style={styles.catalogText}>Tap any crop chip to open its guides.</Text>
              </View>
            </View>
            <View style={styles.cropChips}>
              {CROPS.map((crop) => (
                <Pressable
                  key={crop.id}
                  accessibilityRole="button"
                  accessibilityLabel={`Open ${crop.name} guides`}
                  hitSlop={{ top: 8, bottom: 8 }}
                  onPress={() => navigation.navigate('CropGuides', { cropId: crop.id })}
                  style={({ pressed }) => [
                    styles.cropChip,
                    { backgroundColor: crop.tint },
                    pressed && { opacity: 0.62 },
                  ]}
                >
                  <Ionicons name={crop.icon} size={14} color={crop.accent} />
                  <Text style={[styles.cropChipText, { color: crop.accent }]}>{crop.shortName}</Text>
                </Pressable>
              ))}
            </View>
            <AppButton
              label="Open crop library"
              icon="grid-outline"
              variant="soft"
              trailingIcon="arrow-forward"
              onPress={() => navigation.navigate('CropsScreen')}
              style={styles.catalogButton}
            />
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Three simple steps</Text>
          </View>
          {flowSteps.map((step, index) => (
            <View key={step.title} style={[styles.stepCard, shadows.card]}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.stepIcon}>
                <Ionicons name={step.icon} size={23} color={colors.primary} />
              </View>
              <View style={styles.stepCopy}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepText}>{step.text}</Text>
              </View>
            </View>
          ))}

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Reading the confidence score</Text>
          </View>
          <View style={[styles.confidenceCard, shadows.card]}>
            <Text style={styles.confidenceIntro}>
              The score reflects how strongly the visible evidence matches one catalog entry. It
              is the model’s calibrated estimate, not a laboratory-validated probability.
            </Text>
            {[
              { range: '90–100', label: 'Very strong visual match', color: colors.primary },
              { range: '70–89', label: 'Characteristic signs are visible', color: colors.primaryBright },
              { range: '40–69', label: 'Possible match; compare lookalikes', color: colors.amber },
              { range: 'Below 40', label: 'Weak or uncertain evidence', color: colors.danger },
            ].map((item) => (
              <View key={item.range} style={styles.legendRow}>
                <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                <Text style={styles.legendRange}>{item.range}</Text>
                <Text style={styles.legendLabel}>{item.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Better photo checklist</Text>
          </View>
          <View style={[styles.checklist, shadows.card]}>
            {photoTips.map((tip) => (
              <View key={tip} style={styles.checkRow}>
                <View style={styles.checkIcon}>
                  <Ionicons name="checkmark" size={14} color={colors.primary} />
                </View>
                <Text style={styles.checkText}>{tip}</Text>
              </View>
            ))}
          </View>

          <View style={styles.warning}>
            <View style={styles.warningHeader}>
              <Ionicons name="warning-outline" size={23} color={colors.danger} />
              <Text style={styles.warningTitle}>Important limits</Text>
            </View>
            <Text style={styles.warningText}>
              A single photo cannot confirm every disease. Nutrient deficiency, herbicide injury,
              insects, mites, weather damage, and seed-borne problems can mimic disease. This app
              does not replace a plant diagnostic lab, extension officer, or pesticide label.
            </Text>
            <Text style={styles.warningStrong}>
              Never use a pesticide unless the product is registered for that crop and the pest or
              disease has been confirmed locally.
            </Text>
          </View>

          <View style={styles.credits}>
            <View style={styles.creditsHeader}>
              <Ionicons name="images-outline" size={20} color={colors.primary} />
              <Text style={styles.creditsTitle}>Crop photography credits</Text>
            </View>
            <Text style={styles.creditsText}>
              Barley: Jamain, CC BY-SA 3.0 · Sorghum: Christian Fischer, CC BY-SA 3.0 ·
              Pearl millet: Shikoha Tautiko, CC BY-SA 4.0 · Soybean: H. Zell, CC BY-SA 3.0 ·
              Groundnut: Pollinator, CC BY-SA 3.0 · Cotton: USDA NRCS, public domain ·
              Sugarcane: 瑞丽江的河水, CC BY-SA 4.0 · Potato: H. Zell, CC BY-SA 3.0 ·
              Tomato: domdomegg, CC BY 4.0.
            </Text>
            <Text style={styles.creditsNote}>
              Photographs are from Wikimedia Commons. Source links and license details are in
              src/assets/images/crops/CREDITS.md.
            </Text>
          </View>

          <View style={styles.actions}>
            <AppButton
              label="Start a crop scan"
              icon="scan-outline"
              trailingIcon="arrow-forward"
              onPress={() => navigation.navigate('PredictionScreen')}
              style={styles.actionButton}
            />
            <AppButton
              label="View scan history"
              icon="time-outline"
              variant="secondary"
              onPress={() => navigation.navigate('ScanHistory')}
              style={styles.actionButton}
            />
            <AppButton
              label="Privacy policy"
              icon="shield-checkmark-outline"
              trailingIcon="open-outline"
              variant="secondary"
              onPress={() => {
                void Linking.openURL(PRIVACY_POLICY_URL);
              }}
              style={styles.actionButton}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingTop: 14, paddingBottom: 38 },
  content: { width: '100%', alignSelf: 'center' },
  hero: { borderRadius: radii.xl, padding: 23, overflow: 'hidden' },
  heroGlow: {
    position: 'absolute',
    width: 230,
    height: 230,
    borderRadius: 115,
    right: -80,
    top: -130,
    backgroundColor: 'rgba(214,242,125,0.1)',
  },
  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginBottom: 17,
  },
  heroTitle: { color: colors.white, lineHeight: 38, fontWeight: '800', letterSpacing: -0.65 },
  heroText: { color: 'rgba(255,255,255,0.78)', fontSize: 15, lineHeight: 23, marginTop: 10, maxWidth: 600 },
  sectionHeader: { marginTop: 27, marginBottom: 12 },
  sectionTitle: { color: colors.ink, fontSize: 21, fontWeight: '800', letterSpacing: -0.4 },
  sectionSubtitle: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 4 },
  catalogCard: { backgroundColor: colors.surface, borderRadius: radii.xl, padding: 18, borderWidth: 1, borderColor: colors.border },
  catalogTop: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  catalogIcon: { width: 44, height: 44, borderRadius: 15, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  catalogCopy: { flex: 1 },
  catalogTitle: { color: colors.ink, fontSize: 16, fontWeight: '800' },
  catalogText: { color: colors.muted, fontSize: 12, marginTop: 2 },
  cropChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  cropChip: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: radii.pill, paddingHorizontal: 10, paddingVertical: 7 },
  cropChipText: { fontSize: 12, fontWeight: '800' },
  catalogButton: { marginTop: 17 },
  stepCard: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: colors.surface, borderRadius: radii.lg, padding: 15, marginBottom: 10 },
  stepNumber: { width: 25, height: 25, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.lime },
  stepNumberText: { color: colors.primaryDark, fontSize: 11, fontWeight: '800' },
  stepIcon: { width: 43, height: 43, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  stepCopy: { flex: 1 },
  stepTitle: { color: colors.ink, fontSize: 15, fontWeight: '800' },
  stepText: { color: colors.muted, fontSize: 13, lineHeight: 18, marginTop: 3 },
  confidenceCard: { backgroundColor: colors.surface, borderRadius: radii.xl, padding: 18 },
  confidenceIntro: { color: colors.inkSoft, fontSize: 14, lineHeight: 21, marginBottom: 13 },
  legendRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.border },
  legendDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  legendRange: { width: 70, color: colors.ink, fontSize: 12, fontWeight: '800' },
  legendLabel: { flex: 1, color: colors.muted, fontSize: 12, lineHeight: 17 },
  checklist: { backgroundColor: colors.surface, borderRadius: radii.xl, padding: 17, gap: 12 },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 9 },
  checkIcon: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  checkText: { flex: 1, color: colors.inkSoft, fontSize: 14, lineHeight: 21 },
  warning: { backgroundColor: colors.dangerSoft, borderRadius: radii.xl, padding: 18, marginTop: 24, borderWidth: 1, borderColor: 'rgba(185,75,61,0.15)' },
  warningHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  warningTitle: { color: colors.danger, fontSize: 17, fontWeight: '800' },
  warningText: { color: '#6F4038', fontSize: 14, lineHeight: 21 },
  warningStrong: { color: '#6F4038', fontSize: 13, lineHeight: 20, fontWeight: '800', marginTop: 10 },
  credits: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: 17,
    marginTop: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  creditsHeader: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 8 },
  creditsTitle: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  creditsText: { color: colors.muted, fontSize: 11, lineHeight: 18 },
  creditsNote: { color: colors.muted, fontSize: 10, lineHeight: 16, marginTop: 7, fontStyle: 'italic' },
  actions: { marginTop: 22, gap: 10 },
  actionButton: { width: '100%' },
});

export default AboutScreen;
