import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  ActionButton,
  openSupportEmail,
  scrollToId,
  SectionEyebrow,
  SiteFooter,
  SiteHeader,
  siteColors as C,
  useSiteWidth,
} from '../components/SiteChrome';

const gradient = (value: string) => ({ backgroundImage: value } as object);
const webTexture = (value: string, size: string) => ({ backgroundImage: value, backgroundSize: size } as object);

const STATS = [
  { value: '12', label: 'Major crops covered' },
  { value: '53', label: 'Curated field guides' },
  { value: '5', label: 'Condition categories' },
  { value: '0', label: 'Photos stored by service' },
];

const CROPS = [
  'Rice',
  'Wheat',
  'Corn / Maize',
  'Barley',
  'Sorghum',
  'Pearl Millet',
  'Soybean',
  'Groundnut',
  'Cotton',
  'Sugarcane',
  'Potato',
  'Tomato',
];

const STEPS: Array<{
  number: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  body: string;
}> = [
  {
    number: '01',
    icon: 'camera-outline',
    title: 'Snap or upload',
    body: 'Take a clear close-up of the affected leaf, stem, fruit, or whole plant in soft, natural light.',
  },
  {
    number: '02',
    icon: 'search-outline',
    title: 'AI compares the signs',
    body: 'The screening service compares visible symptoms with a constrained catalog of 12 crops and 53 guides.',
  },
  {
    number: '03',
    icon: 'reader-outline',
    title: 'Review and decide',
    body: 'See the likely match, confidence estimate, visible evidence, and lookalikes before you act.',
  },
];

const PREVIEWS: Array<{
  tag: string;
  title: string;
  body: string;
  source: ImageSourcePropType;
}> = [
  {
    tag: 'SCAN',
    title: 'Guided photo capture',
    body: 'Helpful framing tips for better light, sharp focus, and the right plant part.',
    source: require('../assets/app-upload.jpg'),
  },
  {
    tag: 'LIBRARY',
    title: 'Explore 12 major crops',
    body: 'Search crops and open practical guides for the conditions that matter most.',
    source: require('../assets/app-library.jpg'),
  },
  {
    tag: 'FIELD GUIDE',
    title: 'Guidance you can use',
    body: 'Signs, causes, management, and prevention — organized in one clear reading flow.',
    source: require('../assets/app-guide.jpg'),
  },
];

export default function ServiceHome() {
  const width = useSiteWidth();
  const mobile = width < 820;
  const narrow = width < 440;
  const pad = width < 540 ? 20 : width < 820 ? 28 : 32;

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false}>
      <View
        style={[
          styles.heroWrap,
          gradient('linear-gradient(145deg, #041712 0%, #082B21 42%, #0F4B37 100%)'),
        ]}
      >
        <View
          style={[
            styles.heroDots,
            webTexture('radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)', '26px 26px'),
          ]}
        />
        <View
          style={[
            styles.heroGlowA,
            narrow && styles.heroGlowANarrow,
            gradient('radial-gradient(circle at center, rgba(215,244,126,0.24) 0%, rgba(215,244,126,0) 68%)'),
          ]}
        />
        <View
          style={[
            styles.heroGlowB,
            narrow && styles.heroGlowBNarrow,
            gradient('radial-gradient(circle at center, rgba(53,193,143,0.24) 0%, rgba(53,193,143,0) 70%)'),
          ]}
        />

        <SiteHeader mode="dark" active="home" onSectionPress={scrollToId} />

        <View
          style={[
            styles.heroInner,
            { paddingHorizontal: pad },
            mobile ? styles.heroInnerMobile : styles.heroInnerWide,
          ]}
        >
          <View style={[styles.heroCopy, mobile && styles.heroCopyMobile]}>
            <SectionEyebrow mode="dark" icon="sparkles-outline" label="AI-powered crop health screening" />
            <Text
              style={[
                styles.heroTitle,
                { fontSize: narrow ? 40 : mobile ? 48 : width < 1080 ? 56 : 64 },
                { lineHeight: narrow ? 44 : mobile ? 52 : width < 1080 ? 60 : 68 },
              ]}
            >
              Spot problems early.{'\n'}
              <Text style={styles.heroTitleAccent}>Grow with confidence.</Text>
            </Text>
            <Text style={[styles.heroSubtitle, mobile && styles.heroSubtitleMobile]}>
              Snap a clear photo of an affected leaf, stem, or fruit. Crops Care compares the visible signs with
              a curated catalog of 53 field guides — giving you a likely match, confidence score, and lookalikes
              in seconds.
            </Text>

            <View style={styles.heroActions}>
              <ActionButton
                label="Explore features"
                icon="arrow-down-outline"
                variant="lime"
                compact={narrow}
                onPress={() => scrollToId('features')}
              />
              <ActionButton
                label="See how it works"
                icon="arrow-forward"
                variant="outlineLight"
                compact={narrow}
                onPress={() => scrollToId('how-it-works')}
              />
            </View>

            <View style={styles.heroTrust}>
              <View style={styles.heroTrustItem}>
                <Ionicons name="checkmark-circle" size={16} color={C.lime} />
                <Text style={styles.heroTrustText}>No account needed</Text>
              </View>
              <View style={styles.heroTrustItem}>
                <Ionicons name="checkmark-circle" size={16} color={C.lime} />
                <Text style={styles.heroTrustText}>Photos are not stored</Text>
              </View>
              <View style={styles.heroTrustItem}>
                <Ionicons name="checkmark-circle" size={16} color={C.lime} />
                <Text style={styles.heroTrustText}>Works on iOS & Android</Text>
              </View>
            </View>
          </View>

          <HeroVisual narrow={narrow} mobile={mobile} />
        </View>
      </View>

      <View style={[styles.statsOverlap, { paddingHorizontal: pad }]}>
        <StatsCard mobile={width < 700} />
      </View>

      <View style={[styles.container, { paddingHorizontal: pad }]}>
        <FeaturesSection mobile={mobile} width={width} />
        <HowItWorksSection mobile={mobile} narrow={narrow} />
        <PreviewSection mobile={mobile} width={width} />
        <SafetySection mobile={mobile} />
        <ContactSection mobile={mobile} narrow={narrow} />
      </View>

      <SiteFooter onSectionPress={scrollToId} />
    </ScrollView>
  );
}

