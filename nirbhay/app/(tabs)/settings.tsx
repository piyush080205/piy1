import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Switch,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../../constants/theme';
import * as Icon from '../../components/Icon';
import { useApp } from '../../context/AppContext';
import type { Language, SOSMode } from '../../types';

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिंदी'   },
  { id: 'mr', label: 'मराठी'   },
  { id: 'ta', label: 'தமிழ்'   },
];

const SOS_OPTIONS: { id: SOSMode; label: string; desc: string; I: React.FC<{ size: number; color: string }> }[] = [
  { id: 'covert', label: 'Covert',       desc: 'Phone looks normal. Silent dispatch.', I: Icon.Eye      },
  { id: 'alarm',  label: 'Alarm',        desc: 'Loud siren + flashing screen.',        I: Icon.Bell     },
  { id: 'choose', label: 'Ask each time',desc: 'Confirm SOS mode at trip start.',      I: Icon.Sparkle  },
];

const PRIVACY_ROWS = [
  { t: 'Share anonymized hotspots',  d: 'Helps cities improve safety',        on: true  },
  { t: 'Background motion sensing',  d: 'Required for autonomous SOS',        on: true  },
  { t: 'Off-trip location',          d: 'Disabled — only tracks during trips', on: false },
];

export default function SettingsScreen() {
  const { lang, setLang, sosMode, setSosMode } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: insets.bottom + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={s.micro}>SETTINGS</Text>
        <Text style={s.h1}>Preferences</Text>

        {/* Profile card */}
        <View style={s.profileCard}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>P</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.profileName}>Priya Sharma</Text>
            <Text style={s.profileMeta}>+91 98XXX 4421 · Mumbai</Text>
          </View>
          <Icon.ArrowRight size={16} color={N.ivoryFaint} />
        </View>

        {/* SOS mode */}
        <Text style={[s.sectionLabel, { marginTop: 22 }]}>WHEN SOS FIRES</Text>
        <View style={s.optionGroup}>
          {SOS_OPTIONS.map((opt, i) => {
            const on = opt.id === sosMode;
            return (
              <TouchableOpacity
                key={opt.id}
                style={[
                  s.optionRow,
                  on && { backgroundColor: 'rgba(232,165,58,0.06)' },
                  i < SOS_OPTIONS.length - 1 && { borderBottomWidth: 1, borderBottomColor: N.inkLine },
                ]}
                onPress={() => setSosMode(opt.id)}
                activeOpacity={0.7}
              >
                <opt.I size={18} color={on ? N.marigold : N.ivoryDim} />
                <View style={{ flex: 1 }}>
                  <Text style={[s.optionTitle, on && { color: N.marigold }]}>{opt.label}</Text>
                  <Text style={s.optionDesc}>{opt.desc}</Text>
                </View>
                <View style={[s.radio, on && { backgroundColor: N.marigold, borderColor: N.marigold }]}>
                  {on && <View style={s.radioDot} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Privacy toggles */}
        <Text style={[s.sectionLabel, { marginTop: 22 }]}>PRIVACY</Text>
        <View style={s.optionGroup}>
          {PRIVACY_ROWS.map((row, i) => (
            <View
              key={row.t}
              style={[
                s.toggleRow,
                i < PRIVACY_ROWS.length - 1 && { borderBottomWidth: 1, borderBottomColor: N.inkLine },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={s.optionTitle}>{row.t}</Text>
                <Text style={s.optionDesc}>{row.d}</Text>
              </View>
              <Switch
                value={row.on}
                trackColor={{ false: N.inkMute, true: N.marigold }}
                thumbColor={N.ivory}
                ios_backgroundColor={N.inkMute}
              />
            </View>
          ))}
        </View>

        {/* Language selector */}
        <Text style={[s.sectionLabel, { marginTop: 22 }]}>LANGUAGE · भाषा</Text>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          {LANG_OPTIONS.map((o) => {
            const on = o.id === lang;
            return (
              <TouchableOpacity
                key={o.id}
                style={[s.langChip, on && { backgroundColor: N.ivory }]}
                onPress={() => setLang(o.id)}
                activeOpacity={0.75}
              >
                <Text style={[s.langChipText, on && { color: N.ink }]}>{o.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: N.ink },
  scroll: { paddingHorizontal: 22, paddingTop: 28 },
  micro: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
  },
  h1: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 30,
    letterSpacing: -0.5,
    color: N.ivory,
    marginTop: 6,
    marginBottom: 22,
  },
  sectionLabel: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
    marginBottom: 8,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 18,
    borderRadius: 14,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: N.henna,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: FONTS.uiBold,
    fontSize: 20,
    color: N.ivory,
  },
  profileName: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 16,
    color: N.ivory,
  },
  profileMeta: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: N.ivoryDim,
    marginTop: 2,
  },
  optionGroup: {
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
    borderRadius: 14,
    overflow: 'hidden',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
  },
  optionTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
    color: N.ivory,
  },
  optionDesc: {
    fontFamily: FONTS.ui,
    fontSize: 12,
    color: N.ivoryDim,
    marginTop: 2,
  },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: N.inkMute,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 6,
    height: 6,
    borderRadius: 6,
    backgroundColor: N.ink,
  },
  langChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  langChipText: {
    fontFamily: FONTS.ui,
    fontSize: 13,
    color: N.ivoryDim,
  },
});
