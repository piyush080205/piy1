import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, Linking, StyleSheet, useWindowDimensions,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../../constants/theme';
import NirbhayMark from '../../components/NirbhayMark';
import NirbhayMap from '../../components/NirbhayMap';
import Pill from '../../components/Pill';
import * as Icon from '../../components/Icon';

// Guardian live view — light "paper" palette, calm and scannable.
// Opened via SMS link; no app required for guardians.

const TIMELINE = [
  { t: '21:13:42', e: 'Trip started · BKC → Andheri E',         tone: 'ok'    },
  { t: '21:14:01', e: 'Route deviation +260m',                    tone: 'warn'  },
  { t: '21:14:04', e: 'Motion jerk threshold crossed (3.2g)',      tone: 'warn'  },
  { t: '21:14:08', e: 'Autonomous SOS dispatched',                 tone: 'siren' },
  { t: '21:14:09', e: 'SMS delivered to 3 guardians',              tone: 'ok'    },
  { t: '21:14:31', e: 'Live link opened by Ramesh (you)',           tone: 'now'   },
] as const;

type Tone = typeof TIMELINE[number]['tone'];

function dotColor(tone: Tone): string {
  if (tone === 'siren') return N.henna;
  if (tone === 'warn')  return N.marigold;
  if (tone === 'now')   return N.teal;
  return N.paperSoft;
}

