import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

const d = (size: number, color: string, children: React.ReactNode) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </Svg>
);

export const Pin = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Z" />
    <Circle cx={12} cy={9} r={2.5} />
  </>);

export const Shield = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <Path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />);

export const Bell = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M6 8a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" />
    <Path d="M10 19a2 2 0 0 0 4 0" />
  </>);

export const ArrowRight = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M5 12h14" />
    <Path d="m13 5 7 7-7 7" />
  </>);

export const ArrowLeft = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M19 12H5" />
    <Path d="m11 5-7 7 7 7" />
  </>);

export const Search = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Circle cx={11} cy={11} r={7} />
    <Path d="m20 20-3.5-3.5" />
  </>);

export const User = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Circle cx={12} cy={8} r={4} />
    <Path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </>);

export const Plus = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M12 5v14" />
    <Path d="M5 12h14" />
  </>);

export const Power = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M12 3v9" />
    <Path d="M5.5 8a8 8 0 1 0 13 0" />
  </>);

export const Check = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <Path d="m5 12 5 5L20 6" strokeWidth={2} />);

export const X = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M6 6l12 12" />
    <Path d="M18 6 6 18" />
  </>);

export const Phone = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color,
    <Path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />);

export const Settings = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Circle cx={12} cy={12} r={3} />
    <Path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3 1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
  </>);

export const Clock = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Circle cx={12} cy={12} r={9} />
    <Path d="M12 7v5l3 2" />
  </>);

export const Map = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M3 6v14l6-3 6 3 6-3V3l-6 3-6-3-6 3Z" />
    <Path d="M9 3v15" />
    <Path d="M15 6v15" />
  </>);

export const Lock = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M4 11h16a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
    <Path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </>);

export const Eye = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <Circle cx={12} cy={12} r={3} />
  </>);

export const Sparkle = ({ size = 18, color = 'currentColor' }: IconProps) =>
  d(size, color, <>
    <Path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
  </>);