function HeroVisual({ narrow, mobile }: { narrow: boolean; mobile: boolean }) {
  const phoneW = narrow ? 206 : mobile ? 238 : 268;
  const phoneH = Math.round(phoneW * (1564 / 720));
  const stageHeight = phoneH + (narrow ? 40 : 62);
  const resultW = narrow ? 166 : 212;
  const orbit = phoneW * 1.5;

  return (
    <View
      style={[
        styles.stage,
        { height: stageHeight, maxWidth: mobile ? 390 : 510 },
        narrow && styles.stageNarrow,
      ]}
    >
      <View
        style={[
          styles.phoneGlow,
          {
            width: phoneW * 1.9,
            height: phoneW * 1.9,
            borderRadius: phoneW,
            marginLeft: -phoneW * 0.95,
            marginTop: -phoneW * 0.95,
          },
          gradient('radial-gradient(circle at center, rgba(215,244,126,0.3) 0%, rgba(215,244,126,0.07) 42%, rgba(215,244,126,0) 72%)'),
        ]}
      />
      <View
        style={[
          styles.orbitOuter,
          { width: orbit, height: orbit, borderRadius: orbit / 2, marginLeft: -orbit / 2, marginTop: -orbit / 2 },
        ]}
      />
      <View
        style={[
          styles.orbitInner,
          {
            width: orbit * 0.78,
            height: orbit * 0.78,
            borderRadius: orbit * 0.39,
            marginLeft: -orbit * 0.39,
            marginTop: -orbit * 0.39,
          },
        ]}
      />

      <View
        style={[
          styles.phoneFrame,
          {
            width: phoneW,
            height: phoneH,
            borderRadius: phoneW * 0.16,
            padding: narrow ? 5 : 7,
          },
        ]}
      >
        <View style={[styles.phoneScreen, { borderRadius: phoneW * 0.115 }]}>
          <Image source={require('../assets/app-home.jpg')} style={styles.phoneImage} resizeMode="cover" />
        </View>
      </View>

      <View
        style={[
          styles.privacyPill,
          narrow && styles.privacyPillNarrow,
          { top: narrow ? 0 : 40, right: narrow ? 0 : -6 },
        ]}
      >
        <View style={[styles.privacyIcon, narrow && styles.privacyIconNarrow]}>
          <Ionicons name="lock-closed" size={narrow ? 11 : 13} color={C.emerald} />
        </View>
        <View>
          <Text style={[styles.privacyPillTitle, narrow && { fontSize: 10.5 }]}>Photos not stored</Text>
          {!narrow ? <Text style={styles.privacyPillBody}>Private by design</Text> : null}
        </View>
      </View>

      <View style={[styles.resultCard, { width: resultW, left: narrow ? 0 : -8, bottom: narrow ? 0 : 24 }]}>
        <View style={styles.resultTop}>
          <View style={[styles.resultIcon, narrow && styles.resultIconNarrow]}>
            <Ionicons name="sparkles" size={narrow ? 11 : 13} color={C.emerald} />
          </View>
          <Text style={[styles.resultKicker, narrow && { fontSize: 8 }]}>LIKELY MATCH</Text>
        </View>
        <Text style={[styles.resultTitle, narrow && { fontSize: 13.5 }]}>Wheat Brown Rust</Text>
        <View style={styles.resultTrack}>
          <View style={styles.resultFill} />
        </View>
        <View style={styles.resultMetaRow}>
          <Text style={[styles.resultMeta, narrow && { fontSize: 9.5 }]}>Confidence</Text>
          <Text style={[styles.resultPercent, narrow && { fontSize: 11.5 }]}>90%</Text>
        </View>
      </View>
    </View>
  );
}

