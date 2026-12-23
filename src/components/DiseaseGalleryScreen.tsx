import React, { useState } from 'react';
import {
  Image,
  Modal,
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
import { ScreenHeader } from './ScreenHeader';
import ImageViewer from './ImageViewer';
import type { IconName } from './AppButton';
import { colors, gradients, radii, shadows } from '../theme';
import { MAX_CONTENT_WIDTH, useResponsive } from '../theme/responsive';

type DiseaseGalleryScreenProps = {
  title: string;
  crop: string;
  status: string;
  icon: IconName;
  accent: string;
  tint: string;
  images: ImageSourcePropType[];
};

const DiseaseGalleryScreen = ({
  title,
  crop,
  status,
  icon,
  accent,
  tint,
  images,
}: DiseaseGalleryScreenProps) => {
  const navigation = useNavigation();
  const { gutter, contentWidth, isCompact, isSmall, isTablet, isWide } = useResponsive();
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const columns = isWide ? 4 : isTablet ? 3 : 2;
  const gap = isCompact ? 10 : isTablet ? 18 : 14;
  const cardSize = Math.floor((contentWidth - gap * (columns - 1)) / columns);

  const openImage = (asset: ImageSourcePropType) => {
    const uri = Image.resolveAssetSource(asset)?.uri;
    if (uri) {
      setActiveImage(uri);
    }
  };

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
            title="Disease guide"
            onBack={() => navigation.goBack()}
            compact={isCompact}
          />

          <LinearGradient colors={gradients.hero} style={styles.hero}>
            <View style={styles.heroGlowLarge} />
            <View style={styles.heroGlowSmall} />
            <View
              style={[
                styles.heroIcon,
                {
                  backgroundColor: tint,
                  width: isSmall ? 56 : 64,
                  height: isSmall ? 56 : 64,
                },
              ]}
            >
              <Ionicons name={icon} size={isSmall ? 27 : 31} color={accent} />
            </View>
            <View style={styles.heroCopy}>
              <View style={styles.pillRow}>
                <View style={styles.cropPill}>
                  <Text style={styles.cropPillText}>{crop}</Text>
                </View>
                <Text style={styles.statusText}>{status}</Text>
              </View>
              <Text
                style={[
                  styles.heroTitle,
                  { fontSize: isCompact ? 26 : isTablet ? 34 : 30 },
                ]}
              >
                {title}
              </Text>
              <Text style={styles.heroSubtitle}>
                Real leaf references to help you recognize what you see in the field.
              </Text>
            </View>
          </LinearGradient>

          <View style={styles.sectionHeading}>
            <View style={styles.sectionCopy}>
              <Text style={styles.sectionTitle}>Reference gallery</Text>
              <Text style={styles.sectionSubtitle}>Tap any photo to inspect it up close.</Text>
            </View>
            <View style={styles.countPill}>
              <Ionicons name="images-outline" size={15} color={colors.primary} />
              <Text style={styles.countText}>{images.length} photos</Text>
            </View>
          </View>

          <View style={[styles.grid, { gap }]}>
            {images.map((image, index) => (
              <View
                key={index}
                style={[styles.photoShadow, shadows.card, { width: cardSize, height: cardSize }]}
              >
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Open ${title} reference photo ${index + 1}`}
                  onPress={() => openImage(image)}
                  style={({ pressed }) => [styles.photoCard, pressed && styles.photoPressed]}
                >
                  <Image source={image} style={styles.photo} resizeMode="cover" />
                  <LinearGradient colors={gradients.photoFade} style={styles.photoOverlay}>
                    <Text style={styles.photoLabel}>
                      Photo {String(index + 1).padStart(2, '0')}
                    </Text>
                    <View style={styles.expandIcon}>
                      <Ionicons name="expand-outline" size={15} color={colors.white} />
                    </View>
                  </LinearGradient>
                </Pressable>
              </View>
            ))}
          </View>

          <View style={styles.tip}>
            <View style={styles.tipIcon}>
              <Ionicons name="scan-outline" size={20} color={colors.primary} />
            </View>
            <View style={styles.tipCopy}>
              <Text style={styles.tipTitle}>Look a little closer</Text>
              <Text style={styles.tipText}>
                Pinch to zoom, drag to pan, or swipe down to close a photo.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent
        statusBarTranslucent
        visible={activeImage !== null}
        onRequestClose={() => setActiveImage(null)}
      >
        <ImageViewer
          imageUrls={activeImage ? [{ url: activeImage }] : []}
          enableSwipeDown
          onSwipeDown={() => setActiveImage(null)}
        />
      </Modal>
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
  hero: {
    borderRadius: radii.xl,
    padding: 22,
    minHeight: 178,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    overflow: 'hidden',
  },
  heroGlowLarge: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(214,242,125,0.08)',
    top: -120,
    right: -55,
  },
  heroGlowSmall: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -55,
    right: 105,
  },
  heroIcon: {
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCopy: {
    flex: 1,
  },
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  cropPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  cropPillText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  statusText: {
    color: colors.lime,
    fontSize: 12,
    fontWeight: '700',
  },
  heroTitle: {
    color: colors.white,
    lineHeight: 36,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  heroSubtitle: {
    color: colors.whiteMuted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
    maxWidth: 560,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 28,
    marginBottom: 16,
  },
  sectionCopy: {
    flexShrink: 1,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  sectionSubtitle: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 3,
  },
  countPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radii.pill,
  },
  countText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  photoShadow: {
    borderRadius: 21,
    backgroundColor: colors.surface,
  },
  photoCard: {
    flex: 1,
    borderRadius: 21,
    overflow: 'hidden',
    backgroundColor: colors.primarySoft,
  },
  photoPressed: {
    opacity: 0.84,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: 68,
    paddingHorizontal: 12,
    paddingBottom: 11,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  photoLabel: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  expandIcon: {
    width: 27,
    height: 27,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  tip: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    borderRadius: radii.lg,
  },
  tipIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  tipCopy: {
    flex: 1,
  },
  tipTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
  },
  tipText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },
});

export default DiseaseGalleryScreen;
