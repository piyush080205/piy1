import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { N, FONTS } from '../constants/theme';

interface Props {
  size?: number;
  color?: string;
  hindi?: boolean;
}

export default function NirbhayMark({ size = 28, color = N.ivory, hindi = true }: Props) {
  const iconSize = size;
  const labelSize = size * 0.62;
  const hindiSize = size * 0.5;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      {/* Diamond shield — kolam-inspired */}
      <Svg width={iconSize} height={iconSize} viewBox="0 0 28 28">
        <Path d="M14 2 L26 14 L14 26 L2 14 Z" fill="none" stroke={color} strokeWidth={1.5} />
        <Path d="M14 7 L21 14 L14 21 L7 14 Z" fill={color} opacity={0.18} />
        <Circle cx={14} cy={14} r={2} fill={color} />
      </Svg>

      <Text style={{
        fontFamily: FONTS.uiSemiBold,
        fontSize: labelSize,
        letterSpacing: 0.5,
        color,
      }}>
        Nirbhay
      </Text>

      {hindi && (
        <Text style={{
          fontFamily: FONTS.deva,
          fontSize: hindiSize,
          color,
          opacity: 0.55,
          marginLeft: 2,
        }}>
          निर्भय
        </Text>
      )}
    </View>
  );
}
