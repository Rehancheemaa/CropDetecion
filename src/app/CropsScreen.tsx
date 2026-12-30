import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ScreenHeader } from '../components/ScreenHeader';
import { ALL_GUIDES, CROPS } from '../data/crops';
import { colors, gradients, radii, shadows } from '../theme';
import { MAX_CONTENT_WIDTH, useResponsive } from '../theme/responsive';

const CropsScreen = () => {
  const navigation = useNavigation();
  const { gutter, contentWidth, width, isCompact, isTablet } = useResponsive();
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();
  const filteredCrops = CROPS.filter((crop) => {
    if (!normalizedQuery) {
      return true;
    }
    return (
      crop.name.toLowerCase().includes(normalizedQuery) ||
      crop.shortName.toLowerCase().includes(normalizedQuery) ||
      crop.guides.some((guide) => guide.name.toLowerCase().includes(normalizedQuery))
    );
  });

  const columns = width < 350 ? 1 : width < 700 ? 2 : width >= 1024 ? 4 : 3;
  const gap = isCompact ? 12 : isTablet ? 18 : 14;
  const cardWidth = Math.floor((contentWidth - gap * (columns - 1)) / columns);
  const imageHeight = columns === 1 ? 190 : isTablet ? 170 : isCompact ? 116 : 124;
  const canUseFullCropName = (isTablet ? 205 : 177) <= cardWidth;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <LinearGradient colors={gradients.screen} style={StyleSheet.absoluteFill} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.content, { paddingHorizontal: gutter }]}>
          <ScreenHeader
            eyebrow="Crop library"
            title="Explore crops"
            subtitle="Search 12 major crops and open practical guides for their common diseases."
            onBack={() => navigation.goBack()}
            compact={isCompact}
          />

          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={20} color={colors.muted} />
            <TextInput
              accessibilityLabel="Search crops or diseases"
              value={query}
              onChangeText={setQuery}
              placeholder="Search crops or diseases"
              placeholderTextColor={colors.muted}
              returnKeyType="search"
              autoCorrect={false}
              autoCapitalize="none"
              style={styles.searchInput}
            />
            {query.length > 0 ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                hitSlop={12}
                onPress={() => setQuery('')}
              >
                <Ionicons name="close-circle" size={21} color={colors.muted} />
              </Pressable>
            ) : null}
          </View>

          <View style={styles.overview}>
            <View style={styles.overviewIcon}>
              <Ionicons name="book-outline" size={21} color={colors.primary} />
            </View>
            <View style={styles.overviewCopy}>
              <Text style={styles.overviewTitle}>
                {normalizedQuery ? `${filteredCrops.length} matching crops` : 'Field guide collection'}
              </Text>
              <Text style={styles.overviewText}>
                {CROPS.length} crops · {ALL_GUIDES.length} guides, powered by one connected catalog
              </Text>
            </View>
          </View>

          {filteredCrops.length > 0 ? (
            <View style={[styles.grid, { gap }]}>
              {filteredCrops.map((crop) => (
                <Pressable
                  key={crop.id}
                  accessibilityRole="button"
                  accessibilityLabel={`Open ${crop.name} guides`}
                  onPress={() => navigation.navigate('CropGuides', { cropId: crop.id })}
                  style={({ pressed }) => [
                    styles.card,
                    shadows.card,
                    { width: cardWidth },
                    pressed && styles.pressed,
                  ]}
                >
                  <View
                    style={[
                      styles.imageWrap,
                      { height: imageHeight, backgroundColor: crop.tint },
                    ]}
                  >
                    {crop.image ? (
                      <Image source={crop.image} style={styles.image} resizeMode="cover" />
                    ) : (
                      <View style={styles.illustration}>
                        <View style={[styles.illustrationOrb, { backgroundColor: crop.accent }]} />
                        <Ionicons
                          name={crop.icon}
                          size={columns === 1 ? 78 : isTablet ? 74 : isCompact ? 46 : 54}
                          color={crop.accent}
                        />
                      </View>
                    )}
                    <LinearGradient colors={gradients.photoFade} style={styles.imageFade} />
                    <View style={[styles.cropIcon, { backgroundColor: crop.tint }]}>
                      <Ionicons name={crop.icon} size={18} color={crop.accent} />
                    </View>
                    <View style={styles.countBadge}>
                      <Text style={styles.countBadgeText}>{crop.guides.length} guides</Text>
                    </View>
                  </View>

                  <View style={styles.cardBody}>
                    <Text
                      style={[styles.name, { fontSize: isTablet ? 20 : isCompact ? 15 : 17 }]}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                    >
                      {crop.name.length > 14 && !canUseFullCropName
                        ? crop.shortName
                        : crop.name}
                    </Text>
                    <Text style={styles.summary} numberOfLines={isTablet ? 3 : isCompact ? 3 : 2}>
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
              ))}
            </View>
          ) : (
            <View style={styles.empty}>
              <View style={styles.emptyIcon}>
                <Ionicons name="search-outline" size={30} color={colors.primary} />
              </View>
              <Text style={styles.emptyTitle}>No crop or disease found</Text>
              <Text style={styles.emptyText}>
                Try a crop name like “tomato” or a disease like “rust”.
              </Text>
              <Pressable onPress={() => setQuery('')} style={styles.resetButton}>
                <Text style={styles.resetText}>Clear search</Text>
              </Pressable>
            </View>
          )}

          <View style={styles.tip}>
            <Ionicons name="bulb-outline" size={19} color={colors.primary} />
            <Text style={styles.tipText}>
              Every disease card opens a full guide with signs, causes, management, prevention,
              and available reference photos.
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
  content: { width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    minHeight: 52,
    paddingHorizontal: 15,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 14,
  },
  searchInput: { flex: 1, color: colors.ink, fontSize: 15, fontWeight: '600', paddingVertical: 12 },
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
  overviewCopy: { flex: 1 },
  overviewTitle: { color: colors.ink, fontSize: 14, fontWeight: '800' },
  overviewText: { color: colors.muted, fontSize: 12, lineHeight: 17, marginTop: 2, fontWeight: '500' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  card: { backgroundColor: colors.surface, borderRadius: radii.lg, padding: 10 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.985 }] },
  imageWrap: { width: '100%', borderRadius: radii.md, overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  illustration: { flex: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  illustrationOrb: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    opacity: 0.1,
    right: -26,
    top: -33,
  },
  imageFade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 58 },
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
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  countBadgeText: { color: colors.primaryDark, fontSize: 10, fontWeight: '800' },
  cardBody: { paddingHorizontal: 3, paddingTop: 12, paddingBottom: 2 },
  name: { color: colors.ink, fontWeight: '800', letterSpacing: -0.35 },
  summary: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 5, minHeight: 36 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  link: { fontSize: 12, fontWeight: '800' },
  arrow: { width: 29, height: 29, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', backgroundColor: colors.surface, borderRadius: radii.xl, padding: 28 },
  emptyIcon: {
    width: 62,
    height: 62,
    borderRadius: 21,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: { color: colors.ink, fontSize: 18, fontWeight: '800' },
  emptyText: { color: colors.muted, fontSize: 13, textAlign: 'center', marginTop: 5 },
  resetButton: { marginTop: 14, paddingHorizontal: 14, paddingVertical: 9, backgroundColor: colors.primarySoft, borderRadius: radii.pill },
  resetText: { color: colors.primary, fontSize: 12, fontWeight: '800' },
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
  tipText: { flex: 1, color: colors.muted, fontSize: 13, lineHeight: 19, fontWeight: '500' },
});

export default CropsScreen;
