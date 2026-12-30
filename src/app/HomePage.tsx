import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { AppButton, type IconName } from '../components/AppButton';
import { CROPS } from '../data/crops';
import type { RootStackParamList } from '../Navigation/types';
import { colors, gradients, radii, shadows } from '../theme';
import { MAX_CONTENT_WIDTH, useResponsive } from '../theme/responsive';

type QuickAction = {
  title: string;
  description: string;
  icon: IconName;
  accent: string;
  tint: string;
  route: 'PredictionScreen' | 'CropsScreen' | 'ScanHistory' | 'About';
};

const quickActions: QuickAction[] = [
  {
    title: 'Disease scan',
    description: 'Check a plant photo with AI.',
    icon: 'scan-outline',
    accent: colors.primary,
    tint: colors.primarySoft,
    route: 'PredictionScreen',
  },
  {
    title: 'Crop library',
    description: 'Explore 12 major crops.',
    icon: 'grid-outline',
    accent: colors.corn,
    tint: colors.cornSoft,
    route: 'CropsScreen',
  },
  {
    title: 'Scan history',
    description: 'Revisit your recent checks.',
    icon: 'time-outline',
    accent: '#3D7890',
    tint: '#E4F1F5',
    route: 'ScanHistory',
  },
  {
    title: 'Help & safety',
    description: 'Learn how screening works.',
    icon: 'help-circle-outline',
    accent: '#536B9A',
    tint: '#E9EEF8',
    route: 'About',
  },
];

const steps: { title: string; text: string; icon: IconName }[] = [
  { title: 'Capture', text: 'Photograph the affected part.', icon: 'camera-outline' },
  { title: 'Analyze', text: 'AI reviews the image.', icon: 'pulse-outline' },
  { title: 'Take action', text: 'Read the guidance.', icon: 'shield-checkmark-outline' },
];

