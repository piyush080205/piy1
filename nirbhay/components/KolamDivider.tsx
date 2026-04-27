import React from 'react';
import { View } from 'react-native';
import { N } from '../constants/theme';

interface Props {
  color?: string;
  dots?: number;
}

export default function KolamDivider({ color = N.inkLine, dots = 24 }: Props) {
  return (
    <View style={{
      height: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      opacity: 0.7,
      marginVertical: 16,
    }}>
      {Array.from({ length: dots }).map((_, i) => (
        <View key={i} style={{
          width: 2,
          height: 2,
          borderRadius: 2,
          backgroundColor: color,
          opacity: i % 4 === 0 ? 1 : 0.4,
        }} />
      ))}
    </View>
  );
}
