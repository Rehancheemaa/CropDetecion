import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { AppButton } from '../components/AppButton';
import { colors, radii } from '../theme';
import { useResponsive } from '../theme/responsive';

// const crops = [
//   { label: 'Rice', icon: 'leaf-outline' as const },
//   { label: 'Wheat', icon: 'nutrition-outline' as const },
//   { label: 'Corn', icon: 'flower-outline' as const },
// ];

// The landing screen uses a softer, sun-washed palette than the rest of the app.
const splashColors = {
  accent: '#E1F397',
  fieldMatte: 'rgba(80, 97, 78, 0.15)',
  topGlow: 'rgba(231, 213, 170, 0.10)',
  bottomGlow: 'rgba(125, 183, 132, 0.12)',
};

const Splash = () => {
  const navigation = useNavigation();
  const { height, gutter, isCompact, isSmall, isTablet } = useResponsive();
  const isShort = height < 700;

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <Image
        source={require('../assets/images/Cropsfield.jpg')}
        style={[StyleSheet.absoluteFill, styles.fullPageImage]}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['rgba(4, 27, 21, 0.9)', 'rgba(7, 43, 32, 0.84)', 'rgba(5, 35, 27, 0.97)']}
        locations={[0, 0.48, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.fieldMatte]} />
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: gutter, paddingVertical: isShort ? 20 : 34 },
          ]}
        >
        <View style={[styles.inner, { maxWidth: isTablet ? 700 : 560 }]}>
          <View style={styles.logoShell}>
            <Image
              source={require('../../assets/icon.png')}
              style={[
                styles.logo,
                {
                  width: isSmall ? 88 : isTablet ? 120 : 102,
                  height: isSmall ? 88 : isTablet ? 120 : 102,
                },
              ]}
            />
          </View>

          <View style={styles.badge}>
            <Ionicons name="sparkles" size={14} color={splashColors.accent} />
            <Text style={styles.badgeText}>AI-powered crop health</Text>
          </View>

          <Text
            style={[
              styles.title,
              {
                fontSize: isCompact ? 35 : isTablet ? 58 : isSmall ? 38 : 43,
                lineHeight: isCompact ? 40 : isTablet ? 64 : isSmall ? 44 : 49,
                marginTop: isShort ? 18 : 28,
              },
            ]}
          >
            Spot it early.{'\n'}Protect the harvest.
          </Text>
          <Text style={styles.subtitle}>
            Photograph a crop leaf, fruit, or stem and get an AI-assisted check with clear,
            easy-to-follow guidance.
          </Text>

          {/* <View style={styles.cropRow}>
            {crops.map((crop) => (
              <View key={crop.label} style={styles.cropChip}>
                <Ionicons name={crop.icon} size={15} color={splashColors.accent} />
                <Text style={styles.cropChipText}>{crop.label}</Text>
              </View>
            ))}
          </View> */}

          <View style={styles.ctaWrap}>
            <AppButton
              label="Get started"
              trailingIcon="arrow-forward"
              variant="light"
              onPress={() => navigation.navigate('HomePage')}
              style={[styles.cta, styles.ctaTint]}
            />
          </View>

          <View style={styles.footRow}>
            <View style={styles.footLine} />
            <Text style={styles.footText}>Healthier crops start with a closer look</Text>
            <View style={styles.footLine} />
          </View>
        </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: colors.primaryDark,
  },
  safeArea: {
    flex: 1,
  },
  fullPageImage: {
    width: '100%',
    height: '100%',
  },
  fieldMatte: {
    backgroundColor: splashColors.fieldMatte,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    width: '100%',
    alignItems: 'center',
  },
  glowTop: {
    position: 'absolute',
    width: 330,
    height: 330,
    borderRadius: 165,
    top: -170,
    right: -130,
    backgroundColor: splashColors.topGlow,
  },
  glowBottom: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    bottom: -145,
    left: -125,
    backgroundColor: splashColors.bottomGlow,
  },
  logoShell: {
    padding: 7,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  logo: {
    borderRadius: 29,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(225, 243, 151, 0.27)',
    marginTop: 22,
  },
  badgeText: {
    color: splashColors.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.25,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.white,
    fontWeight: '800',
    letterSpacing: -1.3,
    textAlign: 'center',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 16,
    lineHeight: 25,
    fontWeight: '500',
    textAlign: 'center',
    maxWidth: 470,
    marginTop: 16,
  },
  cropRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 9,
    marginTop: 24,
  },
  cropChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  cropChipText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  ctaWrap: {
    width: '100%',
    alignItems: 'center',
    marginTop: 30,
  },
  cta: {
    width: '100%',
    maxWidth: 330,
    minHeight: 58,
    borderRadius: radii.lg,
  },
  ctaTint: {
    backgroundColor: splashColors.accent,
    borderColor: splashColors.accent,
  },
  footRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 26,
    maxWidth: 390,
  },
  footLine: {
    width: 22,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  footText: {
    color: 'rgba(255,255,255,0.58)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.2,
    textAlign: 'center',
    flexShrink: 1,
  },
});

export default Splash;