const HomePage = () => {
  const navigation = useNavigation();
  const { gutter, isCompact, isSmall, isTablet } = useResponsive();
  const tileGap = isCompact ? 8 : isTablet ? 14 : 10;
  const cropTileWidth = isTablet ? 146 : isCompact ? 100 : 112;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <LinearGradient colors={gradients.screen} style={StyleSheet.absoluteFill} />
      <View style={styles.pageGlow} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.content, { paddingHorizontal: gutter }]}>
          <View style={styles.topBar}>
            <View style={styles.brand}>
              <Image source={require('../../assets/icon.png')} style={styles.brandIcon} />
              <View>
                <Text style={styles.brandName}>Crops Care</Text>
                <Text style={styles.brandTag}>FIELD COMPANION</Text>
              </View>
            </View>
            <View style={styles.brandBadge}>
              <Ionicons name="leaf" size={14} color={colors.primary} />
              <Text style={styles.brandBadgeText}>Grow well</Text>
            </View>
          </View>

          <View style={styles.greeting}>
            <Text style={styles.eyebrow}>GOOD MORNING, GROWER</Text>
            <Text
              style={[
                styles.greetingTitle,
                {
                  fontSize: isCompact ? 32 : isTablet ? 46 : isSmall ? 35 : 38,
                  lineHeight: isCompact ? 38 : isTablet ? 54 : isSmall ? 42 : 45,
                },
              ]}
            >
              Grow with confidence.
            </Text>
            <Text style={styles.greetingText}>
              Your pocket guide to spotting crop problems early.
            </Text>
          </View>

          <View style={[styles.heroShadow, shadows.floating]}>
            <View style={styles.hero}>
              <Image
                source={require('../assets/images/Cropsfield.jpg')}
                style={StyleSheet.absoluteFill}
                resizeMode="cover"
              />
              <LinearGradient
                colors={[
                  'rgba(6, 35, 27, 0.98)',
                  'rgba(8, 54, 39, 0.9)',
                  'rgba(13, 82, 58, 0.64)',
                ]}
                locations={[0, 0.58, 1]}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.heroOrb} />
              <View
                style={[
                  styles.heroInner,
                  { padding: isCompact ? 20 : isTablet ? 32 : 24 },
                ]}
              >
                <View style={styles.heroBadge}>
                  <Ionicons name="sparkles" size={13} color={colors.lime} />
                  <Text style={styles.heroBadgeText}>SMART DIAGNOSIS</Text>
                </View>
                <Text
                  style={[
                    styles.heroTitle,
                    {
                      fontSize: isCompact ? 29 : isTablet ? 44 : 35,
                      lineHeight: isCompact ? 34 : isTablet ? 50 : 40,
                    },
                  ]}
                >
                  Spot crop disease{isCompact || isSmall ? ' ' : '\n'}in seconds.
                </Text>
                <Text style={[styles.heroText, { maxWidth: isTablet ? 470 : 330 }]}>
                  Snap a clear crop photo and get an instant AI-assisted check.
                </Text>
                <AppButton
                  label="Scan a crop"
                  icon="scan-outline"
                  variant="light"
                  onPress={() => navigation.navigate('PredictionScreen')}
                  style={styles.heroButton}
                />
              </View>
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick actions</Text>
            <Text style={styles.sectionHint}>Everything you need for a quick check</Text>
          </View>
          <View style={styles.actionRow}>
            {quickActions.map((action) => (
              <Pressable
                key={action.title}
                accessibilityRole="button"
                accessibilityLabel={action.title}
                onPress={() => navigation.navigate(action.route)}
                style={({ pressed }) => [
                  styles.actionCard,
                  shadows.card,
                  isCompact && styles.actionCardCompact,
                  pressed && styles.cardPressed,
                ]}
              >
                <View style={[styles.actionIcon, { backgroundColor: action.tint }]}>
                  <Ionicons name={action.icon} size={27} color={action.accent} />
                </View>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionText}>{action.description}</Text>
                <View style={[styles.actionArrow, { backgroundColor: action.tint }]}>
                  <Ionicons name="arrow-forward" size={17} color={action.accent} />
                </View>
              </Pressable>
            ))}
          </View>

          <View style={[styles.sectionHeader, styles.cropSectionHeader]}>
            <Text style={styles.sectionTitle}>Explore all crops</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => navigation.navigate('CropsScreen')}
              hitSlop={12}
              style={({ pressed }) => [styles.viewAll, pressed && styles.cardPressed]}
            >
              <Text style={styles.viewAllText}>View all</Text>
              <Ionicons name="arrow-forward" size={14} color={colors.primary} />
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[styles.cropRow, { gap: tileGap }]}
          >
            {CROPS.map((crop) => (
              <Pressable
                key={crop.id}
                accessibilityRole="button"
                accessibilityLabel={`Explore ${crop.name} health guides`}
                onPress={() => navigation.navigate('CropGuides', { cropId: crop.id })}
                style={({ pressed }) => [
                  styles.cropTile,
                  shadows.card,
                  { width: cropTileWidth, backgroundColor: crop.tint },
                  isTablet && styles.cropTileTablet,
                  pressed && styles.cardPressed,
                ]}
              >
                <View style={styles.cropImageRing}>
                  {crop.image ? (
                    <Image
                      source={crop.image}
                      style={[
                        styles.cropImage,
                        {
                          width: isTablet ? 76 : isCompact ? 48 : 58,
                          height: isTablet ? 76 : isCompact ? 48 : 58,
                        },
                      ]}
                    />
                  ) : (
                    <View
                      style={[
                        styles.cropFallback,
                        {
                          width: isTablet ? 76 : isCompact ? 48 : 58,
                          height: isTablet ? 76 : isCompact ? 48 : 58,
                        },
                      ]}
                    >
                      <Ionicons
                        name={crop.icon}
                        size={isTablet ? 34 : isCompact ? 23 : 28}
                        color={crop.accent}
                      />
                    </View>
                  )}
                </View>
                <Text
                  style={[styles.cropName, { color: crop.accent }]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {crop.shortName}
                </Text>
                <Text style={styles.cropMeta}>{crop.guides.length} guides</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.stepsCard}>
            <Text style={styles.stepsEyebrow}>HOW IT WORKS</Text>
            <Text style={styles.stepsTitle}>From plant to answer in moments.</Text>
            <View style={styles.stepsRow}>
              {steps.map((step, index) => (
                <View key={step.title} style={styles.step}>
                  <View style={styles.stepTop}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{index + 1}</Text>
                    </View>
                    {index < steps.length - 1 ? <View style={styles.stepLine} /> : null}
                  </View>
                  <Ionicons name={step.icon} size={21} color={colors.primary} />
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepText}>{step.text}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: colors.background,
  },
  pageGlow: {
    position: 'absolute',
    width: 290,
    height: 290,
    borderRadius: 145,
    backgroundColor: 'rgba(214, 242, 125, 0.19)',
    top: -140,
    right: -115,
  },
  scrollContent: {
    paddingTop: 12,
    paddingBottom: 34,
  },
  content: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 27,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    flexShrink: 1,
  },
  brandIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
  },
  brandName: {
    color: colors.ink,
    fontSize: 19,
    lineHeight: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  brandTag: {
    color: colors.muted,
    fontSize: 9,
    lineHeight: 14,
    fontWeight: '800',
    letterSpacing: 1.35,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: radii.pill,
  },
  brandBadgeText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  greeting: {
    marginBottom: 20,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.45,
    marginBottom: 6,
  },
  greetingTitle: {
    color: colors.ink,
    fontWeight: '800',
    letterSpacing: -1,
  },
  greetingText: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 7,
    fontWeight: '500',
  },
  heroShadow: {
    borderRadius: radii.xl,
    backgroundColor: colors.primaryDark,
  },
  hero: {
    minHeight: 316,
    borderRadius: radii.xl,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  heroOrb: {
    position: 'absolute',
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: 'rgba(214, 242, 125, 0.1)',
    right: -90,
    bottom: -100,
  },
  heroInner: {
    alignItems: 'flex-start',
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: radii.pill,
    marginBottom: 13,
  },
  heroBadgeText: {
    color: colors.lime,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  heroTitle: {
    color: colors.white,
    fontWeight: '800',
    letterSpacing: -0.85,
  },
  heroText: {
    color: 'rgba(255,255,255,0.76)',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
    marginTop: 9,
  },
  heroButton: {
    marginTop: 19,
    minHeight: 50,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    marginTop: 28,
    marginBottom: 13,
  },
  cropSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  sectionHint: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 3,
  },
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 5,
  },
  viewAllText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    minWidth: 150,
    minHeight: 172,
    padding: 16,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
  },
  actionCardCompact: {
    flexBasis: '100%',
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.985 }],
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  actionTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  actionText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
    paddingRight: 34,
  },
  actionArrow: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    width: 31,
    height: 31,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cropRow: {
    flexDirection: 'row',
    paddingBottom: 8,
    paddingRight: 4,
  },
  cropTile: {
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 6,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
  },
  cropTileTablet: {
    paddingVertical: 22,
    borderRadius: radii.xl,
  },
  cropImageRing: {
    padding: 4,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.72)',
  },
  cropImage: {
    borderRadius: 32,
  },
  cropFallback: {
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  cropName: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 9,
  },
  cropMeta: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  stepsCard: {
    marginTop: 27,
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stepsEyebrow: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  stepsTitle: {
    color: colors.ink,
    fontSize: 19,
    lineHeight: 25,
    fontWeight: '800',
    letterSpacing: -0.35,
    marginTop: 5,
  },
  stepsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 17,
  },
  step: {
    flex: 1,
    alignItems: 'flex-start',
  },
  stepTop: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  stepNumber: {
    width: 25,
    height: 25,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  stepNumberText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  stepLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
    marginLeft: 6,
  },
  stepTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 8,
  },
  stepText: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 15,
    marginTop: 3,
  },
});

export default HomePage;