function StatsCard({ mobile }: { mobile: boolean }) {
  return (
    <View style={[styles.statsCard, mobile && styles.statsCardMobile]}>
      {STATS.map((item, index) => (
        <View
          key={item.label}
          style={[
            styles.statItem,
            mobile && styles.statItemMobile,
            !mobile && index > 0 && styles.statItemBorder,
          ]}
        >
          <Text style={[styles.statValue, mobile && { fontSize: 30 }]}>{item.value}</Text>
          <Text style={[styles.statLabel, mobile && { fontSize: 12 }]}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

function FeaturesSection({ mobile, width }: { mobile: boolean; width: number }) {
  const smallCardBasis = width >= 1000 ? '31.4%' : '100%';
  return (
    <View style={styles.section} nativeID="features">
      <View style={styles.sectionHeadingRow}>
        <View style={styles.sectionHeadingCopy}>
          <SectionEyebrow icon="leaf-outline" label="Built for the field" />
          <Text style={[styles.sectionTitle, mobile && styles.sectionTitleMobile]}>
            A clearer look at crop health.
          </Text>
          <Text style={[styles.sectionSubtitle, mobile && styles.sectionSubtitleMobile]}>
            Clear, evidence-based guidance in your pocket — designed to help you look closer, ask better
            questions, and act sooner.
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.featuredCard,
          gradient('linear-gradient(132deg, #071F18 0%, #0A3126 52%, #115640 100%)'),
          { padding: mobile ? 24 : 42, flexDirection: mobile ? 'column' : 'row', gap: mobile ? 28 : 42 },
        ]}
      >
        <View
          style={[
            styles.featuredGlow,
            gradient('radial-gradient(circle at center, rgba(215,244,126,0.2) 0%, rgba(215,244,126,0) 70%)'),
          ]}
        />
        <View style={styles.featuredCopy}>
          <View style={styles.darkPill}>
            <Ionicons name="scan-outline" size={13} color={C.lime} />
            <Text style={styles.darkPillText}>AI-ASSISTED SCREENING</Text>
          </View>
          <Text style={[styles.featuredTitle, mobile && { fontSize: 29, lineHeight: 34 }]}>
            See the evidence, not just a label.
          </Text>
          <Text style={styles.featuredBody}>
            Every screening returns a likely catalog match with visible signs, an evidence-based confidence
            estimate, and possible lookalikes to compare.
          </Text>
          <View style={styles.checkList}>
            <CheckItem text="Likely catalog match" />
            <CheckItem text="Confidence estimate" />
            <CheckItem text="Visible signs and evidence" />
            <CheckItem text="Possible lookalikes" />
          </View>
        </View>

        <View
          style={[
            styles.featuredVisual,
            { height: mobile ? 358 : 424, width: mobile ? '100%' : 276 },
          ]}
        >
          <View style={styles.featuredVisualHalo} />
          <View style={styles.featuredPhoneRing}>
            <Image
              source={require('../assets/app-result.jpg')}
              style={[styles.featuredShot, mobile ? styles.featuredShotMobile : null]}
              resizeMode="cover"
            />
          </View>
        </View>
      </View>

      <View style={styles.featureGrid}>
        <View style={[styles.infoCard, { flexBasis: smallCardBasis }]}>
          <View>
            <View style={[styles.infoIcon, { backgroundColor: C.mintSoft }]}>
              <Ionicons name="lock-closed-outline" size={22} color={C.emerald} />
            </View>
            <Text style={styles.infoTitle}>Private by design</Text>
            <Text style={styles.infoBody}>
              No account, no ads, and no tracking. The screening service does not store your photos.
            </Text>
          </View>
          <View style={[styles.infoBadge, { backgroundColor: C.limeSoft }]}>
            <Ionicons name="shield-checkmark-outline" size={14} color={C.forest} />
            <Text style={[styles.infoBadgeText, { color: C.forest }]}>Photos not stored</Text>
          </View>
        </View>

        <View style={[styles.infoCard, { flexBasis: smallCardBasis }]}>
          <View>
            <View style={[styles.infoIcon, { backgroundColor: C.amberSoft }]}>
              <Ionicons name="book-outline" size={22} color={C.amber} />
            </View>
            <Text style={styles.infoTitle}>53 practical field guides</Text>
            <Text style={styles.infoBody}>
              Signs, causes, management, and prevention — organized across 12 major crops.
            </Text>
          </View>
          <View style={styles.chipRow}>
            {['Corn', 'Wheat', 'Rice', '+9 more'].map((crop) => (
              <View key={crop} style={styles.cropChip}>
                <Text style={styles.cropChipText}>{crop}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.infoCard, { flexBasis: smallCardBasis }]}>
          <View>
            <View style={[styles.infoIcon, { backgroundColor: C.sky }]}>
              <Ionicons name="phone-portrait-outline" size={22} color="#317B98" />
            </View>
            <Text style={styles.infoTitle}>Clear in the field</Text>
            <Text style={styles.infoBody}>
              Focused screens, plain-language guidance, and a connected catalog built for fast checks.
            </Text>
          </View>
          <View style={styles.platformRow}>
            <Ionicons name="logo-apple" size={17} color={C.inkSoft} />
            <Ionicons name="logo-android" size={17} color={C.inkSoft} />
            <Text style={styles.platformText}>iPhone · iPad · Android</Text>
          </View>
        </View>
      </View>

    </View>
  );
}

function CheckItem({ text }: { text: string }) {
  return (
    <View style={styles.checkItem}>
      <View style={styles.checkIcon}>
        <Ionicons name="checkmark" size={12} color={C.forest} />
      </View>
      <Text style={styles.checkText}>{text}</Text>
    </View>
  );
}

function HowItWorksSection({ mobile, narrow }: { mobile: boolean; narrow: boolean }) {
  return (
    <View style={styles.section} nativeID="how-it-works">
      <View style={styles.sectionHeadingRow}>
        <View style={styles.sectionHeadingCopy}>
          <SectionEyebrow icon="flash-outline" label="Simple by design" />
          <Text style={[styles.sectionTitle, mobile && styles.sectionTitleMobile]}>
            From photo to field insight in seconds.
          </Text>
          <Text style={[styles.sectionSubtitle, mobile && styles.sectionSubtitleMobile]}>
            Three calm, focused steps — with context and uncertainty built into every result.
          </Text>
        </View>
      </View>

      <View style={[styles.stepsRow, mobile && styles.stepsRowMobile]}>
        {STEPS.map((step) => (
          <View key={step.number} style={[styles.stepCard, narrow && { padding: 22 }]}>
            <View style={styles.stepTop}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.number}</Text>
              </View>
              <View style={styles.stepIcon}>
                <Ionicons name={step.icon} size={22} color={C.emerald} />
              </View>
            </View>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.stepBody}>{step.body}</Text>
          </View>
        ))}
      </View>

      <View style={styles.stepsNote}>
        <Ionicons name="information-circle-outline" size={17} color={C.emerald} />
        <Text style={styles.stepsNoteText}>
          Results are a screening aid, not a confirmed diagnosis. Confirm important decisions locally.
        </Text>
      </View>
    </View>
  );
}

function PreviewSection({ mobile, width }: { mobile: boolean; width: number }) {
  const basis = width >= 940 ? '31.5%' : width >= 640 ? '47%' : '100%';
  const frameH = width >= 940 ? 422 : 386;

  return (
    <View style={styles.section}>
      <View style={styles.previewHeading}>
        <SectionEyebrow icon="images-outline" label="Inside the app" />
        <Text style={[styles.sectionTitle, styles.centerText, mobile && styles.sectionTitleMobile]}>
          Designed to be clear when it matters most.
        </Text>
        <Text style={[styles.sectionSubtitle, styles.centerText, mobile && styles.sectionSubtitleMobile]}>
          A focused interface that puts the result — and its limits — front and center.
        </Text>
      </View>

      <View style={styles.previewGrid}>
        {PREVIEWS.map((item) => (
          <View key={item.title} style={[styles.previewCard, { flexBasis: basis }]}>
            <View style={[styles.previewFrame, { height: frameH }]}>
              <Image source={item.source} style={styles.previewImage} resizeMode="contain" />
            </View>
            <View style={styles.previewCopy}>
              <Text style={styles.previewTag}>{item.tag}</Text>
              <Text style={styles.previewTitle}>{item.title}</Text>
              <Text style={styles.previewBody}>{item.body}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

function SafetySection({ mobile }: { mobile: boolean }) {
  return (
    <View style={styles.section} nativeID="safety">
      <View
        style={[
          styles.safetyCard,
          gradient('linear-gradient(135deg, #071F18 0%, #0C3A2B 58%, #13573F 100%)'),
          { padding: mobile ? 24 : 42, flexDirection: mobile ? 'column' : 'row', gap: mobile ? 28 : 44 },
        ]}
      >
        <View
          style={[
            styles.safetyGlow,
            gradient('radial-gradient(circle at center, rgba(215,244,126,0.2) 0%, rgba(215,244,126,0) 70%)'),
          ]}
        />
        <View style={styles.safetyCopy}>
          <View style={styles.safetyIcon}>
            <Ionicons name="shield-checkmark-outline" size={27} color={C.forest} />
          </View>
          <Text style={[styles.safetyTitle, mobile && { fontSize: 29, lineHeight: 34 }]}>
            Clear about what it is — and what it isn&apos;t.
          </Text>
          <Text style={styles.safetyBody}>
            Crops Care is a screening aid, not a confirmed diagnosis. Nutrient deficiency, pests, weather damage,
            and other issues can look like disease. For important decisions, confirm with a local plant diagnostic
            lab or agricultural extension officer.
          </Text>
          <View style={styles.safetyPill}>
            <View style={styles.safetyPillDot} />
            <Text style={styles.safetyPillText}>Screening aid · Not a laboratory diagnosis</Text>
          </View>
        </View>

        <View style={styles.safetyPrinciples}>
          <Principle icon="library-outline" title="Built on a fixed catalog" body="Constrained to a curated set of crop-health guides." />
          <Principle icon="analytics-outline" title="Shows uncertainty" body="Confidence and lookalikes help you interpret every result." />
          <Principle icon="lock-closed-outline" title="Keeps you in control" body="No account, no ads, and no stored photos." />
        </View>
      </View>
    </View>
  );
}

function Principle({ icon, title, body }: { icon: keyof typeof Ionicons.glyphMap; title: string; body: string }) {
  return (
    <View style={styles.principle}>
      <View style={styles.principleIcon}>
        <Ionicons name={icon} size={18} color={C.lime} />
      </View>
      <View style={styles.principleCopy}>
        <Text style={styles.principleTitle}>{title}</Text>
        <Text style={styles.principleBody}>{body}</Text>
      </View>
    </View>
  );
}

function ContactSection({ mobile, narrow }: { mobile: boolean; narrow: boolean }) {
  const router = useRouter();
  return (
    <View style={styles.contactSection}>
      <View style={styles.contactCard}>
        <View style={styles.contactBadge}>
          <View style={styles.contactDot} />
          <Text style={styles.contactBadgeText}>COMING SOON TO iOS & ANDROID</Text>
        </View>
        <Text style={[styles.contactTitle, mobile && { fontSize: 34, lineHeight: 39 }]}>Ready to look closer?</Text>
        <Text style={[styles.contactBody, mobile && { fontSize: 15 }]}>
          Questions about Crops Care, or feedback from the field? We&apos;d love to hear from you.
        </Text>
        <View style={styles.contactActions}>
          <ActionButton
            label="Contact support"
            icon="mail-outline"
            variant="forest"
            compact={narrow}
            onPress={() => openSupportEmail('Crops Care inquiry')}
          />
          <ActionButton
            label="Read privacy policy"
            icon="shield-checkmark-outline"
            variant="outlineDark"
            compact={narrow}
            onPress={() => router.push('/privacy')}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.cream },
  pageContent: { flexGrow: 1, backgroundColor: C.cream },

  heroWrap: {
    width: '100%',
    backgroundColor: C.forest,
    overflow: 'hidden',
    position: 'relative',
  },
  heroDots: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    opacity: 0.34,
  },
  heroGlowA: {
    position: 'absolute',
    width: 720,
    height: 720,
    borderRadius: 360,
    right: -190,
    top: -130,
  },
  heroGlowANarrow: { width: 440, height: 440, borderRadius: 220, right: -160, top: -80 },
  heroGlowB: {
    position: 'absolute',
    width: 640,
    height: 640,
    borderRadius: 320,
    left: -260,
    bottom: -260,
  },
  heroGlowBNarrow: { width: 420, height: 420, borderRadius: 210, left: -200, bottom: -170 },

  heroInner: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  heroInnerWide: {
    flexDirection: 'row',
    paddingTop: 72,
    paddingBottom: 132,
    gap: 44,
  },
  heroInnerMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingTop: 48,
    paddingBottom: 112,
    gap: 46,
  },
  heroCopy: { flex: 1, maxWidth: 655, zIndex: 3 },
  heroCopyMobile: { width: '100%', maxWidth: 620 },
  heroTitle: {
    color: C.white,
    fontWeight: '800',
    letterSpacing: -1.9,
    marginTop: 22,
    maxWidth: 660,
  },
  heroTitleAccent: { color: C.lime },
  heroSubtitle: {
    color: C.whiteSoft,
    fontSize: 17,
    lineHeight: 28,
    marginTop: 24,
    maxWidth: 575,
  },
  heroSubtitleMobile: { fontSize: 15.5, lineHeight: 25, marginTop: 20 },
  heroActions: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginTop: 30 },
  heroTrust: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 18, marginTop: 27 },
  heroTrustItem: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  heroTrustText: { color: C.whiteSoft, fontSize: 12.5, fontWeight: '600' },

  stage: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    flexShrink: 1,
  },
  stageNarrow: { minWidth: 270 },
  phoneGlow: { position: 'absolute', left: '50%', top: '50%' },
  orbitOuter: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    borderWidth: 1,
    borderColor: 'rgba(215,244,126,0.18)',
  },
  orbitInner: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    borderWidth: 1,
    borderColor: 'rgba(215,244,126,0.13)',
  },
  phoneFrame: {
    backgroundColor: '#091A14',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    boxShadow: '0 34px 80px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(215,244,126,0.06)',
  },
  phoneScreen: { flex: 1, overflow: 'hidden', backgroundColor: C.cream },
  phoneImage: { width: '100%', height: '100%' },

  privacyPill: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.94)',
    boxShadow: '0 14px 32px rgba(0,0,0,0.25)',
    zIndex: 5,
  },
  privacyPillNarrow: { paddingHorizontal: 10, paddingVertical: 8, gap: 7, borderRadius: 14 },
  privacyIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: C.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  privacyIconNarrow: { width: 24, height: 24, borderRadius: 8 },
  privacyPillTitle: { color: C.ink, fontSize: 12, fontWeight: '800', letterSpacing: -0.1 },
  privacyPillBody: { color: C.muted, fontSize: 10.5, marginTop: 1 },

  resultCard: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 14,
    boxShadow: '0 24px 52px rgba(0, 0, 0, 0.34)',
    zIndex: 6,
  },
  resultTop: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  resultIcon: {
    width: 25,
    height: 25,
    borderRadius: 8,
    backgroundColor: C.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultIconNarrow: { width: 21, height: 21, borderRadius: 7 },
  resultKicker: { color: C.emerald, fontSize: 9, fontWeight: '800', letterSpacing: 1.05 },
  resultTitle: { color: C.ink, fontSize: 16, fontWeight: '800', letterSpacing: -0.35, marginTop: 9 },
  resultTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: '#E3F0E6',
    marginTop: 11,
    overflow: 'hidden',
  },
  resultFill: { width: '90%', height: '100%', borderRadius: 999, backgroundColor: C.emeraldBright },
  resultMetaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  resultMeta: { color: C.muted, fontSize: 10.5, fontWeight: '600' },
  resultPercent: { color: C.emerald, fontSize: 12.5, fontWeight: '800' },

  statsOverlap: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    marginTop: -52,
    zIndex: 10,
  },
  statsCard: {
    backgroundColor: C.paper,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: C.line,
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingVertical: 26,
    paddingHorizontal: 12,
    boxShadow: '0 20px 50px rgba(14, 45, 33, 0.12)',
  },
  statsCardMobile: { paddingVertical: 12, paddingHorizontal: 4 },
  statItem: { flex: 1, minWidth: 145, alignItems: 'center', paddingHorizontal: 14 },
  statItemMobile: { flexBasis: '50%', flexGrow: 0, minWidth: 0, paddingVertical: 15, paddingHorizontal: 8 },
  statItemBorder: { borderLeftWidth: 1, borderLeftColor: C.lineSoft },
  statValue: { color: C.emerald, fontSize: 36, fontWeight: '800', letterSpacing: -1.2 },
  statLabel: { color: C.muted, fontSize: 12.5, fontWeight: '600', marginTop: 4, textAlign: 'center' },

  container: { width: '100%', maxWidth: 1180, alignSelf: 'center' },
  section: { paddingTop: 88, paddingBottom: 8 },
  sectionHeadingRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 30,
    marginBottom: 34,
  },
  sectionHeadingCopy: { flex: 1, width: '100%', minWidth: 0, maxWidth: 700 },
  previewHeading: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    alignItems: 'center',
    marginBottom: 34,
  },
  sectionTitle: {
    color: C.ink,
    fontSize: 42,
    lineHeight: 48,
    fontWeight: '800',
    letterSpacing: -1.35,
    marginTop: 15,
  },
  sectionTitleMobile: { fontSize: 33, lineHeight: 39, letterSpacing: -0.95 },
  sectionSubtitle: {
    color: C.inkSoft,
    fontSize: 16,
    lineHeight: 26,
    marginTop: 13,
    maxWidth: 630,
  },
  sectionSubtitleMobile: { fontSize: 14.5, lineHeight: 23 },
  centerText: { textAlign: 'center', alignSelf: 'center' },

  featuredCard: {
    borderRadius: 32,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: C.forestMid,
    alignItems: 'center',
    boxShadow: '0 26px 60px rgba(7, 37, 27, 0.18)',
  },
  featuredGlow: {
    position: 'absolute',
    width: 460,
    height: 460,
    borderRadius: 230,
    right: -130,
    bottom: -170,
  },
  featuredCopy: { flex: 1, zIndex: 2, minWidth: 0 },
  darkPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(215,244,126,0.12)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  darkPillText: { color: C.lime, fontSize: 10, fontWeight: '800', letterSpacing: 1.25 },
  featuredTitle: {
    color: C.white,
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '800',
    letterSpacing: -1.1,
    marginTop: 18,
    maxWidth: 520,
  },
  featuredBody: { color: C.whiteSoft, fontSize: 15.5, lineHeight: 25, marginTop: 15, maxWidth: 520 },
  checkList: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 24 },
  checkItem: { flexDirection: 'row', alignItems: 'center', gap: 8, minWidth: 190 },
  checkIcon: {
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: C.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: { color: C.white, fontSize: 13, fontWeight: '700' },

  featuredVisual: {
    borderRadius: 26,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.055)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 22,
    zIndex: 2,
    flexShrink: 0,
  },
  featuredVisualHalo: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(215,244,126,0.09)',
    top: 46,
  },
  featuredPhoneRing: {
    width: 220,
    height: 448,
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 5,
    borderColor: '#091A14',
    backgroundColor: C.cream,
    boxShadow: '0 22px 48px rgba(0,0,0,0.32)',
    transform: [{ rotate: '1.3deg' }],
  },
  featuredShot: { width: '100%', height: '100%' },
  featuredShotMobile: { transform: [{ scale: 1.01 }] },

  featureGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 18, marginTop: 18 },
  infoCard: {
    flexGrow: 1,
    minWidth: 0,
    backgroundColor: C.paper,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: C.line,
    padding: 26,
    minHeight: 262,
    justifyContent: 'space-between',
    gap: 24,
    boxShadow: '0 12px 30px rgba(16, 48, 35, 0.05)',
  },
  infoIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  infoTitle: { color: C.ink, fontSize: 20, fontWeight: '800', letterSpacing: -0.45, marginTop: 19 },
  infoBody: { color: C.inkSoft, fontSize: 14, lineHeight: 22, marginTop: 9 },
  infoBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  infoBadgeText: { fontSize: 11.5, fontWeight: '800' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  cropChip: { backgroundColor: C.mintSoft, borderRadius: 999, paddingHorizontal: 11, paddingVertical: 6 },
  cropChipText: { color: C.emerald, fontSize: 11.5, fontWeight: '700' },
  platformRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  platformText: { color: C.muted, fontSize: 12, fontWeight: '700', marginLeft: 2 },

  stepsRow: { flexDirection: 'row', gap: 18, alignItems: 'stretch' },
  stepsRowMobile: { flexDirection: 'column' },
  stepCard: {
    flex: 1,
    backgroundColor: C.paper,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: C.line,
    padding: 27,
    minHeight: 245,
    boxShadow: '0 12px 30px rgba(16, 48, 35, 0.05)',
  },
  stepTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stepNumber: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: { color: C.lime, fontSize: 13, fontWeight: '800', letterSpacing: 0.4 },
  stepIcon: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: C.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepTitle: { color: C.ink, fontSize: 21, fontWeight: '800', letterSpacing: -0.45, marginTop: 25 },
  stepBody: { color: C.inkSoft, fontSize: 14, lineHeight: 22.5, marginTop: 10 },
  stepsNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 22,
    paddingHorizontal: 12,
  },
  stepsNoteText: { color: C.muted, fontSize: 12.5, lineHeight: 19, fontWeight: '600', textAlign: 'center' },

  previewGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 18, alignItems: 'stretch' },
  previewCard: {
    flexGrow: 1,
    minWidth: 0,
    backgroundColor: C.paper,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: C.line,
    padding: 15,
    boxShadow: '0 14px 34px rgba(16, 48, 35, 0.06)',
  },
  previewFrame: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: C.mintSoft,
    borderWidth: 1,
    borderColor: C.lineSoft,
  },
  previewImage: { width: '100%', height: '100%', borderRadius: 12 },
  previewCopy: { paddingHorizontal: 7, paddingTop: 19, paddingBottom: 9 },
  previewTag: { color: C.emerald, fontSize: 10, fontWeight: '800', letterSpacing: 1.3 },
  previewTitle: { color: C.ink, fontSize: 20, fontWeight: '800', letterSpacing: -0.4, marginTop: 8 },
  previewBody: { color: C.inkSoft, fontSize: 14, lineHeight: 22, marginTop: 8 },

  safetyCard: {
    borderRadius: 32,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: C.forestMid,
    alignItems: 'center',
    boxShadow: '0 26px 60px rgba(7, 37, 27, 0.18)',
  },
  safetyGlow: {
    position: 'absolute',
    width: 480,
    height: 480,
    borderRadius: 240,
    right: -160,
    top: -200,
  },
  safetyCopy: { flex: 1, zIndex: 2 },
  safetyIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: C.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  safetyTitle: {
    color: C.white,
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '800',
    letterSpacing: -1.05,
    marginTop: 21,
    maxWidth: 560,
  },
  safetyBody: { color: C.whiteSoft, fontSize: 15.5, lineHeight: 25, marginTop: 15, maxWidth: 610 },
  safetyPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 23,
    backgroundColor: 'rgba(215,244,126,0.13)',
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  safetyPillDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: C.lime },
  safetyPillText: { color: C.lime, fontSize: 11.5, fontWeight: '800' },
  safetyPrinciples: { width: 370, maxWidth: '100%', gap: 13, zIndex: 2 },
  principle: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 13,
    backgroundColor: 'rgba(255,255,255,0.065)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.09)',
    borderRadius: 19,
    padding: 16,
  },
  principleIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(215,244,126,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  principleCopy: { flex: 1 },
  principleTitle: { color: C.white, fontSize: 14.5, fontWeight: '800' },
  principleBody: { color: C.whiteSoft, fontSize: 12.5, lineHeight: 18.5, marginTop: 4 },

  contactSection: { paddingTop: 88, paddingBottom: 94 },
  contactCard: {
    backgroundColor: C.paper,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: C.line,
    paddingVertical: 58,
    paddingHorizontal: 24,
    alignItems: 'center',
    boxShadow: '0 20px 50px rgba(16, 48, 35, 0.07)',
    overflow: 'hidden',
  },
  contactBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.mintSoft,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  contactDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: C.emeraldBright },
  contactBadgeText: { color: C.emerald, fontSize: 10, fontWeight: '800', letterSpacing: 1.15 },
  contactTitle: {
    color: C.ink,
    fontSize: 44,
    lineHeight: 50,
    fontWeight: '800',
    letterSpacing: -1.4,
    marginTop: 20,
    textAlign: 'center',
  },
  contactBody: {
    color: C.inkSoft,
    fontSize: 16,
    lineHeight: 26,
    marginTop: 12,
    maxWidth: 520,
    textAlign: 'center',
  },
  contactActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginTop: 28,
  },
});
