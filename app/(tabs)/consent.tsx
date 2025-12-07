import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import ConsentScreen from '../../screens/ContentScreen';

export default function ConsentTab() {
  return (
    <SafeAreaView style={styles.container}>
      <ConsentScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
