import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

export const SUPPORT_EMAIL = 'rehancheemaa@gmail.com';

/**
 * Returns the real viewport width after hydration. During SSR and the first
 * client render it returns a stable desktop width so markup hydrates cleanly.
 */
export function useSiteWidth(): number {
  const { width } = useWindowDimensions();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated ? width : 1180;
}

export const siteColors = {
  forest: '#061F18',
  forestDeep: '#041712',
  forestMid: '#0B3A2B',
  forestSoft: '#11523D',
  emerald: '#126849',
  emeraldBright: '#1B8F64',
  lime: '#D7F47E',
  limeBright: '#E6FFA0',
  limeSoft: '#EEF9D0',
  mint: '#DDEFE4',
  mintSoft: '#EDF6EF',
  cream: '#F4F7F0',
  paper: '#FFFFFF',
  ink: '#0E251C',
  inkSoft: '#40594D',
  muted: '#708378',
  line: '#DCE7DE',
  lineSoft: '#E9F0E8',
  amber: '#E1A03B',
  amberSoft: '#FFF1D7',
  sky: '#DCEEF5',
  lavender: '#EBE9FB',
  white: '#FFFFFF',
  whiteSoft: 'rgba(255,255,255,0.74)',
  whiteMuted: 'rgba(255,255,255,0.52)',
  whiteLine: 'rgba(255,255,255,0.12)',
};

export function scrollToId(id: string): void {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return;
  }
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function openSupportEmail(subject = 'Crops Care support'): void {
  const url = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;
  void Linking.openURL(url);
}

function hoverHandlers(setHovered: (value: boolean) => void) {
  return {
    onHoverIn: () => setHovered(true),
    onHoverOut: () => setHovered(false),
  };
}

type BrandProps = {
  mode?: 'dark' | 'light';
  size?: number;
  compact?: boolean;
};

export function Brand({ mode = 'dark', size = 42, compact = false }: BrandProps) {
  const dark = mode === 'dark';
  return (
    <Link href="/" asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel="Crops Care home"
        style={StyleSheet.flatten([styles.brand, Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null])}
      >
        <Image source={require('../assets/icon.png')} style={[styles.brandIcon, { width: size, height: size, borderRadius: size * 0.27 }]} />
        <View>
          <Text style={[styles.brandName, { color: dark ? siteColors.white : siteColors.ink }, compact && styles.brandNameCompact]}>
            Crops Care
          </Text>
          {!compact ? (
            <Text style={[styles.brandTag, { color: dark ? siteColors.whiteMuted : siteColors.muted }]}>
              FIELD COMPANION
            </Text>
          ) : null}
        </View>
      </Pressable>
    </Link>
  );
}

type NavLinkProps = {
  label: string;
  href?: string;
  onPress?: () => void;
  color: string;
  hoverColor: string;
};

function NavLink({ label, href, onPress, color, hoverColor }: NavLinkProps) {
  const [hovered, setHovered] = useState(false);
  const text = (
    <Text style={[styles.navText, { color: hovered ? hoverColor : color }]}>{label}</Text>
  );

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={StyleSheet.flatten([styles.navHit, Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null])}
        {...hoverHandlers(setHovered)}
      >
        {text}
      </Pressable>
    );
  }

  return (
    <Link href={(href ?? '/') as never} asChild>
      <Pressable
        accessibilityRole="link"
        style={StyleSheet.flatten([styles.navHit, Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null])}
        {...hoverHandlers(setHovered)}
      >
        {text}
      </Pressable>
    </Link>
  );
}

type SiteHeaderProps = {
  mode?: 'dark' | 'light';
  active?: 'home' | 'privacy' | 'support';
  onSectionPress?: (id: string) => void;
};

