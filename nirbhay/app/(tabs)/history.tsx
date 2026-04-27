import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../../constants/theme';
import KolamDivider from '../../components/KolamDivider';
import * as Icon from '../../components/Icon';
import { fetchTripHistory } from '../../services/api';
import type { Trip } from '../../types';

function riskColor(r: Trip['riskLevel']) {
  return r === 'HIGH' ? N.siren : r === 'MED' ? N.marigold : N.tealSoft;
}

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    fetchTripHistory().then(setTrips).catch(() => {});
  }, []);

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: insets.bottom + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={s.micro}>HISTORY</Text>
        <Text style={s.h1}>Your trips</Text>
        <Text style={s.subtitle}>
          Last 30 days ·{' '}
          <Text style={{ color: N.tealSoft }}>97% safe arrivals</Text>
        </Text>

        {/* Stats grid */}
        <View style={s.statsGrid}>
          {[
            { l: 'TRIPS', v: '47' },
            { l: 'KM',    v: '612' },
            { l: 'SOS',   v: '1' },
          ].map((stat) => (
            <View key={stat.l} style={s.statCard}>
              <Text style={s.statLabel}>{stat.l}</Text>
              <Text style={s.statValue}>{stat.v}</Text>
            </View>
          ))}
        </View>

        <KolamDivider />

        {/* Trip list */}
        <View style={{ gap: 10 }}>
          {trips.map((t) => (
            <View key={t.id} style={[
              s.tripCard,
              t.sosFired && {
                backgroundColor: 'rgba(200,57,46,0.06)',
                borderColor: 'rgba(200,57,46,0.4)',
              },
            ]}>
              <View style={s.tripTop}>
                <Text style={s.tripDate}>{t.date.toUpperCase()}</Text>
                <Text style={[s.tripRisk, { color: riskColor(t.riskLevel) }]}>
                  {t.sosFired ? '◆ SOS · ' : t.deviated ? '◇ DEVIATION · ' : ''}
                  {t.riskLevel}
                </Text>
              </View>
              <View style={s.tripRoute}>
                <View style={s.routeDot} />
                <Text style={s.routeText}>{t.from}</Text>
                <Icon.ArrowRight size={14} color={N.ivoryFaint} />
                <Text style={s.routeText}>{t.to}</Text>
              </View>
              <Text style={s.tripMeta}>{t.duration} · {t.distance} km</Text>
            </View>
          ))}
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
  },
  subtitle: {
    fontFamily: FONTS.ui,
    fontSize: 14,
    lineHeight: 21,
    color: N.ivoryDim,
    marginTop: 4,
    marginBottom: 22,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  statLabel: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
  },
  statValue: {
    fontFamily: FONTS.serif,
    fontSize: 28,
    color: N.ivory,
    marginTop: 6,
    lineHeight: 32,
  },
  tripCard: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: N.inkSoft,
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  tripTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tripDate: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 0.8,
    color: N.ivoryFaint,
  },
  tripRisk: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1,
  },
  tripRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  routeDot: {
    width: 6,
    height: 6,
    borderRadius: 6,
    backgroundColor: N.ivoryDim,
  },
  routeText: {
    fontFamily: FONTS.uiMedium,
    fontSize: 14,
    color: N.ivory,
  },
  tripMeta: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: N.ivoryDim,
    marginTop: 6,
  },
});
