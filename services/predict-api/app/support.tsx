import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  openSupportEmail,
  SectionEyebrow,
  SiteFooter,
  SiteHeader,
  siteColors as C,
  SUPPORT_EMAIL,
  useSiteWidth,
} from '../components/SiteChrome';

const gradient = (value: string) => ({ backgroundImage: value } as object);

const faqs = [
  {
    q: 'How does crop screening work?',
    a: 'Choose or take a clear photo of the affected plant part. The Crops Care screening service sends the photo to Google Gemini with a fixed catalog of 12 crops and 53 crop-health guides. The app then shows a likely match, an evidence-based confidence estimate, visible signs, and possible lookalikes.',
    icon: 'scan-outline' as const,
  },
  {
    q: 'Can the result confirm a disease?',
    a: 'No. Crops Care is a screening aid, not a laboratory diagnosis. Nutrient deficiency, herbicide injury, insects, weather damage, and seed-borne problems can mimic disease. Confirm important decisions with a local plant diagnostic lab or agricultural extension officer.',
    icon: 'shield-checkmark-outline' as const,
  },
  {
    q: 'Does Crops Care store my photos?',
    a: 'The screening service does not write photos or results to a database. Your recent scans, including a small thumbnail, are saved only on your device so you can review them in Scan history. You can clear your history in the app or remove it by uninstalling the app.',
    icon: 'lock-closed-outline' as const,
  },
  {
    q: 'Why is a result uncertain or marked Unknown?',
    a: 'Blur, shadows, distance, or a plant part that is outside the catalog can limit the evidence available in a single photo. Try again with soft daylight, a sharp close-up of the affected area, and both healthy and affected tissue in frame.',
    icon: 'help-circle-outline' as const,
  },
  {
    q: 'Do I need an account?',
    a: 'No. Crops Care has no sign-in, no advertising, and no usage analytics. You choose whether to submit a photo for screening.',
    icon: 'person-circle-outline' as const,
  },
  {
    q: 'How do I clear my scan history?',
    a: 'Open Scan history from the home screen and use the clear option there. Uninstalling the app also removes locally stored scans.',
    icon: 'time-outline' as const,
  },
];

