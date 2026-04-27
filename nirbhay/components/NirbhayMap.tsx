import React, { useEffect } from 'react';
import Svg, {
  Rect, Path, Circle, G, Defs, RadialGradient, Stop,
  Ellipse, Text as SvgText,
} from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { N, FONTS } from '../constants/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  width?: number;
  height?: number;
  dark?: boolean;
  showRoute?: boolean;
  showHotspots?: boolean;
  showSafeZones?: boolean;
  routeProgress?: number;
  routeDanger?: boolean;
}

// Waypoints matching the original route path
const WAYPOINTS: [number, number][] = [
  [50, 540], [60, 540], [60, 440], [180, 440],
  [180, 220], [300, 220], [300, 110], [320, 110], [320, 70],
];

function getUserDotPosition(progress: number): { x: number; y: number } {
  const t = Math.max(0, Math.min(1, progress));
  const segs: number[] = [];
  let total = 0;
  for (let i = 0; i < WAYPOINTS.length - 1; i++) {
    const dx = WAYPOINTS[i + 1][0] - WAYPOINTS[i][0];
    const dy = WAYPOINTS[i + 1][1] - WAYPOINTS[i][1];
    const len = Math.hypot(dx, dy);
    segs.push(len);
    total += len;
  }
  let target = t * total;
  let x = WAYPOINTS[0][0];
  let y = WAYPOINTS[0][1];
  for (let i = 0; i < segs.length; i++) {
    if (target <= segs[i]) {
      const f = segs[i] === 0 ? 0 : target / segs[i];
      x = WAYPOINTS[i][0] + (WAYPOINTS[i + 1][0] - WAYPOINTS[i][0]) * f;
      y = WAYPOINTS[i][1] + (WAYPOINTS[i + 1][1] - WAYPOINTS[i][1]) * f;
      break;
    }
    target -= segs[i];
    x = WAYPOINTS[i + 1][0];
    y = WAYPOINTS[i + 1][1];
  }
  return { x, y };
}

// SVG route path — snaps to the street grid
const ROUTE_PATH = [
  'M 50 540',
  'L 60 540',
  'L 60 450',
  'Q 60 440 70 440',
  'L 170 440',
  'Q 180 440 180 430',
  'L 180 230',
  'Q 180 220 190 220',
  'L 290 220',
  'Q 300 220 300 210',
  'L 300 120',
  'Q 300 110 310 110',
  'L 320 110',
  'L 320 70',
].join(' ');

const STREETS = [
  { d: 'M 0 110 L 380 110', w: 14 },
  { d: 'M 0 220 L 380 220', w: 12 },
  { d: 'M 0 330 L 380 330', w: 16 },
  { d: 'M 0 440 L 380 440', w: 10 },
  { d: 'M 0 540 L 380 540', w: 12 },
  { d: 'M 60 0 L 60 600', w: 12 },
  { d: 'M 180 0 L 180 600', w: 14 },
  { d: 'M 300 0 L 300 600', w: 10 },
  { d: 'M 0 380 L 380 280', w: 8 },
];

