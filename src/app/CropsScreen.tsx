import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ScreenHeader } from '../components/ScreenHeader';
import type { IconName } from '../components/AppButton';
import type { RootStackParamList } from '../Navigation/types';
import { colors, gradients, radii, shadows } from '../theme';
import { MAX_CONTENT_WIDTH, useResponsive } from '../theme/responsive';

type CropCard = {
  name: string;
  summary: string;
  count: string;
  navigate: keyof RootStackParamList;
  image: ImageSourcePropType;
  accent: string;
  tint: string;
  icon: IconName;
};

const crops: CropCard[] = [
  {
    name: 'Corn / Maize',
    summary: 'Common rust, blight, gray leaf spot, and healthy references.',
    count: '4 guides',
    navigate: 'CornDisease',
    image: require('../assets/images/Corn.jpg'),
    accent: colors.corn,
    tint: colors.cornSoft,
    icon: 'flower-outline',
  },
  {
    name: 'Rice',
    summary: 'Neck blast, gray leaf spot, and healthy plant references.',
    count: '3 guides',
    navigate: 'RiceDisease',
    image: require('../assets/images/Rice.jpg'),
    accent: colors.rice,
    tint: colors.riceSoft,
    icon: 'leaf-outline',
  },
  {
    name: 'Wheat',
    summary: 'Brown rust, yellow rust, and healthy plant references.',
    count: '3 guides',
    navigate: 'WheatDisease',
    image: require('../assets/images/Wheat.jpg'),
    accent: colors.wheat,
    tint: colors.wheatSoft,
    icon: 'nutrition-outline',
  },
];

const CropsScreen = () => {
  const navigation = useNavigation();
  const { gutter, contentWidth, width, isCompact, isTablet } = useResponsive();
  const columns = width < 340 ? 1 : isTablet ? 3 : 2;
  const gap = isCompact ? 12 : isTablet ? 20 : 14;
  const cardWidth = Math.floor((contentWidth - gap * (columns - 1)) / columns);
  const imageHeight = columns === 1 ? 190 : isTablet ? 190 : isCompact ? 116 : 128;
  const wideImageWidth = Math.round(cardWidth * 0.78);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <LinearGradient colors={gradients.screen} style={StyleSheet.absoluteFill} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.content, { paddingHorizontal: gutter }]}>
          <ScreenHeader
            eyebrow="Crop library"
            title="Explore crops"
            subtitle="Pick a crop to learn about common diseases and healthy growth."
            onBack={() => navigation.goBack()}
            compact={isCompact}
          />

          <View style={styles.overview}>
            <View style={styles.overviewIcon}>
              <Ionicons name="book-outline" size={21} color={colors.primary} />
            </View>
            <View style={styles.overviewCopy}>
              <Text style={styles.overviewTitle}>Field guide collection</Text>
              <Text style={styles.overviewText}>
                {crops.length} crops · {isTablet ? 'Tap a card to open its guides.' : 'Tap a crop to open its guides.'}
              </Text>
            </View>
          </View>

          <View style={[styles.grid, { gap }]}>
            {crops.map((crop, index) => {
              const wideLast = columns === 2 && index === crops.length - 1;
              return (
                <Pressable
                key={crop.name}
                accessibilityRole="button"
                accessibilityLabel={`Open ${crop.name} guides`}
                onPress={() => navigation.navigate(crop.navigate)}
                style={({ pressed }) => [
                  styles.card,
                  shadows.card,
                  { width: wideLast ? contentWidth : cardWidth },
                  wideLast && styles.cardWide,
                  pressed && styles.pressed,
                ]}
              >
                <View
                  style={[
                    styles.imageWrap,
                    {
                      height: wideLast ? 132 : imageHeight,
                      width: wideLast ? wideImageWidth : '100%',
                      backgroundColor: crop.tint,
                    },
                  ]}
                >
                  <Image source={crop.image} style={styles.image} resizeMode="cover" />
                  <LinearGradient colors={gradients.photoFade} style={styles.imageFade} />
                  <View style={[styles.cropIcon, { backgroundColor: crop.tint }]}>
                    <Ionicons name={crop.icon} size={18} color={crop.accent} />
                  </View>
                  <View style={styles.countBadge}>
                    <Text style={styles.countBadgeText}>{crop.count}</Text>
                  </View>
                </View>

                <View style={[styles.cardBody, wideLast && styles.cardBodyWide]}>
                  <Text
                    style={[styles.name, { fontSize: isTablet ? 21 : 17 }]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                  >
                    {crop.name}
                  </Text>
                  <Text
                    style={styles.summary}
                    numberOfLines={wideLast || isTablet ? 3 : isCompact ? 3 : 2}
                  >
                    {crop.summary}
                  </Text>
                  <View style={styles.cardFooter}>
                    <Text style={[styles.link, { color: crop.accent }]}>View guides</Text>
                    <View style={[styles.arrow, { backgroundColor: crop.tint }]}>
                      <Ionicons name="arrow-forward" size={16} color={crop.accent} />
                    </View>
                  </View>
                </View>
              </Pressable>
              );
            })}
          </View>

          <View style={styles.tip}>
            <Ionicons name="bulb-outline" size={19} color={colors.primary} />
            <Text style={styles.tipText}>
              Each guide includes a quick description and real leaf photos you can zoom into.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingTop: 14,
    paddingBottom: 36,
  },
  content: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
  },
  overview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.primarySoft,
    padding: 14,
    borderRadius: radii.lg,
    marginBottom: 20,
  },
  overviewIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.68)',
  },
  overviewCopy: {
    flex: 1,
  },
  overviewTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
  },
  overviewText: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 10,
  },
  cardWide: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },
  imageWrap: {
    width: '100%',
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 65,
  },
  cropIcon: {
    position: 'absolute',
    top: 9,
    left: 9,
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBadge: {
    position: 'absolute',
    right: 9,
    bottom: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  countBadgeText: {
    color: colors.primaryDark,
    fontSize: 10,
    fontWeight: '800',
  },
  cardBody: {
    paddingHorizontal: 3,
    paddingTop: 12,
    paddingBottom: 2,
  },
  cardBodyWide: {
    flex: 1,
    paddingHorizontal: 0,
    paddingTop: 4,
    paddingBottom: 2,
    justifyContent: 'space-between',
  },
  name: {
    color: colors.ink,
    fontWeight: '800',
    letterSpacing: -0.35,
  },
  summary: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
    minHeight: 36,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  link: {
    fontSize: 12,
    fontWeight: '800',
  },
  arrow: {
    width: 29,
    height: 29,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 22,
    padding: 15,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tipText: {
    flex: 1,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '500',
  },
});

export default CropsScreen;
