import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import SettingScreen from '../../screens/SettingScreen';

export default function SettingsTab() {
  return (
    <SafeAreaView style={styles.container}>
      <SettingScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
