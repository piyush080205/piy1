import React from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { N, FONTS } from '../constants/theme';

type Tone = 'ivory' | 'marigold' | 'teal' | 'siren' | 'paper' | 'paperWarn' | 'paperSiren';
type Size = 'sm' | 'md';

interface Props {
  children: React.ReactNode;
  tone?: Tone;
  size?: Size;
  style?: ViewStyle;
}

const TONES: Record<Tone, { bg: string; fg: string; bd: string }> = {
  ivory:     { bg: 'rgba(245,239,227,0.08)', fg: N.ivory,      bd: 'rgba(245,239,227,0.15)' },
  marigold:  { bg: 'rgba(232,165,58,0.14)',  fg: N.marigold,   bd: 'rgba(232,165,58,0.35)'  },
  teal:      { bg: 'rgba(46,125,117,0.18)',  fg: N.tealSoft,   bd: 'rgba(63,160,149,0.35)'  },
  siren:     { bg: 'rgba(200,57,46,0.18)',   fg: '#F4A199',    bd: 'rgba(200,57,46,0.45)'   },
  paper:     { bg: 'rgba(26,26,31,0.06)',    fg: N.inkOnPaper, bd: 'rgba(26,26,31,0.12)'    },
  paperWarn: { bg: 'rgba(232,165,58,0.18)',  fg: N.marigold,   bd: 'rgba(232,165,58,0.5)'   },
  paperSiren:{ bg: 'rgba(200,57,46,0.10)',   fg: N.henna,      bd: 'rgba(200,57,46,0.35)'   },
};

export default function Pill({ children, tone = 'ivory', size = 'sm', style }: Props) {
  const t = TONES[tone];
  const paddingH = size === 'sm' ? 10 : 14;
  const paddingV = size === 'sm' ? 4 : 6;
  const fs = size === 'sm' ? 11 : 13;

  return (
    <View style={[{
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: paddingH,
      paddingVertical: paddingV,
      borderRadius: 999,
      backgroundColor: t.bg,
      borderWidth: 1,
      borderColor: t.bd,
    }, style]}>
      <Text style={{
        fontFamily: FONTS.mono,
        fontSize: fs,
        fontWeight: '500',
        letterSpacing: 0.6,
        textTransform: 'uppercase',
        color: t.fg,
      }}>
        {children}
      </Text>
    </View>
  );
}
