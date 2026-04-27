import React, { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, Animated, StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

// Covert SOS — disguised as a clock/weather screen.
// The defining constraint: this NEVER looks like an emergency. No red.
// Only the user recognises the pulsing diamond as confirmation of dispatch.

export default function SOSCovert() {
  const { countdown, cancelSOS } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Pulsing diamond animation
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.3, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true }),
      ]),
    ).start();
  }, []);

  // When countdown hits 0, go to confirmed screen
  useEffect(() => {
    if (countdown === 0) {
      router.replace('/trip/confirmed');
    }
  }, [countdown]);

  const handleCancel = async () => {
    await cancelSOS();
    router.replace('/trip/live');
  };

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      {/* Covert indicator — small pulsing diamond top-right */}
      <View style={s.covertIndicator}>
        <Animated.View style={[s.covertDiamond, { opacity: pulse }]} />
        <Text style={s.covertDot}>●</Text>
      </View>

      {/* Clock — looks like a lock screen */}
      <View style={s.clockArea}>
        <Text style={s.clock}>21:14</Text>
        <Text style={s.date}>Wed, 27 April · Andheri E</Text>
      </View>

      {/* Weather */}
      <View style={s.weatherRow}>
        <Text style={s.temp}>28°</Text>
        <View style={{ paddingBottom: 10 }}>
          <Text style={s.weatherDesc}>Clear</Text>
          <Text style={s.weatherMeta}>HUMIDITY 72%</Text>
        </View>
      </View>

      {/* Divider */}
      <View style={s.weatherDivider} />

      {/* 4-day forecast */}
      <View style={s.forecastRow}>
        {(['THU', 'FRI', 'SAT', 'SUN'] as const).map((day, i) => (
          <View key={day} style={[s.forecastDay, i === 0 && s.forecastDayActive]}>
            <Text style={s.forecastDayLabel}>{day}</Text>
            <Text style={s.forecastTemp}>{[27, 28, 30, 29][i]}°</Text>
          </View>
        ))}
      </View>

      {/* Hidden-in-plain-sight cancellation widget.
          Reads as a "Reading mode" notification to any onlooker.
          Only the user knows "HOLD" cancels the silent SOS. */}
      <View style={s.readingWidget}>
        <View style={s.readingIcon}>
          <View style={s.readingDiamond} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.readingTitle}>Reading mode</Text>
          <Text style={s.readingMeta}>Auto-pause in {countdown}s</Text>
        </View>
        <TouchableOpacity style={s.holdBtn} onPress={handleCancel} activeOpacity={0.7}>
          <Text style={s.holdBtnText}>HOLD</Text>
        </TouchableOpacity>
      </View>

      {/* Tiny bottom hint — only the user knows */}
      <View style={[s.bottomHint, { bottom: insets.bottom + 50 }]}>
        <Text style={s.bottomHintText}>◆  HOLD TO STOP READING  ◆</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0C10',
    paddingHorizontal: 22,
  },
  covertIndicator: {
    position: 'absolute',
    top: 14,
    right: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  covertDiamond: {
    width: 6,
    height: 6,
    backgroundColor: N.marigold,
    transform: [{ rotate: '45deg' }],
  },
  covertDot: {
    fontSize: 9,
    color: N.ivoryFaint,
  },
  clockArea: {
    marginTop: 100,
  },
  clock: {
    fontFamily: FONTS.serifLight,
    fontSize: 96,
    fontWeight: '300',
    color: N.ivory,
    letterSpacing: -3,
    lineHeight: 100,
  },
  date: {
    fontFamily: FONTS.ui,
    fontSize: 14,
    lineHeight: 21,
    color: N.ivoryDim,
    marginTop: 8,
  },
  weatherRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 16,
    marginTop: 56,
  },
  temp: {
    fontFamily: FONTS.serifLight,
    fontSize: 60,
    fontWeight: '300',
    color: N.ivory,
    lineHeight: 64,
  },
  weatherDesc: {
    fontFamily: FONTS.ui,
    fontSize: 13,
    color: N.ivoryDim,
  },
  weatherMeta: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: N.ivoryFaint,
    marginTop: 2,
  },
  weatherDivider: {
    height: 1,
    backgroundColor: N.inkLine,
    marginTop: 24,
  },
  forecastRow: {
    flexDirection: 'row',
    marginTop: 18,
  },
  forecastDay: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  forecastDayActive: {
    backgroundColor: '#11161D',
  },
  forecastDayLabel: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1,
    color: N.ivoryFaint,
  },
  forecastTemp: {
    fontFamily: FONTS.serif,
    fontSize: 22,
    color: N.ivory,
    marginTop: 6,
  },
  readingWidget: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    marginTop: 38,
    borderRadius: 14,
    backgroundColor: '#11161D',
    borderWidth: 1,
    borderColor: N.inkLine,
  },
  readingIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#1A2330',
    alignItems: 'center',
    justifyContent: 'center',
  },
  readingDiamond: {
    width: 12,
    height: 12,
    backgroundColor: N.marigold,
    transform: [{ rotate: '45deg' }],
  },
  readingTitle: {
    fontFamily: FONTS.uiMedium,
    fontSize: 13,
    color: N.ivory,
  },
  readingMeta: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: N.ivoryFaint,
    marginTop: 2,
  },
  holdBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: N.inkMute,
  },
  holdBtnText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: N.ivoryDim,
  },
  bottomHint: {
    position: 'absolute',
    left: 22,
    right: 22,
    alignItems: 'center',
  },
  bottomHintText: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 2,
    color: N.ivoryFaint,
  },
});
