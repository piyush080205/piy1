import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';

// Inline the props we need instead of importing from @react-navigation/bottom-tabs
interface BottomTabBarProps {
  state: { index: number; routes: { name: string }[] };
  navigation: { navigate: (name: string) => void };
  descriptors: Record<string, unknown>;
}
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { N, FONTS } from '../../constants/theme';
import * as Icon from '../../components/Icon';

type TabId = 'index' | 'map' | 'history' | 'settings';

const TABS: {
  name: TabId;
  label: string;
  hindi: string;
  Icon: (p: { size: number; color: string }) => React.JSX.Element;
}[] = [
  { name: 'index',    label: 'Home',     hindi: 'मुख्य',    Icon: Icon.Shield   },
  { name: 'map',      label: 'Map',      hindi: 'नक्शा',    Icon: Icon.Map      },
  { name: 'history',  label: 'Trips',    hindi: 'यात्राएँ', Icon: Icon.Clock    },
  { name: 'settings', label: 'Settings', hindi: 'सेटिंग्स', Icon: Icon.Settings },
];

function NirbhayTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[s.tabBar, { paddingBottom: insets.bottom + 6 }]}>
      {TABS.map((tab, i) => {
        const active = state.index === i;
        return (
          <TouchableOpacity
            key={tab.name}
            style={s.tabItem}
            onPress={() => navigation.navigate(tab.name)}
            activeOpacity={0.7}
          >
            <tab.Icon size={20} color={active ? N.marigold : N.ivoryFaint} />
            <Text style={[s.tabLabel, active && s.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <NirbhayTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="map" />
      <Tabs.Screen name="history" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}

const s = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(15,17,21,0.95)',
    borderTopWidth: 1,
    borderTopColor: N.inkLine,
    paddingTop: 10,
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
  },
  tabLabel: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: N.ivoryFaint,
  },
  tabLabelActive: {
    color: N.marigold,
  },
});