export function SiteHeader({ mode = 'dark', active = 'home', onSectionPress }: SiteHeaderProps) {
  const width = useSiteWidth();
  const mobile = width < 820;
  const dark = mode === 'dark';
  const textColor = dark ? siteColors.whiteSoft : siteColors.inkSoft;
  const hoverColor = dark ? siteColors.lime : siteColors.emerald;
  const borderColor = dark ? siteColors.whiteLine : siteColors.lineSoft;

  return (
    <View style={[styles.header, { borderBottomColor: borderColor }]}>
      <View style={[styles.headerInner, { paddingHorizontal: width < 540 ? 18 : 32 }]}>
        <Brand mode={mode} size={width < 540 ? 36 : 42} compact={width < 380} />

        {!mobile ? (
          <View style={styles.nav}>
            {active === 'home' && onSectionPress ? (
              <>
                <NavLink
                  label="Features"
                  color={textColor}
                  hoverColor={hoverColor}
                  onPress={() => onSectionPress('features')}
                />
                <NavLink
                  label="How it works"
                  color={textColor}
                  hoverColor={hoverColor}
                  onPress={() => onSectionPress('how-it-works')}
                />
                <NavLink
                  label="Safety"
                  color={textColor}
                  hoverColor={hoverColor}
                  onPress={() => onSectionPress('safety')}
                />
              </>
            ) : (
              <>
                <NavLink label="Home" href="/" color={textColor} hoverColor={hoverColor} />
              </>
            )}
            <NavLink label="Privacy" href="/privacy" color={textColor} hoverColor={hoverColor} />
            <NavLink label="Support" href="/support" color={textColor} hoverColor={hoverColor} />
          </View>
        ) : null}

        <HeaderAction dark={dark} active={active} compact={width < 540} />
      </View>
    </View>
  );
}

function HeaderAction({ dark, active, compact }: { dark: boolean; active: SiteHeaderProps['active']; compact: boolean }) {
  const [hovered, setHovered] = useState(false);

  if (active === 'support') {
    return (
      <Pressable
        accessibilityRole="link"
        onPress={() => openSupportEmail('Crops Care support')}
        style={StyleSheet.flatten([
          styles.headerButton,
          { backgroundColor: dark ? siteColors.lime : siteColors.emerald },
          compact && styles.headerButtonCompact,
          hovered && { opacity: 0.9 },
          Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null,
        ])}
        {...hoverHandlers(setHovered)}
      >
        <Text style={[styles.headerButtonText, { color: dark ? siteColors.forest : siteColors.white }]}>
          Email us
        </Text>
      </Pressable>
    );
  }

  return (
    <Link href="/support" asChild>
      <Pressable
        accessibilityRole="link"
        style={StyleSheet.flatten([
          styles.headerButton,
          { backgroundColor: dark ? siteColors.lime : siteColors.emerald },
          compact && styles.headerButtonCompact,
          hovered && { opacity: 0.9 },
          Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null,
        ])}
        {...hoverHandlers(setHovered)}
      >
        <Text style={[styles.headerButtonText, { color: dark ? siteColors.forest : siteColors.white }]}>
          Support
        </Text>
      </Pressable>
    </Link>
  );
}

type SiteFooterProps = {
  onSectionPress?: (id: string) => void;
};

