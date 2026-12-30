import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat, type Action } from 'expo-image-manipulator';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { AppButton, type IconName } from '../components/AppButton';
import { ScreenHeader } from '../components/ScreenHeader';
import { predict, type PredictionResponse } from '../api/gemini';
import { getCropById, getDiseaseByModelLabel } from '../data/crops';
import { useScanHistory } from './ScanHistoryContext';
import { colors, gradients, radii, shadows } from '../theme';
import { useResponsive } from '../theme/responsive';

const photoTips: { label: string; icon: IconName }[] = [
  { label: 'Good light', icon: 'sunny-outline' },
  { label: 'Plant part', icon: 'leaf-outline' },
  { label: 'Sharp focus', icon: 'scan-outline' },
];

const MAX_UPLOAD_DIMENSION = 1280;
const UPLOAD_JPEG_QUALITY = 0.78;
const HISTORY_MAX_DIMENSION = 480;
const HISTORY_JPEG_QUALITY = 0.72;

type PreparedImage = {
  base64: string;
  mimeType: string;
  uri: string;
};

const formatClassName = (value: string) => {
  if (value === 'Unknown') {
    return 'Unknown leaf';
  }
  return value.replace(/_{2,}/g, ' · ').replace(/_/g, ' ');
};

const toDataUri = (base64: string, mimeType: string) => `data:${mimeType};base64,${base64}`;

const renderJpegFromImage = (
  image: HTMLImageElement,
  maxSize: number,
  quality: number,
): string => {
  const scale = Math.min(
    1,
    maxSize / Math.max(image.naturalWidth || 1, image.naturalHeight || 1),
  );
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round((image.naturalWidth || 1) * scale));
  canvas.height = Math.max(1, Math.round((image.naturalHeight || 1) * scale));
  const context = canvas.getContext('2d');
  if (!context) {
    return image.src;
  }
  context.fillStyle = '#FFFFFF';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', quality);
};

const resizeWebImage = (
  source: string,
  maxSize: number,
  quality: number,
): Promise<PreparedImage> =>
  new Promise((resolve, reject) => {
    const image = document.createElement('img');
    image.onload = () => {
      try {
        const uri = renderJpegFromImage(image, maxSize, quality);
        const base64 = uri.includes(',') ? uri.slice(uri.indexOf(',') + 1) : '';
        if (!base64) {
          reject(new Error('Could not prepare the photo. Please choose it again.'));
          return;
        }
        resolve({ base64, mimeType: 'image/jpeg', uri });
      } catch {
        reject(new Error('Could not prepare the photo. Please choose it again.'));
      }
    };
    image.onerror = () =>
      reject(new Error('Could not read that photo. Please choose a different image.'));
    image.src = source;
  });

// Browsers hand back short-lived blob URLs and localStorage is only a few MB. Keep a
// compact JPEG copy for the saved scan history so it still loads after a refresh.
const createWebHistoryImage = (base64: string, mimeType: string): Promise<string> => {
  const original = toDataUri(base64, mimeType);
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return Promise.resolve(original);
  }

  return new Promise((resolve) => {
    const image = document.createElement('img');
    image.onload = () => {
      try {
        resolve(renderJpegFromImage(image, HISTORY_MAX_DIMENSION, HISTORY_JPEG_QUALITY));
      } catch {
        resolve(original);
      }
    };
    image.onerror = () => resolve(original);
    image.src = original;
  });
};

// Phone cameras produce very large files. Downscale and re-encode before upload so the
// request stays fast, fits within the service limit, and does not keep a full-size image
// in memory while the scan is running.
const prepareImageForUpload = async (
  asset: ImagePicker.ImagePickerAsset,
): Promise<PreparedImage> => {
  const originalMime = asset.mimeType ?? 'image/jpeg';

  if (Platform.OS === 'web') {
    const source = asset.uri || (asset.base64 ? toDataUri(asset.base64, originalMime) : '');
    if (!source) {
      throw new Error('Could not read that photo. Please choose it again.');
    }
    return resizeWebImage(source, MAX_UPLOAD_DIMENSION, UPLOAD_JPEG_QUALITY);
  }

  try {
    const width = asset.width ?? 0;
    const height = asset.height ?? 0;
    const longestSide = Math.max(width, height);
    const actions: Action[] =
      longestSide > MAX_UPLOAD_DIMENSION
        ? [
            {
              resize:
                width >= height
                  ? { width: MAX_UPLOAD_DIMENSION }
                  : { height: MAX_UPLOAD_DIMENSION },
            },
          ]
        : [];
    const result = await manipulateAsync(asset.uri, actions, {
      compress: UPLOAD_JPEG_QUALITY,
      format: SaveFormat.JPEG,
      base64: true,
    });
    if (result.base64) {
      return { base64: result.base64, mimeType: 'image/jpeg', uri: result.uri };
    }
  } catch (manipulationError) {
    console.warn('Could not resize image before upload:', manipulationError);
  }

  if (asset.base64) {
    return { base64: asset.base64, mimeType: originalMime, uri: asset.uri };
  }
  throw new Error('Could not prepare the photo. Please choose it again.');
};