export default function GuardianView() {
  const { caseId } = useLocalSearchParams<{ caseId: string }>();
  const [acknowledged, setAcknowledged] = useState(false);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      {/* Browser-style URL bar */}
      <View style={s.urlBar}>
        <Icon.Lock size={12} color={N.mutedOnPaper} />
        <Text style={s.urlText}>guardian.nirbhay.in/{caseId}</Text>
      </View>

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={s.headerRow}>
          <NirbhayMark size={22} color={N.inkOnPaper} hindi={false} />
          <Pill tone="paperSiren" size="sm">LIVE</Pill>
        </View>

        {/* Hero alert card */}
        <View style={s.heroCard}>
          <Text style={s.heroLabel}>◆ Priya triggered an alert</Text>
          <Text style={s.heroTitle}>She may need{'\n'}help right now.</Text>
          <Text style={s.heroBody}>
            Triggered <Text style={{ color: N.inkOnPaper, fontFamily: FONTS.uiSemiBold }}>autonomously</Text> at 21:14 — motion + route deviation detected near Sakinaka.
          </Text>

          <View style={s.heroActions}>
            <TouchableOpacity
              style={[s.heroActionBtn, { backgroundColor: N.henna }]}
              onPress={() => Linking.openURL('tel:9899904421')}
              activeOpacity={0.85}
            >
              <Icon.Phone size={14} color={N.paper} />
              <Text style={[s.heroActionText, { color: N.paper }]}>Call Priya</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[s.heroActionBtn, { backgroundColor: N.inkOnPaper }]}
              onPress={() => Linking.openURL('tel:112')}
              activeOpacity={0.85}
            >
              <Icon.Shield size={14} color={N.paper} />
              <Text style={[s.heroActionText, { color: N.paper }]}>Call 112</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Map card */}
        <View style={s.mapCard}>
          <NirbhayMap
            width={width - 44}
            height={260}
            dark={false}
            routeProgress={0.55}
            routeDanger
          />
          <View style={s.mapFooter}>
            <View style={{ flex: 1 }}>
              <Text style={s.mapLocation}>Sakinaka Junction</Text>
              <Text style={s.mapCoords}>19.0993°N · 72.8893°E · UPDATED 4s AGO</Text>
            </View>
            <TouchableOpacity style={s.openMapsBtn}
              onPress={() => Linking.openURL('https://maps.google.com/?q=19.0993,72.8893')}>
              <Text style={s.openMapsBtnText}>Open in Maps</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Timeline */}
        <Text style={s.timelineLabel}>EVENT TIMELINE</Text>
        <View style={s.timeline}>
          {/* Vertical line */}
          <View style={s.timelineLine} />
          {TIMELINE.map((row, i) => (
            <View key={i} style={s.timelineRow}>
              <View style={[
                s.timelineDot,
                { backgroundColor: dotColor(row.tone) },
                row.tone === 'now' && s.timelineDotNow,
              ]} />
              <View style={s.timelineContent}>
                <Text style={s.timelineEvent}>{row.e}</Text>
                <Text style={s.timelineTime}>{row.t}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Acknowledge button */}
        <TouchableOpacity
          style={[s.ackBtn, acknowledged && { backgroundColor: N.teal }]}
          onPress={() => setAcknowledged(true)}
          disabled={acknowledged}
          activeOpacity={0.85}
        >
          {acknowledged
            ? <><Icon.Check size={16} color={N.paper} /><Text style={[s.ackBtnText, { color: N.paper }]}>Acknowledged · she'll see this</Text></>
            : <Text style={s.ackBtnText}>I've seen this — heading to help</Text>
          }
        </TouchableOpacity>

        <Text style={s.footer}>NIRBHAY · GUARDIAN LIVE LINK · NO APP REQUIRED</Text>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: N.paper },
  urlBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 38,
    backgroundColor: N.paperSoft,
    borderBottomWidth: 1,
    borderBottomColor: N.paperLine,
    paddingHorizontal: 14,
  },
  urlText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: N.mutedOnPaper,
  },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 22,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  heroCard: {
    padding: 22,
    borderRadius: 18,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: N.paperLine,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
    marginBottom: 14,
  },
  heroLabel: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: N.henna,
  },
  heroTitle: {
    fontFamily: FONTS.serif,
    fontSize: 34,
    fontWeight: '400',
    lineHeight: 40,
    letterSpacing: -0.5,
    color: N.inkOnPaper,
    marginTop: 8,
  },
  heroBody: {
    fontFamily: FONTS.ui,
    fontSize: 14,
    lineHeight: 21,
    color: N.mutedOnPaper,
    marginTop: 10,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  heroActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  heroActionText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
  },
  mapCard: {
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: N.paperLine,
    backgroundColor: '#fff',
    marginBottom: 18,
  },
  mapFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  mapLocation: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 14,
    color: N.inkOnPaper,
  },
  mapCoords: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: N.mutedOnPaper,
    marginTop: 2,
  },
  openMapsBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: N.paperSoft,
    borderWidth: 1,
    borderColor: N.paperLine,
  },
  openMapsBtnText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: N.inkOnPaper,
  },
  timelineLabel: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: N.mutedOnPaper,
    marginBottom: 10,
  },
  timeline: {
    position: 'relative',
    paddingLeft: 18,
    marginBottom: 16,
  },
  timelineLine: {
    position: 'absolute',
    left: 5,
    top: 4,
    bottom: 14,
    width: 1,
    backgroundColor: N.paperLine,
  },
  timelineRow: {
    position: 'relative',
    paddingBottom: 12,
  },
  timelineDot: {
    position: 'absolute',
    left: -17,
    top: 4,
    width: 11,
    height: 11,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: N.paper,
  },
  timelineDotNow: {
    shadowColor: N.teal,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  timelineContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  timelineEvent: {
    flex: 1,
    fontFamily: FONTS.ui,
    fontSize: 13,
    color: N.inkOnPaper,
    lineHeight: 19,
  },
  timelineTime: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: N.mutedOnPaper,
    flexShrink: 0,
  },
  ackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: N.marigold,
    marginTop: 16,
    marginBottom: 14,
  },
  ackBtnText: {
    fontFamily: FONTS.uiSemiBold,
    fontSize: 15,
    color: N.inkOnPaper,
  },
  footer: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 0.6,
    color: N.mutedOnPaper,
    textAlign: 'center',
    marginBottom: 8,
  },
});
