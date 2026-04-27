import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../../constants/theme';
import NirbhayMap from '../../components/NirbhayMap';
import Pill from '../../components/Pill';
import * as Icon from '../../components/Icon';
import { useApp } from '../../context/AppContext';

export default function LiveTrip() {
  const { activeTrip, triggerSOS, endTrip } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const progress = activeTrip?.progress ?? 0.4;
  const riskScore = activeTrip?.riskScore ?? 18;
  const danger = activeTrip?.danger ?? false;

  const handleSOS = async () => {
    await triggerSOS();
    router.push('/trip/sos');
  };

  const handleEnd = async () => {
    await endTrip();
    router.replace('/(tabs)/');
  };

  const mapH = 520;

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      {/* Map fills most of screen */}
      <NirbhayMap
        width={width}
        height={mapH}
        dark
        routeProgress={progress}
        routeDanger={danger}
      />

      {/* Top floating status chip */}
      <View style={[s.topChip, { top: insets.top + 16 }]}>
        <View style={[s.statusDot, { backgroundColor: danger ? N.siren : N.tealSoft }]} />
        <Text style={s.statusText}>
          {danger ? 'DEVIATION DETECTED' : 'ON ROUTE · 8 MIN'}
        </Text>
      </View>

      {/* Eye button top-right */}
      <TouchableOpacity style={[s.eyeBtn, { top: insets.top + 16 }]}>
        <Icon.Eye size={18} color={N.ivory} />
      </TouchableOpacity>

      {/* Risk meter — left vertical strip */}
      <View style={[s.riskMeter, { top: insets.top + 76 }]}>
        <Text style={s.riskMeterLabel}>RISK</Text>
        <View style={s.riskBar}>
          <View style={[
            s.riskFill,
            {
              height: riskScore,
              backgroundColor: riskScore > 60 ? N.siren : riskScore > 30 ? N.marigold : N.tealSoft,
            },
          ]} />
          <View style={s.riskThreshold} />
        </View>
        <Text style={[
          s.riskValue,
          { color: riskScore > 60 ? N.siren : riskScore > 30 ? N.marigold : N.tealSoft },
        ]}>
          {Math.round(riskScore)}
        </Text>
      </View>

      {/* Bottom sheet */}
      <View style={[s.sheet, { paddingBottom: insets.bottom + 16 }]}>
        <View style={s.sheetHandle} />

        {/* Route info */}
        <View style={s.routeRow}>
          <View style={{ flex: 1 }}>
            <Text style={s.routeLabel}>EN ROUTE TO</Text>
            <Text style={s.routeDest}>{activeTrip?.destination ?? 'Home · Andheri E'}</Text>
            <Text style={s.routeMeta}>ETA 21:24 · 8 MIN · 2.4 KM</Text>
          </View>
          <Pill tone={danger ? 'siren' : 'teal'} size="sm">
            {danger ? 'AT RISK' : 'SAFE'}
          </Pill>
        </View>

        {/* Status cards */}
        <View style={s.statusGrid}>
          {[
            { l: 'GUARDIANS', v: '3 ARMED',              tone: 'teal'  },
            { l: 'GPS',       v: 'STRONG · 4M',           tone: 'teal'  },
            { l: 'MOTION',    v: danger ? 'JERK 3.2g' : 'NORMAL', tone: danger ? 'siren' : 'ivory' },
          ].map((item) => (
            <View key={item.l} style={s.statusCard}>
              <Text style={s.statusCardLabel}>{item.l}</Text>
              <Text style={[
                s.statusCardValue,
                item.tone === 'teal'  && { color: N.tealSoft },
                item.tone === 'siren' && { color: '#F4A199' },
              ]}>
                {item.v}
              </Text>
            </View>
          ))}
        </View>

        {/* Action buttons */}
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
          <TouchableOpacity style={s.sosBtn} onPress={handleSOS} activeOpacity={0.85}>
            <Icon.Bell size={14} color={N.marigoldHi} />
            <Text style={s.sosBtnText}>Trigger SOS</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.endBtn} onPress={handleEnd} activeOpacity={0.7}>
            <Text style={s.endBtnText}>End trip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E141A' },
  topChip: {
    position: 'absolute',
    left: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(15,17,21,0.82)',
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 8,
  },
  statusText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    letterSpacing: 0.6,
    color: N.ivory,
  },
  eyeBtn: {
    position: 'absolute',
    right: 22,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(15,17,21,0.82)',
    borderWidth: 1,
    borderColor: N.inkLine,
    alignItems: 'center',
    justifyContent: 'center',
  },
  riskMeter: {
    position: 'absolute',
    left: 22,
    width: 56,
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(15,17,21,0.85)',
    borderWidth: 1,
    borderColor: N.inkLine,
    alignItems: 'center',
  },
  riskMeterLabel: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
  },
  riskBar: {
    height: 100,
    width: 6,
    backgroundColor: N.inkMute,
    borderRadius: 6,
    marginVertical: 8,
    justifyContent: 'flex-end',
    position: 'relative',
  },
  riskFill: {
    width: '100%',
    borderRadius: 6,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  riskThreshold: {
    position: 'absolute',
    top: '40%',
    left: -4,
    right: -4,
    height: 1,
    backgroundColor: N.ivoryFaint,
    opacity: 0.5,
  },
  riskValue: {
    fontFamily: FONTS.mono,
    fontSize: 14,
    fontWeight: '700',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: N.ink,
    borderTopWidth: 1,
    borderTopColor: N.inkLine,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 22,
    paddingTop: 14,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: N.inkMute,
    alignSelf: 'center',
    marginBottom: 14,
  },
  routeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  routeLabel: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
  },
  routeDest: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 18,
    color: N.ivory,
    marginTop: 2,
  },
  routeMeta: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: N.ivoryDim,
    marginTop: 2,
  },
  statusGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  statusCard: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  statusCardLabel: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
  },
  statusCardValue: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: N.ivory,
    marginTop: 4,
  },
  sosBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.henna,
  },
  sosBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
    color: N.marigoldHi,
  },
  endBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  endBtnText: {
    fontFamily: FONTS.ui,
    fontSize: 14,
    color: N.ivoryDim,
  },
});