export default function NirbhayMap({
  width = 380,
  height = 600,
  dark = true,
  showRoute = true,
  showHotspots = true,
  showSafeZones = true,
  routeProgress = 0.45,
  routeDanger = false,
}: Props) {
  const palette = dark ? {
    bg: '#0E141A', land: '#141C24', road: '#22303D', roadHi: '#2C3D4D',
    park: '#16241E', water: '#0F2030', label: '#7A8B97',
  } : {
    bg: '#EAE3D2', land: '#F1EBDB', road: '#FFFFFF', roadHi: '#F6E8C8',
    park: '#C9D8B6', water: '#B6CFD9', label: '#6E6655',
  };

  const routeColor = routeDanger ? N.siren : N.marigold;
  const casingColor = dark ? '#0E141A' : '#FFFFFF';
  const dot = getUserDotPosition(routeProgress);

  // Pulsing ring animation
  const pulseR = useSharedValue(10);
  const pulseOpacity = useSharedValue(0.4);

  useEffect(() => {
    pulseR.value = withRepeat(
      withSequence(
        withTiming(20, { duration: 1100 }),
        withTiming(10, { duration: 1100 }),
      ),
      -1,
    );
    pulseOpacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 1100 }),
        withTiming(0.4, { duration: 1100 }),
      ),
      -1,
    );
  }, []);

  const animProps = useAnimatedProps(() => ({
    r: pulseR.value,
    opacity: pulseOpacity.value,
  }));

  return (
    <Svg
      viewBox="0 0 380 600"
      width={width}
      height={height}
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs>
        <RadialGradient id="heatA" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={N.siren} stopOpacity={0.55} />
          <Stop offset="100%" stopColor={N.siren} stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="heatB" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={N.henna} stopOpacity={0.5} />
          <Stop offset="100%" stopColor={N.henna} stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="heatC" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={N.marigold} stopOpacity={0.45} />
          <Stop offset="100%" stopColor={N.marigold} stopOpacity={0} />
        </RadialGradient>
      </Defs>

      {/* Background */}
      <Rect width={380} height={600} fill={palette.bg} />

      {/* Land */}
      <Path
        d="M 0 0 L 380 0 L 380 480 C 280 490 200 470 120 500 C 60 520 20 510 0 530 Z"
        fill={palette.land}
      />

      {/* Water */}
      <Path
        d="M 0 530 C 20 510 60 520 120 500 C 200 470 280 490 380 480 L 380 600 L 0 600 Z"
        fill={palette.water}
      />

      {/* Parks */}
      <Path d="M 240 80 C 290 70 340 90 350 140 C 360 190 310 220 270 200 C 220 180 220 110 240 80 Z" fill={palette.park} />
      <Path d="M 30 250 C 70 240 110 260 100 300 C 90 330 40 330 30 300 Z" fill={palette.park} />

      {/* Street casings */}
      {STREETS.map((s, i) => (
        <Path key={`sc-${i}`} d={s.d} stroke={palette.roadHi}
          strokeWidth={s.w + 2} fill="none" strokeLinecap="round" opacity={0.5} />
      ))}
      {/* Streets */}
      {STREETS.map((s, i) => (
        <Path key={`s-${i}`} d={s.d} stroke={palette.road}
          strokeWidth={s.w} fill="none" strokeLinecap="round" />
      ))}

      {/* Hotspot heat overlays */}
      {showHotspots && (
        <G opacity={0.9}>
          <Ellipse cx={240} cy={280} rx={80} ry={55} fill="url(#heatA)" />
          <Ellipse cx={120} cy={160} rx={60} ry={50} fill="url(#heatB)" />
          <Ellipse cx={320} cy={430} rx={55} ry={45} fill="url(#heatC)" />
        </G>
      )}

      {/* Safe zones */}
      {showSafeZones && (
        <G>
          <Circle cx={160} cy={430} r={14} fill={N.teal} opacity={0.18} />
          <Circle cx={160} cy={430} r={6} fill={N.tealSoft} />
          <SvgText x={160} y={433} textAnchor="middle" fontSize={7}
            fontFamily={FONTS.mono} fill="#fff" fontWeight="700">+</SvgText>
          <Circle cx={280} cy={180} r={14} fill={N.teal} opacity={0.18} />
          <Rect x={276} y={176} width={8} height={8} fill={N.tealSoft} />
        </G>
      )}

      {/* Route */}
      {showRoute && (
        <G>
          {/* Shadow halo */}
          <Path d={ROUTE_PATH} stroke={routeColor} strokeOpacity={0.25}
            strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {/* Casing */}
          <Path d={ROUTE_PATH} stroke={casingColor}
            strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {/* Route core */}
          <Path d={ROUTE_PATH} stroke={routeColor}
            strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {/* Progress dashes */}
          {!routeDanger && (
            <Path d={ROUTE_PATH} stroke={N.marigoldHi}
              strokeWidth={2} fill="none" strokeLinecap="round"
              strokeDasharray="2,6" opacity={0.7} />
          )}

          {/* Origin pin */}
          <Circle cx={50} cy={540} r={5} fill={N.ivory} stroke={N.ink} strokeWidth={2} />

          {/* Destination diamond pin */}
          <G transform="translate(320, 70)">
            <Path d="M 0 -14 L 12 0 L 0 14 L -12 0 Z" fill={routeColor} />
            <Circle cx={0} cy={0} r={4} fill={N.ivory} />
          </G>

          {/* Animated user dot */}
          <AnimatedCircle
            cx={dot.x}
            cy={dot.y}
            fill={routeColor}
            animatedProps={animProps}
          />
          <Circle cx={dot.x} cy={dot.y} r={8} fill={routeColor} />
          <Circle cx={dot.x} cy={dot.y} r={3} fill={N.ivory} />
        </G>
      )}

      {/* Map labels */}
      <SvgText x={200} y={100} fontFamily={FONTS.mono} fontSize={9}
        fill={palette.label} letterSpacing={1.5}>SAKINAKA</SvgText>
      <SvgText x={80} y={220} fontFamily={FONTS.mono} fontSize={9}
        fill={palette.label} letterSpacing={1.5}>JB NAGAR</SvgText>
      <SvgText x={260} y={380} fontFamily={FONTS.mono} fontSize={9}
        fill={palette.label} letterSpacing={1.5}>MAROL</SvgText>
      <SvgText x={40} y={490} fontFamily={FONTS.mono} fontSize={9}
        fill={palette.label} letterSpacing={1.5}>CHAKALA</SvgText>
    </Svg>
  );
}
