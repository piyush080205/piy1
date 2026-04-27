import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../../constants/theme';
import NirbhayMark from '../../components/NirbhayMark';
import KolamDivider from '../../components/KolamDivider';
import Pill from '../../components/Pill';
import * as Icon from '../../components/Icon';
import { useApp } from '../../context/AppContext';

const SAVED_PLACES = [
  { t: 'Home',   s: 'Andheri E', symbol: '◆' },
  { t: 'Office', s: 'BKC',       symbol: '▲' },
  { t: 'Mom',    s: 'Pune',      symbol: '●' },
];

export default function HomeScreen() {
  const [dest, setDest] = useState('');
  const { startTrip, guardians } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleStartTrip = async () => {
    if (!dest.trim()) return;
    await startTrip(dest.trim());
    router.push('/trip/live');
  };

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      {/* Hero gradient */}
      <Svg width="100%" height={320} style={StyleSheet.absoluteFillObject}>
        <Defs>
          <RadialGradient id="h1" cx="75%" cy="15%" r="65%">
            <Stop offset="0%" stopColor={N.marigold} stopOpacity={0.2} />
            <Stop offset="100%" stopColor={N.marigold} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="h2" cx="20%" cy="90%" r="55%">
            <Stop offset="0%" stopColor={N.henna} stopOpacity={0.2} />
            <Stop offset="100%" stopColor={N.henna} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height={320} fill="url(#h1)" />
        <Rect width="100%" height={320} fill="url(#h2)" />
      </Svg>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Top nav */}
        <View style={s.topRow}>
          <NirbhayMark size={22} hindi={false} />
          <View style={s.avatarBtn}>
            <Icon.User size={18} color={N.ivoryDim} />
          </View>
        </View>

        {/* Greeting */}
        <View style={s.hero}>
          <Text style={s.micro}>WED, 27 APR · 21:08</Text>
          <Text style={s.greeting}>
            Evening, <Text style={{ color: N.marigold }}>Priya</Text>.
          </Text>
          <Text style={s.subtitle}>
            <Text style={{ fontFamily: FONTS.deva, color: N.ivory }}>निर्भय</Text>
            {' '}is watching. Where to?
          </Text>
        </View>

        {/* Destination card */}
        <View style={s.destCard}>
          {/* Current location */}
          <View style={s.destRow}>
            <View style={s.tealDot} />
            <Text style={s.destInput}>Home · Andheri E</Text>
            <Pill tone="teal" size="sm">Now</Pill>
          </View>
          <View style={s.divider} />
          {/* Destination input */}
          <View style={s.destRow}>
            <View style={s.destDiamond} />
            <TextInput
              style={s.destInputEditable}
              value={dest}
              onChangeText={setDest}
              placeholder="Add destination — e.g. BKC office"
              placeholderTextColor={N.ivoryFaint}
              onSubmitEditing={handleStartTrip}
              returnKeyType="go"
            />
          </View>
        </View>

        <View style={{ paddingHorizontal: 22 }}>
          {/* Start trip CTA */}
          <TouchableOpacity
            style={[s.startBtn, !dest.trim() && { opacity: 0.6 }]}
            onPress={handleStartTrip}
            activeOpacity={0.85}
          >
            <Icon.Power size={16} color={N.ink} />
            <Text style={s.startBtnText}>Start protected trip</Text>
          </TouchableOpacity>

          <KolamDivider />

          {/* Saved places */}
          <Text style={s.sectionLabel}>SAVED PLACES</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            style={{ marginRight: -22 }} contentContainerStyle={{ gap: 10, paddingRight: 22 }}>
            {SAVED_PLACES.map((p) => (
              <TouchableOpacity key={p.t} style={s.placeCard} activeOpacity={0.7}
                onPress={() => setDest(p.t === 'Home' ? 'Home · Andheri E' : p.s)}>
                <Text style={s.placeSymbol}>{p.symbol}</Text>
                <Text style={s.placeTitle}>{p.t}</Text>
                <Text style={s.placeSub}>{p.s}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* System status strip */}
          <View style={s.statusStrip}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Icon.Shield size={14} color={N.tealSoft} />
              <Text style={s.statusLabel}>ALL SYSTEMS ARMED</Text>
            </View>
            <Text style={s.statusMeta}>
              {guardians.length} GUARDIANS · OFFLINE OK
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: N.ink },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 22,
    marginBottom: 30,
  },
  avatarBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    paddingHorizontal: 22,
    paddingBottom: 60,
  },
  micro: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
  },
  greeting: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 30,
    letterSpacing: -0.5,
    color: N.ivory,
    marginTop: 10,
  },
  subtitle: {
    fontFamily: FONTS.ui,
    fontSize: 14,
    lineHeight: 21,
    color: N.ivoryDim,
    marginTop: 6,
  },
  destCard: {
    marginHorizontal: 22,
    marginTop: -52,
    padding: 18,
    borderRadius: 18,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 20,
  },
  destRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 6,
  },
  tealDot: {
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: N.tealSoft,
  },
  destDiamond: {
    width: 12,
    height: 12,
    transform: [{ rotate: '45deg' }],
    borderWidth: 2,
    borderColor: N.marigold,
  },
  destInput: {
    flex: 1,
    fontFamily: FONTS.ui,
    fontSize: 14,
    color: N.ivory,
  },
  destInputEditable: {
    flex: 1,
    fontFamily: FONTS.ui,
    fontSize: 14,
    color: N.ivory,
  },
  divider: {
    height: 1,
    backgroundColor: N.inkLine,
    marginVertical: 4,
  },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: N.marigold,
    borderRadius: 14,
    paddingVertical: 16,
    marginTop: 14,
  },
  startBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 15,
    color: N.ink,
  },
  sectionLabel: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
    marginBottom: 10,
  },
  placeCard: {
    minWidth: 110,
    padding: 14,
    borderRadius: 14,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  placeSymbol: {
    fontFamily: FONTS.mono,
    fontSize: 14,
    color: N.marigold,
    marginBottom: 6,
  },
  placeTitle: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 13,
    color: N.ivory,
  },
  placeSub: {
    fontFamily: FONTS.ui,
    fontSize: 11,
    color: N.ivoryDim,
    marginTop: 2,
  },
  statusStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    padding: 14,
    borderRadius: 14,
    backgroundColor: 'rgba(63,160,149,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(46,125,117,0.2)',
  },
  statusLabel: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    letterSpacing: 0.6,
    color: N.tealSoft,
  },
  statusMeta: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: N.ivoryFaint,
  },
});