export function SiteFooter({ onSectionPress }: SiteFooterProps) {
  const width = useSiteWidth();
  const mobile = width < 720;
  const [emailHover, setEmailHover] = useState(false);

  return (
    <View style={styles.footer}>
      <View style={[styles.footerInner, { paddingHorizontal: width < 540 ? 20 : 32 }]}>
        <View style={[styles.footerTop, mobile && styles.footerTopMobile]}>
          <View style={styles.footerBrandColumn}>
            <Brand mode="dark" size={42} />
            <Text style={styles.footerTagline}>
              A pocket field companion for spotting crop problems early and making more informed decisions.
            </Text>
          </View>

          <View style={[styles.footerLinksRow, mobile && styles.footerLinksRowMobile]}>
            <View style={[styles.footerLinkColumn, mobile && styles.footerLinkColumnMobile]}>
              <Text style={styles.footerColumnTitle}>EXPLORE</Text>
              {onSectionPress ? (
                <>
                  <FooterLink label="Features" onPress={() => onSectionPress('features')} />
                  <FooterLink label="How it works" onPress={() => onSectionPress('how-it-works')} />
                  <FooterLink label="Safety" onPress={() => onSectionPress('safety')} />
                </>
              ) : (
                <FooterLink label="Home" href="/" />
              )}
            </View>
            <View style={[styles.footerLinkColumn, mobile && styles.footerLinkColumnMobile]}>
              <Text style={styles.footerColumnTitle}>CONNECT</Text>
              <FooterLink label="Privacy policy" href="/privacy" />
              <FooterLink label="Support" href="/support" />
              <Pressable
                accessibilityRole="link"
                onPress={() => openSupportEmail('Crops Care inquiry')}
                style={Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null}
                {...hoverHandlers(setEmailHover)}
              >
                <Text style={[styles.footerLinkText, { color: emailHover ? siteColors.lime : siteColors.whiteSoft }]}>
                  {SUPPORT_EMAIL}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.footerDivider} />

        <View style={[styles.footerBottom, mobile && styles.footerBottomMobile]}>
          <Text style={styles.footerSmall}>© 2026 Crops Care. All rights reserved.</Text>
          <Text style={styles.footerSmall}>Screening aid only — not a laboratory diagnosis.</Text>
        </View>
      </View>
    </View>
  );
}

function FooterLink({ label, href, onPress }: { label: string; href?: string; onPress?: () => void }) {
  const [hovered, setHovered] = useState(false);
  const text = (
    <Text style={[styles.footerLinkText, { color: hovered ? siteColors.lime : siteColors.whiteSoft }]}>{label}</Text>
  );
  const hitStyle = StyleSheet.flatten([styles.footerLinkHit, Platform.OS === 'web' ? ({ cursor: 'pointer' } as object) : null]);

  if (onPress) {
    return (
      <Pressable accessibilityRole="button" onPress={onPress} style={hitStyle} {...hoverHandlers(setHovered)}>
        {text}
      </Pressable>
    );
  }

  return (
    <Link href={(href ?? '/') as never} asChild>
      <Pressable accessibilityRole="link" style={hitStyle} {...hoverHandlers(setHovered)}>
        {text}
      </Pressable>
    </Link>
  );
}

type ActionButtonProps = {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: 'lime' | 'outlineLight' | 'forest' | 'outlineDark';
  onPress: () => void;
  compact?: boolean;
};

export function ActionButton({ label, icon, variant = 'lime', onPress, compact = false }: ActionButtonProps) {
  const [hovered, setHovered] = useState(false);
  const palette = {
    lime: {
      backgroundColor: hovered ? siteColors.limeBright : siteColors.lime,
      color: siteColors.forest,
      borderColor: 'transparent',
    },
    outlineLight: {
      backgroundColor: hovered ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.05)',
      color: siteColors.white,
      borderColor: 'rgba(255,255,255,0.25)',
    },
    forest: {
      backgroundColor: hovered ? siteColors.forestSoft : siteColors.emerald,
      color: siteColors.white,
      borderColor: 'transparent',
    },
    outlineDark: {
      backgroundColor: hovered ? siteColors.mint : siteColors.paper,
      color: siteColors.emerald,
      borderColor: siteColors.line,
    },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.actionButton,
        compact && styles.actionButtonCompact,
        {
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
        },
        Platform.OS === 'web'
          ? ({ cursor: 'pointer', transitionProperty: 'background-color, opacity, transform', transitionDuration: '160ms' } as object)
          : null,
      ]}
      {...hoverHandlers(setHovered)}
    >
      <Text style={[styles.actionButtonText, { color: palette.color }]}>{label}</Text>
      {icon ? <Ionicons name={icon} size={17} color={palette.color} /> : null}
    </Pressable>
  );
}