const PredictionScreen = () => {
  const navigation = useNavigation();
  const { addScan } = useScanHistory();
  const { gutter, width, isCompact, isTablet } = useResponsive();
  // Two side-by-side photo buttons start truncating their labels on common phone
  // widths (including iPhone SE and 360dp Android handsets), so stack them early.
  const stackPhotoActions = width < 480;
  const canUseCamera =
    Platform.OS !== 'web' ||
    (typeof navigator !== 'undefined' &&
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent));
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendImageToAPI = async (base64: string, mimeType: string, imageUri: string) => {
    setIsPredicting(true);
    try {
      const result = await predict({ base64, mimeType });
      if (result) {
        const matched = getDiseaseByModelLabel(result.predicted_class);
        const historyImageUri =
          Platform.OS === 'web'
            ? await createWebHistoryImage(base64, mimeType)
            : imageUri;
        setPrediction(result);
        addScan({
          imageUri: historyImageUri,
          modelLabel: result.predicted_class,
          confidence: result.confidence,
          symptoms: result.symptoms,
          diseaseId: matched?.id,
        });
      } else {
        setError('No prediction was returned. Please try another photo.');
      }
    } catch (requestError: any) {
      console.error('Error making prediction:', requestError);
      setError(requestError?.message ?? 'Failed to get a prediction. Please try again.');
    } finally {
      setIsPredicting(false);
    }
  };

  const handleAsset = async (asset?: ImagePicker.ImagePickerAsset) => {
    if (!asset?.uri) {
      setError('No image data was received. Please choose the photo again.');
      return;
    }
    setPrediction(null);
    setError(null);
    setIsPredicting(true);
    try {
      const prepared = await prepareImageForUpload(asset);
      setSelectedImage(prepared.uri);
      await sendImageToAPI(prepared.base64, prepared.mimeType, prepared.uri);
    } catch (preparationError: any) {
      console.warn('Error preparing image:', preparationError);
      setIsPredicting(false);
      setError(preparationError?.message ?? 'Could not prepare the photo. Please try again.');
    }
  };

  const openCamera = async () => {
    setError(null);
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setError('Camera access is off. Allow camera access in Settings to take a leaf photo.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        quality: 0.85,
        base64: Platform.OS === 'web',
      });
      if (!result.canceled) {
        void handleAsset(result.assets[0]);
      }
    } catch (cameraError: any) {
      console.warn(cameraError);
      setError('The camera could not be opened. Please try the photo library instead.');
    }
  };

  const openGallery = async () => {
    setError(null);
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setError('Photo access is off. Allow access in Settings to choose a leaf photo.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.85,
        base64: Platform.OS === 'web',
      });
      if (!result.canceled) {
        void handleAsset(result.assets[0]);
      }
    } catch (pickerError: any) {
      console.warn(pickerError);
      setError('The photo library could not be opened. Please try again.');
    }
  };

  const confidence = prediction
    ? Math.min(Math.max(Number(prediction.confidence) || 0, 0), 100)
    : 0;
  const matchedGuide = prediction
    ? getDiseaseByModelLabel(prediction.predicted_class)
    : undefined;
  const matchedCrop = matchedGuide ? getCropById(matchedGuide.cropId) : undefined;
  const differentialGuides = (prediction?.differential ?? [])
    .map((label) => getDiseaseByModelLabel(label))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide));
  const recognized = Boolean(matchedGuide);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <LinearGradient colors={gradients.screen} style={StyleSheet.absoluteFill} />
      <View style={styles.pageGlow} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <View
          style={[
            styles.content,
            { paddingHorizontal: gutter, maxWidth: isTablet ? 820 : 760 },
          ]}
        >
          <ScreenHeader
            eyebrow="AI diagnosis"
            title="Scan a crop"
            subtitle="Add a clear photo of the affected leaf, fruit, stem, or whole plant."
            onBack={() => navigation.goBack()}
            compact={isCompact}
          />

          {!selectedImage ? (
            <View style={[styles.uploadCard, shadows.card]}>
              <LinearGradient colors={gradients.primary} style={styles.uploadIcon}>
                <Ionicons name="scan-outline" size={isCompact ? 35 : 40} color={colors.white} />
                <View style={styles.uploadIconLeaf}>
                  <Ionicons name="leaf" size={15} color={colors.primary} />
                </View>
              </LinearGradient>
              <Text style={[styles.uploadTitle, { fontSize: isCompact ? 21 : 23 }]}>
                Add a crop photo
              </Text>
              <Text style={styles.uploadText}>
                Fill the frame with the affected plant part and avoid shadows or blur for a
                more useful result.
              </Text>

              <View style={styles.tips}>
                {photoTips.map((tip) => (
                  <View key={tip.label} style={styles.tipChip}>
                    <Ionicons name={tip.icon} size={14} color={colors.primary} />
                    <Text style={styles.tipChipText}>{tip.label}</Text>
                  </View>
                ))}
              </View>

              <View style={[styles.buttonGroup, stackPhotoActions && styles.buttonGroupStack]}>
                <AppButton
                  label={Platform.OS === 'web' ? 'Choose photo' : 'Open gallery'}
                  icon="images-outline"
                  onPress={openGallery}
                  disabled={isPredicting}
                  style={[styles.mediaButton, stackPhotoActions && styles.mediaButtonStack]}
                />
                {canUseCamera ? (
                  <AppButton
                    label="Take photo"
                    icon="camera-outline"
                    variant="secondary"
                    onPress={openCamera}
                    disabled={isPredicting}
                    style={[styles.mediaButton, stackPhotoActions && styles.mediaButtonStack]}
                  />
                ) : null}
              </View>
            </View>
          ) : (
            <>
              <View style={[styles.previewCard, shadows.card]}>
                <Image source={{ uri: selectedImage }} style={styles.previewImage} resizeMode="cover" />
                <LinearGradient colors={gradients.photoFade} style={styles.previewFade} />
                <View style={styles.previewLabel}>
                  <View style={styles.previewDot} />
                  <Text style={styles.previewLabelText}>Crop photo ready</Text>
                </View>
              </View>

              <View
                style={[
                  styles.buttonGroup,
                  styles.previewActions,
                  stackPhotoActions && styles.buttonGroupStack,
                ]}
              >
                <AppButton
                  label="Choose another"
                  icon="images-outline"
                  variant="secondary"
                  onPress={openGallery}
                  disabled={isPredicting}
                  style={[styles.mediaButton, stackPhotoActions && styles.mediaButtonStack]}
                />
                {canUseCamera ? (
                  <AppButton
                    label="Take new photo"
                    icon="camera-outline"
                    variant="secondary"
                    onPress={openCamera}
                    disabled={isPredicting}
                    style={[styles.mediaButton, stackPhotoActions && styles.mediaButtonStack]}
                  />
                ) : null}
              </View>
            </>
          )}

          {isPredicting ? (
            <View style={[styles.loadingCard, shadows.card]}>
              <View style={styles.loadingIcon}>
                <ActivityIndicator size="large" color={colors.primary} />
              </View>
              <Text style={styles.loadingTitle}>Examining your photo…</Text>
              <Text style={styles.loadingText}>
                Checking visual patterns and visible symptoms. This can take a few seconds.
              </Text>
            </View>
          ) : null}

          {error && !isPredicting ? (
            <View style={styles.errorCard}>
              <View style={styles.errorIcon}>
                <Ionicons name="alert-circle-outline" size={23} color={colors.danger} />
              </View>
              <View style={styles.errorCopy}>
                <Text style={styles.errorTitle}>We couldn’t analyze that photo</Text>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            </View>
          ) : null}

          {prediction && !isPredicting ? (
            <>
              <View style={[styles.resultCard, shadows.card]}>
                <LinearGradient colors={gradients.result} style={styles.resultTop}>
                  <View style={styles.resultGlow} />
                  <View style={styles.resultTopRow}>
                    <View style={styles.resultBadge}>
                      <Ionicons
                        name={recognized ? 'checkmark-circle' : 'help-circle'}
                        size={15}
                        color={colors.lime}
                      />
                      <Text style={styles.resultBadgeText}>
                        {recognized ? 'LIKELY CATALOG MATCH' : 'UNCERTAIN RESULT'}
                      </Text>
                    </View>
                    <View style={styles.resultLeaf}>
                      <Ionicons name="leaf-outline" size={18} color={colors.lime} />
                    </View>
                  </View>
                  <Text style={styles.resultLabel}>
                    {matchedCrop && matchedGuide
                      ? `${matchedCrop.shortName} · ${matchedGuide.category}`
                      : 'Most likely match'}
                  </Text>
                  <Text
                    style={[
                      styles.resultClass,
                      { fontSize: isCompact ? 26 : isTablet ? 35 : 31 },
                    ]}
                  >
                    {matchedGuide?.name ?? formatClassName(prediction.predicted_class)}
                  </Text>
                </LinearGradient>

                <View style={styles.resultBody}>
                  <View style={styles.confidenceHeader}>
                    <View>
                      <Text style={styles.metricLabel}>Model confidence</Text>
                      <Text style={styles.metricValue}>{confidence.toFixed(1)}%</Text>
                    </View>
                    <View style={styles.metricIcon}>
                      <Ionicons name="analytics-outline" size={22} color={colors.primary} />
                    </View>
                  </View>
                  <View
                    accessibilityRole="progressbar"
                    accessibilityLabel="Prediction confidence"
                    accessibilityValue={{ min: 0, max: 100, now: Math.round(confidence) }}
                    style={styles.progressTrack}
                  >
                    <LinearGradient
                      colors={[colors.primaryBright, colors.primary]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[styles.progressFill, { width: `${confidence}%` }]}
                    />
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.symptomsHeader}>
                    <View style={styles.symptomsIcon}>
                      <Ionicons name="eye-outline" size={20} color={colors.primary} />
                    </View>
                    <Text style={styles.symptomsTitle}>What we noticed</Text>
                  </View>
                  <Text style={styles.symptomsText}>
                    {prediction.symptoms || 'No symptom description was returned for this image.'}
                  </Text>

                  {matchedGuide && matchedCrop ? (
                    <>
                      <View style={styles.divider} />
                      <View style={[styles.matchCard, { backgroundColor: matchedCrop.tint }]}>
                        <View style={styles.matchHeader}>
                          <View style={[styles.matchIcon, { backgroundColor: matchedCrop.accent }]}>
                            <Ionicons name="book-outline" size={18} color={colors.white} />
                          </View>
                          <View style={styles.matchHeading}>
                            <Text style={[styles.matchEyebrow, { color: matchedCrop.accent }]}>
                              MATCHED DISEASE GUIDE
                            </Text>
                            <Text style={styles.matchName}>{matchedGuide.name}</Text>
                          </View>
                        </View>
                        <Text style={styles.matchSummary}>{matchedGuide.summary}</Text>
                        <AppButton
                          label="Open full guide"
                          icon="document-text-outline"
                          trailingIcon="arrow-forward"
                          onPress={() =>
                            navigation.navigate('DiseaseDetail', { diseaseId: matchedGuide.id })
                          }
                          style={styles.matchButton}
                        />
                      </View>
                    </>
                  ) : null}

                  {differentialGuides.length > 0 ? (
                    <>
                      <Text style={styles.alternativesTitle}>Other possibilities to compare</Text>
                      <View style={styles.alternatives}>
                        {differentialGuides.map((guide) => (
                          <Pressable
                            key={guide.id}
                            accessibilityRole="button"
                            accessibilityLabel={`Open alternative guide ${guide.name}`}
                            hitSlop={{ top: 6, bottom: 6, left: 2, right: 2 }}
                            onPress={() =>
                              navigation.navigate('DiseaseDetail', { diseaseId: guide.id })
                            }
                            style={({ pressed }) => [
                              styles.alternativeChip,
                              pressed && styles.chipPressed,
                            ]}
                          >
                            <Text style={styles.alternativeText}>{guide.name}</Text>
                            <Ionicons name="chevron-forward" size={14} color={colors.muted} />
                          </Pressable>
                        ))}
                      </View>
                    </>
                  ) : null}
                </View>
              </View>

              {!matchedGuide ? (
                <View style={styles.unknownCard}>
                  <View style={styles.unknownIcon}>
                    <Ionicons name="camera-outline" size={23} color={colors.primary} />
                  </View>
                  <View style={styles.unknownCopy}>
                    <Text style={styles.unknownTitle}>A clearer photo can help</Text>
                    <Text style={styles.unknownText}>
                      Photograph one leaf in good light, fill the frame, and keep both healthy
                      and affected areas visible. You can also browse the crop library manually.
                    </Text>
                  </View>
                </View>
              ) : null}

              <View style={styles.disclaimer}>
                <Ionicons name="information-circle-outline" size={19} color={colors.primary} />
                <Text style={styles.disclaimerText}>
                  {recognized
                    ? 'This is a likely match from a single photo, not a confirmed diagnosis. Confidence is the model’s estimate and has not been laboratory validated.'
                    : 'The photo did not support a reliable catalog match. Try another image or compare symptoms in the crop library.'}
                </Text>
              </View>
            </>
          ) : null}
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
    width: 280,
    height: 280,
    borderRadius: 140,
    top: -150,
    right: -115,
    backgroundColor: 'rgba(214,242,125,0.2)',
  },
  scrollContent: {
    paddingTop: 14,
    paddingBottom: 38,
  },
  content: {
    width: '100%',
    alignSelf: 'center',
  },
  uploadCard: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 20,
  },
  uploadIcon: {
    width: 86,
    height: 86,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  uploadIconLeaf: {
    position: 'absolute',
    width: 29,
    height: 29,
    right: -5,
    bottom: -3,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.lime,
    borderWidth: 3,
    borderColor: colors.surface,
  },
  uploadTitle: {
    color: colors.ink,
    fontWeight: '800',
    letterSpacing: -0.45,
    textAlign: 'center',
  },
  uploadText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 410,
  },
  tips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 18,
    marginBottom: 23,
  },
  tipChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: radii.pill,
    backgroundColor: colors.primarySoft,
  },
  tipChipText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  buttonGroup: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10,
    width: '100%',
  },
  buttonGroupStack: {
    flexDirection: 'column',
  },
  mediaButton: {
    flex: 1,
    paddingHorizontal: 12,
  },
  mediaButtonStack: {
    flex: 0,
    width: '100%',
  },
  previewCard: {
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    aspectRatio: 4 / 3,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  previewFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 92,
  },
  previewLabel: {
    position: 'absolute',
    left: 14,
    bottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(8,35,27,0.68)',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: radii.pill,
  },
  previewDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.lime,
  },
  previewLabelText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '800',
  },
  previewActions: {
    marginTop: 12,
  },
  loadingCard: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    paddingHorizontal: 24,
    paddingVertical: 28,
    marginTop: 16,
  },
  loadingIcon: {
    width: 62,
    height: 62,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
    marginBottom: 14,
  },
  loadingTitle: {
    color: colors.ink,
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.25,
  },
  loadingText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 6,
    maxWidth: 330,
  },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: colors.dangerSoft,
    borderRadius: radii.lg,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: 'rgba(185,75,61,0.15)',
  },
  errorIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.65)',
  },
  errorCopy: {
    flex: 1,
  },
  errorTitle: {
    color: colors.danger,
    fontSize: 15,
    fontWeight: '800',
  },
  errorText: {
    color: '#70413A',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  resultCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    overflow: 'hidden',
    marginTop: 16,
  },
  resultTop: {
    paddingHorizontal: 21,
    paddingTop: 19,
    paddingBottom: 22,
    overflow: 'hidden',
  },
  resultGlow: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    right: -80,
    top: -100,
    backgroundColor: 'rgba(214,242,125,0.11)',
  },
  resultTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 19,
  },
  resultBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radii.pill,
  },
  resultBadgeText: {
    color: colors.lime,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.05,
  },
  resultLeaf: {
    width: 35,
    height: 35,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  resultLabel: {
    color: 'rgba(255,255,255,0.63)',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  resultClass: {
    color: colors.white,
    fontWeight: '800',
    letterSpacing: -0.6,
    lineHeight: 38,
    marginTop: 5,
    paddingRight: 24,
  },
  resultBody: {
    padding: 21,
  },
  confidenceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metricLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  metricValue: {
    color: colors.ink,
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 2,
  },
  metricIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
    marginTop: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 19,
  },
  symptomsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  symptomsIcon: {
    width: 35,
    height: 35,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  symptomsTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  symptomsText: {
    color: colors.inkSoft,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 12,
  },
  matchCard: {
    borderRadius: radii.lg,
    padding: 16,
  },
  matchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  matchIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchHeading: {
    flex: 1,
  },
  matchEyebrow: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.15,
  },
  matchName: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginTop: 2,
  },
  matchSummary: {
    color: colors.inkSoft,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 11,
  },
  matchButton: {
    marginTop: 14,
    minHeight: 48,
  },
  alternativesTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 19,
    marginBottom: 9,
  },
  alternatives: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  alternativeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  alternativeText: {
    color: colors.inkSoft,
    fontSize: 12,
    fontWeight: '700',
  },
  chipPressed: {
    opacity: 0.62,
  },
  unknownCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.lg,
    padding: 16,
    marginTop: 16,
  },
  unknownIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.72)',
  },
  unknownCopy: {
    flex: 1,
  },
  unknownTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '800',
  },
  unknownText: {
    color: colors.inkSoft,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    paddingHorizontal: 5,
    marginTop: 17,
  },
  disclaimerText: {
    flex: 1,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
});

export default PredictionScreen;
