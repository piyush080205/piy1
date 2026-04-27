import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../../constants/theme';
import Pill from '../../components/Pill';
import * as Icon from '../../components/Icon';
import { useApp } from '../../context/AppContext';

export default function SOSConfirmed() {
  const { sosCase, dismissConfirmed } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const caseId = sosCase?.id ?? 'SOS-7B3F92';

  const handleSafe = () => {
    dismissConfirmed();
    router.replace('/(tabs)/');
  };

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      {/* Henna radial gradient */}
      <Svg width="100%" height={300} style={StyleSheet.absoluteFillObject}>
        <Defs>
          <RadialGradient id="sirenGrad" cx="50%" cy="0%" r="70%">
            <Stop offset="0%" stopColor={N.henna} stopOpacity={0.4} />
            <Stop offset="65%" stopColor={N.henna} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height={300} fill="url(#sirenGrad)" />
      </Svg>

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <Pill tone="siren">SOS · DISPATCHED</Pill>
        <Text style={s.h1}>Help is on the way.</Text>
        <Text style={s.body}>
          Your guardians have been notified. Stay calm, stay where you are if safe.
        </Text>

        {/* Dispatch log */}
        <View style={s.logCard}>
          <View style={s.logHeader}>
            <Text style={s.logLabelText}>CASE ID</Text>
            <Text style={s.logCaseId}>{caseId}</Text>
          </View>
          <View style={s.logDivider} />

          {[
            { t: 'SMS sent to Ramesh (Dad)',   s: '21:14:08 · Delivered', ok: true },
            { t: 'SMS sent to Anjali (Sister)',s: '21:14:08 · Delivered', ok: true },
            { t: 'SMS sent to Meera (Friend)', s: '21:14:09 · Delivered', ok: true },
            { t: 'Live link active',           s: `guardian.nirbhay.in/${caseId}`, ok: true },
          ].map((row, i) => (
            <View key={i} style={s.logRow}>
              <View style={s.logCheck}>
                <Icon.Check size={12} color={N.tealSoft} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.logRowTitle}>{row.t}</Text>
                <Text style={s.logRowMeta}>{row.s}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Action buttons */}
      <View style={[s.footer, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity style={s.safeBtn} onPress={handleSafe} activeOpacity={0.85}>
          <Text style={s.safeBtnText}>I'm safe now</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={s.policeBtn}
          onPress={() => Linking.openURL('tel:112')}
          activeOpacity={0.7}
        >
          <Icon.Phone size={14} color={N.marigoldHi} />
          <Text style={s.policeBtnText}>Call 112 (Police)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: N.ink },
  scroll: { paddingHorizontal: 22, paddingTop: 64 },
  h1: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 30,
    letterSpacing: -0.5,
    lineHeight: 36,
    color: N.ivory,
    marginTop: 14,
    marginBottom: 8,
  },
  body: {
    fontFamily: FONTS.ui,
    fontSize: 14,
    lineHeight: 21,
    color: N.ivoryDim,
    marginBottom: 28,
  },
  logCard: {
    padding: 18,
    borderRadius: 14,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: `${N.henna}55`,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logLabelText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
  },
  logCaseId: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: N.marigold,
  },
  logDivider: {
    height: 1,
    backgroundColor: N.inkLine,
    marginVertical: 12,
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  logCheck: {
    width: 22,
    height: 22,
    borderRadius: 22,
    backgroundColor: `${N.teal}33`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logRowTitle: {
    fontFamily: FONTS.uiMedium,
    fontSize: 13,
    color: N.ivory,
  },
  logRowMeta: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: N.ivoryFaint,
    marginTop: 1,
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    backgroundColor: N.ink,
    borderTopWidth: 1,
    borderTopColor: N.inkLine,
  },
  safeBtn: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: N.ivory,
    alignItems: 'center',
    marginBottom: 10,
  },
  safeBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 15,
    color: N.ink,
  },
  policeBtn: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: `${N.henna}55`,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  policeBtnText: {
    fontFamily: FONTS.ui,
    fontSize: 14,
    color: N.marigoldHi,
  },
});
