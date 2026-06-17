import { Redirect, useLocalSearchParams } from 'expo-router';
import { ScreenRenderer } from '../../src/components/ScreenRenderer';
import { getScreenConfig } from '../../src/config/screens';

export default function AdminScreen() {
  const { screen } = useLocalSearchParams<{ screen: string }>();
  const screenId = Array.isArray(screen) ? screen[0] : screen;
  const config = getScreenConfig('admin', screenId);

  if (!config) {
    return <Redirect href="/" />;
  }

  return <ScreenRenderer config={config} />;
}