type SectionEyebrowProps = {
  label: string;
  mode?: 'light' | 'dark';
  icon?: keyof typeof Ionicons.glyphMap;
};

export function SectionEyebrow({ label, mode = 'light', icon }: SectionEyebrowProps) {
  const dark = mode === 'dark';
  const bg = dark ? 'rgba(215,244,126,0.12)' : siteColors.mintSoft;
  const color = dark ? siteColors.lime : siteColors.emerald;
  return (
    <View style={[styles.eyebrow, { backgroundColor: bg }]}>
      {icon ? <Ionicons name={icon} size={14} color={color} /> : <View style={[styles.eyebrowDot, { backgroundColor: color }]} />}
      <Text style={[styles.eyebrowText, { color }]}>{label.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  brandIcon: { backgroundColor: siteColors.forest },
  brandName: { fontSize: 21, fontWeight: '800', letterSpacing: -0.45, lineHeight: 24 },
  brandNameCompact: { fontSize: 19 },
  brandTag: { fontSize: 9, fontWeight: '800', letterSpacing: 1.7, marginTop: 3 },

  header: { width: '100%', borderBottomWidth: 1, zIndex: 20 },
  headerInner: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
  nav: { flexDirection: 'row', alignItems: 'center', gap: 28 },
  navHit: { paddingVertical: 6 },
  navText: { fontSize: 14, fontWeight: '600', letterSpacing: -0.05 },
  headerButton: {
    borderRadius: 999,
    paddingHorizontal: 19,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButtonCompact: { paddingHorizontal: 15, paddingVertical: 9 },
  headerButtonText: { fontSize: 13, fontWeight: '800', letterSpacing: -0.1 },

  footer: { backgroundColor: siteColors.forestDeep, width: '100%' },
  footerInner: { width: '100%', maxWidth: 1180, alignSelf: 'center', paddingTop: 52, paddingBottom: 30 },
  footerTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 48, flexWrap: 'wrap' },
  footerTopMobile: { flexDirection: 'column', gap: 34 },
  footerBrandColumn: { maxWidth: 350, gap: 16 },
  footerTagline: { color: siteColors.whiteSoft, fontSize: 14, lineHeight: 22 },
  footerLinksRow: { flexDirection: 'row', gap: 72 },
  footerLinksRowMobile: { width: '100%', gap: 24, justifyContent: 'space-between' },
  footerLinkColumn: { gap: 12, minWidth: 130 },
  footerLinkColumnMobile: { minWidth: 0, flexShrink: 1 },
  footerColumnTitle: { color: siteColors.lime, fontSize: 10, fontWeight: '800', letterSpacing: 1.5, marginBottom: 2 },
  footerLinkHit: { paddingVertical: 1, alignSelf: 'flex-start' },
  footerLinkText: { fontSize: 14, fontWeight: '600', lineHeight: 21 },
  footerDivider: { height: 1, backgroundColor: siteColors.whiteLine, marginTop: 42 },
  footerBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginTop: 22, flexWrap: 'wrap' },
  footerBottomMobile: { flexDirection: 'column', alignItems: 'flex-start', gap: 8 },
  footerSmall: { color: siteColors.whiteMuted, fontSize: 12, lineHeight: 18 },

  actionButton: {
    minHeight: 52,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 24,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    alignSelf: 'flex-start',
  },
  actionButtonCompact: { minHeight: 47, paddingHorizontal: 19, paddingVertical: 12 },
  actionButtonText: { fontSize: 15, fontWeight: '800', letterSpacing: -0.15 },

  eyebrow: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  eyebrowDot: { width: 7, height: 7, borderRadius: 4 },
  eyebrowText: { fontSize: 10.5, fontWeight: '800', letterSpacing: 1.25 },
});
