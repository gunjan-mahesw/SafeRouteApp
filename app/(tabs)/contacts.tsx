// app/(tabs)/contacts.tsx
import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import ContactScreen from '../../screens/ContactScreen';

export default function ContactsTab() {
  return (
    <SafeAreaView style={styles.container}>
      <ContactScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
