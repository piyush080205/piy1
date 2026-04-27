import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Defs, RadialGradient, Stop, Rect, Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../constants/theme';
import NirbhayMark from '../components/NirbhayMark';
import KolamDivider from '../components/KolamDivider';
import Pill from '../components/Pill';
import * as Icon from '../components/Icon';
import { useApp } from '../context/AppContext';
import type { Language } from '../types';

const TX = {
  en: {
    welcome: 'Welcome',
    sub: 'Your fearless travel companion.',
    cta: 'Get started',
    consent: 'BY CONTINUING, YOU AGREE TO LOCATION ACCESS DURING TRIPS ONLY.',
  },
  hi: {
    welcome: 'स्वागत है',
    sub: 'आपका साथी, हर सफ़र में।',
    cta: 'शुरू करें',
    consent: 'जारी रखने पर, आप यात्राओं के दौरान स्थान साझा करने की सहमति देते हैं।',
  },
  mr: {
    welcome: 'स्वागत',
    sub: 'तुमचा प्रवास साथी.',
    cta: 'सुरू करा',
    consent: 'पुढे जाण्यास, तुम्ही प्रवासादरम्यान स्थान प्रवेशास सहमत आहात.',
  },
  ta: {
    welcome: 'வரவேற்கிறோம்',
    sub: 'உங்கள் பயண நண்பர்.',
    cta: 'தொடங்கு',
    consent: 'தொடர்வதன் மூலம், பயணங்களின் போது இருப்பிட அணுகலுக்கு சம்மதிக்கிறீர்கள்.',
  },
};

export default function Onboarding() {
  const { lang, setLang, completeOnboarding } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tx = TX[lang as keyof typeof TX] ?? TX.en;

  const handleStart = () => {
    completeOnboarding();
    router.push('/guardians');
  };

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      {/* Radial gradient hero */}
      <Svg width="100%" height={360} style={StyleSheet.absoluteFillObject}>
        <Defs>
          <RadialGradient id="heroGrad" cx="50%" cy="0%" r="70%">
            <Stop offset="0%" stopColor={N.marigold} stopOpacity={0.33} />
            <Stop offset="35%" stopColor={N.henna} stopOpacity={0.13} />
            <Stop offset="65%" stopColor={N.ink} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height={360} fill="url(#heroGrad)" />
      </Svg>

      {/* Decorative concentric diamonds */}
      <Svg width={220} height={220} viewBox="0 0 280 280"
        style={{ position: 'absolute', top: 60, alignSelf: 'center', opacity: 0.08 }}>
        <Path d="M140 10 L270 140 L140 270 L10 140 Z" fill="none" stroke={N.ivory} strokeWidth={1} />
        <Path d="M140 50 L230 140 L140 230 L50 140 Z" fill="none" stroke={N.ivory} strokeWidth={1} />
        <Path d="M140 90 L190 140 L140 190 L90 140 Z" fill="none" stroke={N.ivory} strokeWidth={1} />
      </Svg>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Top row: logo + lang toggle */}
        <View style={s.topRow}>
          <NirbhayMark size={26} hindi={false} />
          <View style={s.langToggle}>
            {(['en', 'hi'] as Language[]).map((l) => (
              <TouchableOpacity key={l} onPress={() => setLang(l)} style={[
                s.langBtn,
                lang === l && s.langBtnActive,
              ]}>
                <Text style={[s.langBtnText, lang === l && s.langBtnTextActive]}>
                  {l === 'en' ? 'EN' : 'हिं'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ marginTop: 170 }}>
          <Pill tone="marigold">v1.0 · safety co-processor</Pill>

          <Text style={s.h1}>
            {tx.welcome}{'\n'}
            <Text style={{ fontFamily: FONTS.deva, fontSize: 36, color: N.marigold }}>
              {lang === 'hi' ? '' : 'निर्भय'}
            </Text>
          </Text>

          <Text style={s.subtitle}>{tx.sub}</Text>
        </View>

        <KolamDivider />

        {/* Feature list */}
        <View style={{ gap: 16 }}>
          {[
            { t: 'Autonomous SOS', d: 'Detects panic, route deviation. No tap needed.' },
            { t: 'Trusted guardians', d: 'Notified instantly via SMS — no app required.' },
            { t: 'Offline ready', d: 'Works without internet, via Fast2SMS fallback.' },
          ].map((f) => (
            <View key={f.t} style={s.featureRow}>
              <View style={s.featureDot} />
              <View style={{ flex: 1 }}>
                <Text style={s.featureTitle}>{f.t}</Text>
                <Text style={s.featureDesc}>{f.d}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity style={s.ctaBtn} onPress={handleStart} activeOpacity={0.85}>
          <Text style={s.ctaText}>{tx.cta}</Text>
          <Icon.ArrowRight size={18} color={N.ink} />
        </TouchableOpacity>

        <Text style={[s.consent, { marginBottom: insets.bottom + 24 }]}>
          {tx.consent}
        </Text>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: N.ink,
  },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 20,
    flexGrow: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  langToggle: {
    flexDirection: 'row',
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
    borderRadius: 999,
    padding: 3,
  },
  langBtn: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
  },
  langBtnActive: {
    backgroundColor: N.marigold,
  },
  langBtnText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: N.ivoryDim,
  },
  langBtnTextActive: {
    color: N.ink,
  },
  h1: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 44,
    letterSpacing: -0.8,
    lineHeight: 52,
    color: N.ivory,
    marginTop: 18,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: FONTS.ui,
    fontSize: 15,
    lineHeight: 22,
    color: N.ivoryDim,
    marginBottom: 8,
    maxWidth: 320,
  },
  featureRow: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: 6,
    backgroundColor: N.marigold,
    marginTop: 8,
    flexShrink: 0,
  },
  featureTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 15,
    color: N.ivory,
  },
  featureDesc: {
    fontFamily: FONTS.ui,
    fontSize: 13,
    lineHeight: 19,
    color: N.ivoryDim,
    marginTop: 2,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: N.marigold,
    borderRadius: 14,
    paddingVertical: 18,
    marginTop: 32,
    marginBottom: 12,
  },
  ctaText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 16,
    color: N.ink,
    letterSpacing: -0.2,
  },
  consent: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
    textAlign: 'center',
    lineHeight: 15,
  },
});
