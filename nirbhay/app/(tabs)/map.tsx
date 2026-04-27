import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../../constants/theme';
import NirbhayMap from '../../components/NirbhayMap';
import Pill from '../../components/Pill';
import * as Icon from '../../components/Icon';

const FILTERS = [
  { l: 'Hotspots',   on: true,  tone: 'marigold' as const },
  { l: 'Safe zones', on: true,  tone: 'teal' as const     },
  { l: 'Police',     on: false, tone: null                 },
  { l: 'Hospitals',  on: false, tone: null                 },
  { l: 'Lit streets',on: false, tone: null                 },
];

export default function MapScreen() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const mapH = 420;

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      {/* Map */}
      <View style={{ height: mapH }}>
        <NirbhayMap width={width} height={mapH} dark />
      </View>

      {/* Search bar */}
      <View style={s.searchBar}>
        <Icon.Search size={16} color={N.ivoryDim} />
        <Text style={s.searchText}>Plan a safe route…</Text>
      </View>

      {/* Filter chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        style={s.filterRow} contentContainerStyle={{ gap: 8, paddingRight: 22 }}>
        {FILTERS.map((f) => (
          <TouchableOpacity key={f.l} activeOpacity={0.75} style={[
            s.filterChip,
            f.on && f.tone === 'marigold' && { backgroundColor: N.marigold, borderWidth: 0 },
            f.on && f.tone === 'teal'     && { backgroundColor: N.teal,     borderWidth: 0 },
          ]}>
            <Text style={[
              s.filterText,
              f.on && { color: N.ink },
            ]}>{f.l}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Bottom sheet */}
      <View style={s.sheet}>
        <View style={s.handle} />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ flex: 1 }}>
            <Pill tone="marigold" size="sm">ELEVATED · TIER 2</Pill>
            <Text style={s.hotspotName}>Sakinaka Junction</Text>
            <Text style={s.hotspotCoords}>19.099°N · 72.889°E · 220m radius</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={s.riskScore}>72</Text>
            <Text style={s.riskLabel}>RISK SCORE</Text>
          </View>
        </View>

        {/* Stats grid */}
        <View style={s.statsGrid}>
          {[
            { l: 'INCIDENTS / 12 MO', v: '38'           },
            { l: 'PEAK',              v: '21:00–23:00'  },
            { l: 'SOURCE',            v: 'NCRB+MUM'     },
          ].map((s2) => (
            <View key={s2.l} style={s.statCard}>
              <Text style={s.statLabel}>{s2.l}</Text>
              <Text style={s.statValue}>{s2.v}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={s.routeBtn} activeOpacity={0.85}>
          <Icon.Shield size={14} color={N.ink} />
          <Text style={s.routeBtnText}>Suggest a safer route around</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E141A' },
  searchBar: {
    position: 'absolute',
    top: 64,
    left: 22,
    right: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(15,17,21,0.85)',
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  searchText: {
    fontFamily: FONTS.ui,
    fontSize: 13,
    color: N.ivoryDim,
  },
  filterRow: {
    position: 'absolute',
    top: 120,
    left: 22,
    right: 0,
  },
  filterChip: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(15,17,21,0.85)',
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  filterText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: N.ivoryDim,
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
    padding: 22,
    paddingBottom: 30,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: N.inkMute,
    alignSelf: 'center',
    marginBottom: 14,
  },
  hotspotName: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 17,
    color: N.ivory,
    marginTop: 8,
  },
  hotspotCoords: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: N.ivoryDim,
    marginTop: 2,
  },
  riskScore: {
    fontFamily: FONTS.serif,
    fontSize: 38,
    color: N.marigold,
    lineHeight: 40,
  },
  riskLabel: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  statCard: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  statLabel: {
    fontFamily: FONTS.mono,
    fontSize: 9,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
  },
  statValue: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: N.ivory,
    marginTop: 4,
  },
  routeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: N.marigold,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 14,
  },
  routeBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
    color: N.ink,
  },
});