export default function SupportPage() {
  const width = useSiteWidth();
  const mobile = width < 720;
  const pad = width < 540 ? 20 : width < 820 ? 28 : 32;

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false}>
      <View style={[styles.hero, gradient('linear-gradient(145deg, #041712 0%, #082B21 48%, #105039 100%)')]}>
        <View style={[styles.heroGlow, gradient('radial-gradient(circle at center, rgba(215,244,126,0.2) 0%, rgba(215,244,126,0) 70%)')]} />
        <SiteHeader mode="dark" active="support" />
        <View style={[styles.heroInner, { paddingHorizontal: pad }]}>
          <SectionEyebrow mode="dark" icon="chatbubbles-outline" label="We're here to help" />
          <Text style={[styles.heroTitle, mobile && styles.heroTitleMobile]}>Support</Text>
          <Text style={styles.heroIntro}>
            Questions, bug reports, or feedback about Crops Care are welcome. Email us and include your device
            model and a short description of what happened.
          </Text>
          <Pressable
            accessibilityRole="link"
            onPress={() => openSupportEmail('Crops Care support')}
            style={[styles.contactButton, Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null]}
          >
            <Ionicons name="mail-outline" size={17} color={C.forest} />
            <Text style={styles.contactButtonText}>Email {SUPPORT_EMAIL}</Text>
          </Pressable>
        </View>
      </View>

      <View style={[styles.contentWrap, { paddingHorizontal: pad }]}>
        <View style={styles.contentHead}>
          <Text style={styles.contentKicker}>FREQUENTLY ASKED QUESTIONS</Text>
          <Text style={styles.contentTitle}>Answers from the field.</Text>
        </View>

        <View style={styles.faqGrid}>
          {faqs.map((item) => (
            <View key={item.q} style={[styles.faqCard, width >= 880 ? styles.faqCardHalf : null]}>
              <View style={styles.faqIcon}>
                <Ionicons name={item.icon} size={21} color={C.emerald} />
              </View>
              <View style={styles.faqCopy}>
                <Text style={styles.faqQuestion}>{item.q}</Text>
                <Text style={styles.faqAnswer}>{item.a}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.helpCard}>
          <View style={styles.helpCopy}>
            <Text style={styles.helpTitle}>Still need a hand?</Text>
            <Text style={styles.helpBody}>
              Send us a message with your device model and a short description of what happened.
            </Text>
          </View>
          <Pressable
            accessibilityRole="link"
            onPress={() => openSupportEmail('Crops Care support')}
            style={[styles.helpButton, Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null]}
          >
            <Text style={styles.helpButtonText}>Contact support</Text>
            <Ionicons name="arrow-forward" size={16} color={C.white} />
          </Pressable>
        </View>

        <View style={styles.footerLinks}>
          <Link href="/" asChild>
            <Pressable style={StyleSheet.flatten(styles.backLink)}>
              <Ionicons name="arrow-back" size={15} color={C.emerald} />
              <Text style={styles.backLinkText}>Back to Crops Care</Text>
            </Pressable>
          </Link>
          <Link href="/privacy" asChild>
            <Pressable style={StyleSheet.flatten(styles.backLink)}>
              <Ionicons name="shield-checkmark-outline" size={16} color={C.emerald} />
              <Text style={styles.backLinkText}>Privacy policy</Text>
            </Pressable>
          </Link>
        </View>
      </View>

      <SiteFooter />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.cream },
  pageContent: { flexGrow: 1, backgroundColor: C.cream },
  hero: {
    width: '100%',
    backgroundColor: C.forest,
    overflow: 'hidden',
    position: 'relative',
  },
  heroGlow: { position: 'absolute', width: 560, height: 560, borderRadius: 280, right: -180, top: -160 },
  heroInner: {
    width: '100%',
    maxWidth: 980,
    alignSelf: 'center',
    paddingTop: 58,
    paddingBottom: 112,
    zIndex: 2,
  },
  heroTitle: {
    color: C.white,
    fontSize: 52,
    lineHeight: 58,
    fontWeight: '800',
    letterSpacing: -1.55,
    marginTop: 17,
  },
  heroTitleMobile: { fontSize: 38, lineHeight: 44, letterSpacing: -1 },
  heroIntro: { color: C.whiteSoft, fontSize: 16.5, lineHeight: 27, marginTop: 15, maxWidth: 640 },
  contactButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 24,
    backgroundColor: C.lime,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 13,
  },
  contactButtonText: { color: C.forest, fontSize: 14.5, fontWeight: '800' },

  contentWrap: {
    width: '100%',
    maxWidth: 980,
    alignSelf: 'center',
    marginTop: -56,
    zIndex: 4,
    paddingBottom: 92,
  },
  contentHead: {
    backgroundColor: C.paper,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: C.line,
    paddingHorizontal: 28,
    paddingTop: 30,
    paddingBottom: 6,
  },
  contentKicker: { color: C.emerald, fontSize: 10.5, fontWeight: '800', letterSpacing: 1.35 },
  contentTitle: { color: C.ink, fontSize: 27, fontWeight: '800', letterSpacing: -0.7, marginTop: 8 },
  faqGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    backgroundColor: C.paper,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: C.line,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
    boxShadow: '0 20px 50px rgba(14, 45, 33, 0.08)',
  },
  faqCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 15,
    backgroundColor: C.cream,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.lineSoft,
    padding: 20,
  },
  faqCardHalf: { width: '49%', flexGrow: 1 },
  faqIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.mintSoft,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  faqCopy: { flex: 1 },
  faqQuestion: { color: C.ink, fontSize: 16.5, lineHeight: 22, fontWeight: '800', letterSpacing: -0.2 },
  faqAnswer: { color: C.inkSoft, fontSize: 14, lineHeight: 22.5, marginTop: 8 },

  helpCard: {
    marginTop: 18,
    backgroundColor: C.paper,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: C.line,
    padding: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 18,
    boxShadow: '0 12px 30px rgba(16, 48, 35, 0.05)',
  },
  helpCopy: { flex: 1, minWidth: 220 },
  helpTitle: { color: C.ink, fontSize: 20, fontWeight: '800', letterSpacing: -0.4 },
  helpBody: { color: C.inkSoft, fontSize: 14, lineHeight: 22, marginTop: 6 },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.emerald,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 13,
  },
  helpButtonText: { color: C.white, fontSize: 14, fontWeight: '800' },

  footerLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 26,
  },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: C.mintSoft,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    ...(Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null),
  },
  backLinkText: { color: C.emerald, fontSize: 13, fontWeight: '800' },
});
