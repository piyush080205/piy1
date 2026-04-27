import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../constants/theme';
import NirbhayMark from '../components/NirbhayMark';
import Pill from '../components/Pill';
import KolamDivider from '../components/KolamDivider';
import * as Icon from '../components/Icon';
import { useApp } from '../context/AppContext';

export default function Guardians() {
  const { guardians } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Back button */}
        <TouchableOpacity
          style={s.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Icon.ArrowLeft size={18} color={N.ivory} />
        </TouchableOpacity>

        {/* Header */}
        <View style={{ marginTop: 28 }}>
          <Pill tone="ivory">Step 2 of 3</Pill>
          <Text style={s.h1}>
            {'Who should we\ntell, if anything\nhappens?'}
          </Text>
          <Text style={s.body}>
            Guardians get an SMS with your live location. They don't need the app.
          </Text>
        </View>

        <KolamDivider />

        {/* Guardian list */}
        <View style={{ gap: 10 }}>
          {guardians.map((g) => (
            <View key={g.id} style={s.guardianCard}>
              <View style={s.guardianAvatar}>
                <Text style={s.guardianInitial}>{g.name[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.guardianName}>{g.name}</Text>
                <Text style={s.guardianMeta}>{g.phone} · {g.relation}</Text>
              </View>
              {g.primary && <Pill tone="marigold" size="sm">Primary</Pill>}
            </View>
          ))}

          {/* Add guardian button */}
          <TouchableOpacity style={s.addBtn} activeOpacity={0.7}>
            <Icon.Plus size={16} color={N.ivoryDim} />
            <Text style={s.addBtnText}>Add guardian</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Continue CTA */}
      <View style={[s.footer, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={s.ctaBtn}
          onPress={() => router.replace('/(tabs)/')}
          activeOpacity={0.85}
        >
          <Text style={s.ctaText}>Continue</Text>
          <Icon.ArrowRight size={18} color={N.ink} />
        </TouchableOpacity>
      </View>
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
    paddingTop: 28,
    paddingBottom: 120,
    flexGrow: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: N.inkLine,
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 30,
    letterSpacing: -0.5,
    lineHeight: 36,
    color: N.ivory,
    marginTop: 14,
    marginBottom: 6,
  },
  body: {
    fontFamily: FONTS.ui,
    fontSize: 14,
    lineHeight: 21,
    color: N.ivoryDim,
    marginTop: 10,
  },
  guardianCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 14,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  guardianAvatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: N.henna,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guardianInitial: {
    fontFamily: FONTS.uiBold,
    fontSize: 16,
    color: N.ivory,
  },
  guardianName: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 15,
    color: N.ivory,
  },
  guardianMeta: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: N.ivoryDim,
    marginTop: 2,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: N.inkMute,
    borderStyle: 'dashed',
  },
  addBtnText: {
    fontFamily: FONTS.ui,
    fontSize: 14,
    color: N.ivoryDim,
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    backgroundColor: N.ink,
    borderTopWidth: 1,
    borderTopColor: N.inkLine,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: N.marigold,
    borderRadius: 14,
    paddingVertical: 18,
  },
  ctaText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 16,
    color: N.ink,
  },
});
