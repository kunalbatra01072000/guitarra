import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';

import { useColors } from '@/ui/theme';

type IconName = keyof typeof Ionicons.glyphMap;

const ICONS: Record<string, [IconName, IconName]> = {
  index: ['play-circle', 'play-circle-outline'],
  songs: ['musical-notes', 'musical-notes-outline'],
  chords: ['grid', 'grid-outline'],
  tuner: ['speedometer', 'speedometer-outline'],
};

export default function TabsLayout() {
  const colors = useColors();
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        sceneStyle: { backgroundColor: colors.bg },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.separator },
        tabBarIcon: ({ focused, size }) => {
          const [on, off] = ICONS[route.name] ?? ['ellipse', 'ellipse-outline'];
          return (
            <Ionicons
              name={focused ? on : off}
              size={size}
              color={focused ? colors.accent : colors.textSecondary}
            />
          );
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Practice' }} />
      <Tabs.Screen name="songs" options={{ title: 'Songs' }} />
      <Tabs.Screen name="chords" options={{ title: 'Chords' }} />
      <Tabs.Screen name="tuner" options={{ title: 'Tuner' }} />
    </Tabs>
  );
}
