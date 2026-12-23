import React, { useState, type ReactNode } from 'react';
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
import { ScreenHeader } from './ScreenHeader';
import type { RootStackParamList } from '../Navigation/types';
import { colors, gradients, radii, shadows } from '../theme';
import { useResponsive } from '../theme/responsive';

export type DiseaseGuideItem = {
  name: string;
  detail: ReactNode;
  navigate: keyof RootStackParamList;
};

type CropDiseasesScreenProps = {
  crop: string;
  title: string;
  subtitle: string;
  accent: string;
  tint: string;
  heroImage: ImageSourcePropType;
  items: DiseaseGuideItem[];
};

const CropDiseasesScreen = ({
  crop,
  title,
  subtitle,
  accent,
  tint,
  heroImage,
  items,
}: CropDiseasesScreenProps) => {
  const navigation = useNavigation();
  const { gutter, isCompact, isTablet } = useResponsive();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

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
            title={title}
            subtitle={subtitle}
            onBack={() => navigation.goBack()}
            compact={isCompact}
          />

          <View style={[styles.introCard, { backgroundColor: tint }]}>
            <Image source={heroImage} style={styles.introImage} resizeMode="cover" />
            <View style={styles.introCopy}>
              <Text style={[styles.introEyebrow, { color: accent }]}>{crop} field notes</Text>
              <Text style={[styles.introTitle, { fontSize: isTablet ? 25 : 21 }]}>
                Know what you’re looking at.
              </Text>
              <Text style={styles.introText}>
                Open a photo guide or read the quick description for each condition.
              </Text>
            </View>
          </View>

          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Conditions & healthy reference</Text>
            <View style={styles.listCount}>
              <Text style={[styles.listCountText, { color: accent }]}>{items.length} guides</Text>
            </View>
          </View>

          {items.map((item, index) => {
            const expanded = expandedIndex === index;
            const healthy = item.name.toLowerCase().includes('healthy');
            const label = item.name.replace(/:$/, '');
            const iconName = healthy ? 'shield-checkmark-outline' : 'leaf-outline';
            return (
              <View key={item.navigate} style={[styles.card, shadows.card]}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`View ${label} photos`}
                  onPress={() => navigation.navigate(item.navigate)}
                  style={({ pressed }) => [styles.cardMain, pressed && styles.pressed]}
                >
                  <View style={[styles.iconTile, { backgroundColor: tint }]}>
                    <Ionicons name={iconName} size={23} color={accent} />
                  </View>
                  <View style={styles.cardCopy}>
                    <Text style={[styles.cardIndex, { color: accent }]}>
                      {String(index + 1).padStart(2, '0')}
                    </Text>
                    <Text style={styles.cardTitle}>{label}</Text>
                    <View style={styles.metaRow}>
                      <View
                        style={[
                          styles.metaDot,
                          { backgroundColor: healthy ? colors.primaryBright : colors.amber },
                        ]}
                      />
                      <Text style={styles.cardMeta}>
                        {healthy ? 'Healthy plant' : 'Disease reference'}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.arrowTile}>
                    <Ionicons name="arrow-forward" size={18} color={colors.ink} />
                  </View>
                </Pressable>

                <View style={styles.cardFooter}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={expanded ? `Hide ${label} description` : `Read ${label} description`}
                    accessibilityState={{ expanded }}
                    hitSlop={6}
                    onPress={() => setExpandedIndex(expanded ? null : index)}
                    style={({ pressed }) => [styles.readButton, pressed && styles.textPressed]}
                  >
                    <Ionicons
                      name={expanded ? 'chevron-up' : 'document-text-outline'}
                      size={17}
                      color={colors.primary}
                    />
                    <Text style={styles.readButtonText}>
                      {expanded ? 'Hide description' : 'Read description'}
                    </Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`View ${label} gallery`}
                    hitSlop={6}
                    onPress={() => navigation.navigate(item.navigate)}
                    style={({ pressed }) => [styles.galleryButton, pressed && styles.textPressed]}
                  >
                    <Text style={styles.galleryButtonText}>View photos</Text>
                    <Ionicons name="images-outline" size={16} color={colors.primary} />
                  </Pressable>
                </View>

                {expanded ? (
                  <View style={styles.detailWrap}>
                    <View style={[styles.detailBar, { backgroundColor: accent }]} />
                    <Text style={styles.detailText}>{item.detail}</Text>
                  </View>
                ) : null}
              </View>
            );
          })}

          <View style={styles.note}>
            <Ionicons name="information-circle-outline" size={19} color={colors.primary} />
            <Text style={styles.noteText}>
              Reference guides support learning and do not replace advice from a local agronomist.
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
    maxWidth: 900,
    alignSelf: 'center',
  },
  introCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    borderRadius: radii.xl,
    padding: 15,
    marginBottom: 25,
  },
  introImage: {
    width: 88,
    height: 96,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceMuted,
  },
  introCopy: {
    flex: 1,
  },
  introEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  introTitle: {
    color: colors.ink,
    lineHeight: 27,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  introText: {
    color: colors.inkSoft,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  listTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  listCount: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.pill,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  listCountText: {
    fontSize: 12,
    fontWeight: '800',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    marginBottom: 14,
    overflow: 'hidden',
  },
  cardMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 15,
    paddingBottom: 11,
  },
  pressed: {
    opacity: 0.72,
    backgroundColor: colors.surfaceMuted,
  },
  iconTile: {
    width: 50,
    height: 50,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardCopy: {
    flex: 1,
  },
  cardIndex: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  cardTitle: {
    color: colors.ink,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },
  metaDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  cardMeta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
  },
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
  readButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  readButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  galleryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingLeft: 8,
  },
  galleryButtonText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  textPressed: {
    opacity: 0.55,
  },
  detailWrap: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 15,
    marginBottom: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailBar: {
    width: 3,
    borderRadius: 2,
    opacity: 0.7,
  },
  detailText: {
    flex: 1,
    color: colors.inkSoft,
    fontSize: 14,
    lineHeight: 22,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.lg,
    padding: 15,
    marginTop: 5,
  },
  noteText: {
    flex: 1,
    color: colors.inkSoft,
    fontSize: 13,
    lineHeight: 19,
  },
});

export default CropDiseasesScreen;
