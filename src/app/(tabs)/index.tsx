import Constants from 'expo-constants';
import { StyleSheet, Text } from 'react-native';

import { nativeAudioVersion } from '@/native/audio';
import { TabScreen } from '@/ui/TabScreen';
import { useColors } from '@/ui/theme';

export default function PracticeTab() {
  const colors = useColors();
  const audio = nativeAudioVersion();
  return (
    <TabScreen
      title="Practice"
      icon="play-circle-outline"
      subtitle="Generated practice sessions: strumming, chord changes and songs at your pace."
    >
      <Text style={[styles.build, { color: colors.textSecondary }]}>
        Guitarra {Constants.expoConfig?.version} ·{' '}
        {audio ? `audio engine v${audio}` : 'audio engine missing'}
      </Text>
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  build: { fontSize: 13, textAlign: 'center' },
});
