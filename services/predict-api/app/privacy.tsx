import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SectionEyebrow, SiteFooter, SiteHeader, siteColors as C, useSiteWidth } from '../components/SiteChrome';

const gradient = (value: string) => ({ backgroundImage: value } as object);

const sections = [
  {
    title: '1. What the app does',
    body:
      'Crops Care helps you screen a crop photo for a possible plant health condition and browse crop guides. It is an informational field aid, not a confirmed diagnosis.',
  },
  {
    title: '2. Photos and AI processing',
    body:
      'When you choose Scan a crop, the photo you select is sent to the Crops Care screening service and then to Google Gemini so the model can compare visible signs with the crop condition catalog. The image is processed to return a likely match, confidence estimate, visible evidence, and possible lookalikes. The Crops Care service does not save your photo. Google processes the request under its applicable API terms and privacy policy.',
  },
  {
    title: '3. Information kept on your device',
    body:
      'Recent scan results, including a photo thumbnail and the returned screening information, are stored locally on your device so you can review scan history. You can clear this history in the app or remove it by uninstalling the app. Crops Care does not require an account.',
  },
  {
    title: '4. Information we do not collect',
    body:
      'The app does not collect your name, email address, precise location, contacts, advertising identifiers, or payment information. It does not include advertising, analytics, or cross-app tracking. Our hosting provider may process basic request metadata, such as IP address, time, and request size, to deliver and secure the service.',
  },
  {
    title: '5. Sharing',
    body:
      'We share a submitted photo with Google only to provide the screening result you request. We do not sell personal information. Service providers that host or process the request act on our behalf and are expected to protect it.',
  },
  {
    title: '6. Retention and security',
    body:
      'The screening service does not write photos or scan results to a database. Scan history remains on your device until you clear it. Data sent over the internet is protected with HTTPS. No method of transmission or storage is completely secure.',
  },
  {
    title: '7. Children',
    body:
      'Crops Care is intended for a general agricultural audience and is not directed to children under 13. We do not knowingly collect personal information from children.',
  },
  {
    title: '8. Your choices and contact',
    body:
      'You choose whether to submit a photo. You can clear scan history in the app. For privacy questions or requests, contact rehancheemaa@gmail.com.',
  },
  {
    title: '9. Changes to this policy',
    body:
      'We may update this policy when app features or data practices change. The revised date will appear at the top of this page.',
  },
];

export default function PrivacyPolicy() {
  const width = useSiteWidth();
  const mobile = width < 720;
  const pad = width < 540 ? 20 : width < 820 ? 28 : 32;

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false}>
      <View style={[styles.hero, gradient('linear-gradient(145deg, #041712 0%, #082B21 48%, #105039 100%)')]}>
        <View style={[styles.heroGlow, gradient('radial-gradient(circle at center, rgba(215,244,126,0.2) 0%, rgba(215,244,126,0) 70%)')]} />
        <SiteHeader mode="dark" active="privacy" />
        <View style={[styles.heroInner, { paddingHorizontal: pad }]}>
          <SectionEyebrow mode="dark" icon="shield-checkmark-outline" label="Legal · Privacy" />
          <Text style={[styles.heroTitle, mobile && styles.heroTitleMobile]}>Privacy policy</Text>
          <Text style={styles.heroIntro}>
            This policy explains how Crops Care handles information when you use the mobile app and its crop
            screening service.
          </Text>
          <View style={styles.updatedPill}>
            <Ionicons name="calendar-outline" size={14} color={C.lime} />
            <Text style={styles.updatedText}>Effective December 27, 2026</Text>
          </View>
        </View>
      </View>

      <View style={[styles.contentWrap, { paddingHorizontal: pad }]}>
        <View style={styles.card}>
          {sections.map((section, index) => (
            <View key={section.title} style={[styles.section, index > 0 && styles.sectionBorder]}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.body}>{section.body}</Text>
            </View>
          ))}

          <View style={styles.footerLinks}>
            <Link href="/" asChild>
              <Pressable style={StyleSheet.flatten(styles.backLink)}>
                <Ionicons name="arrow-back" size={15} color={C.emerald} />
                <Text style={styles.backLinkText}>Back to Crops Care</Text>
              </Pressable>
            </Link>
            <Link href="/support" asChild>
              <Pressable style={StyleSheet.flatten(styles.backLink)}>
                <Ionicons name="help-circle-outline" size={16} color={C.emerald} />
                <Text style={styles.backLinkText}>Visit support</Text>
              </Pressable>
            </Link>
          </View>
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
  heroIntro: { color: C.whiteSoft, fontSize: 16.5, lineHeight: 27, marginTop: 15, maxWidth: 630 },
  updatedPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 22,
    borderRadius: 999,
    backgroundColor: 'rgba(215,244,126,0.12)',
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  updatedText: { color: C.lime, fontSize: 12, fontWeight: '800' },
  contentWrap: {
    width: '100%',
    maxWidth: 980,
    alignSelf: 'center',
    marginTop: -56,
    zIndex: 4,
  },
  card: {
    backgroundColor: C.paper,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: C.line,
    paddingHorizontal: 28,
    paddingVertical: 16,
    boxShadow: '0 20px 50px rgba(14, 45, 33, 0.1)',
  },
  section: { paddingVertical: 25 },
  sectionBorder: { borderTopWidth: 1, borderTopColor: C.lineSoft },
  sectionTitle: { color: C.ink, fontSize: 19, fontWeight: '800', letterSpacing: -0.35 },
  body: { color: C.inkSoft, fontSize: 15.5, lineHeight: 26, marginTop: 9 },
  footerLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: C.lineSoft,
    paddingTop: 24,
    paddingBottom: 24,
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
