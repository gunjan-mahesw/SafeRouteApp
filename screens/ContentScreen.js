// ...existing code...
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';

export default function ConsentScreen() {
  const [accepted, setAccepted] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;

  const handleAccept = () => {
    // small press animation
    Animated.sequence([
      Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, friction: 6 }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 6 }),
    ]).start(() => {
      setAccepted(true);
      // TODO: persist consent to AsyncStorage or app state
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.logoEmoji}>🛡️</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>SafeRoute — Consent & Privacy</Text>
          <Text style={styles.subtitle}>Clear, limited use of your location and contacts</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Text style={styles.cardIcon}>📍</Text>
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>Why we need your location</Text>
            <Text style={styles.cardText}>
              • Show safer routes in real‑time.
              {'\n'}• Send fast SOS alerts with your live location.
              {'\n'}• Improve route safety suggestions (aggregated).
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Text style={styles.cardIcon}>🗂️</Text>
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>What data we collect</Text>
            <Text style={styles.cardText}>
              • Precise location while navigating.
              {'\n'}• Emergency contacts you add for alerts.
              {'\n'}• Minimal analytics for app stability (no PII sold).
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Text style={styles.cardIcon}>🔒</Text>
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>Your control</Text>
            <Text style={styles.cardText}>
              • Remove emergency contacts anytime.
              {'\n'}• Turn off location in system or app settings.
              {'\n'}• We do not share or sell your personal data.
            </Text>
          </View>
        </View>
      </View>

      <Animated.View style={[styles.buttonWrap, { transform: [{ scale }] }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleAccept}
          disabled={accepted}
          style={[styles.button, accepted && styles.buttonAccepted]}
        >
          <Text style={styles.buttonText}>
            {accepted ? 'Consent Accepted ✅' : 'I Agree & Continue'}
          </Text>
        </TouchableOpacity>
      </Animated.View>

      <Text style={styles.smallNote}>
        By tapping "I Agree & Continue" you allow SafeRoute to access your location and use contact details for emergency sharing as described above. You can revoke consent anytime from Settings.
      </Text>
    </ScrollView>
  );
}

const SHADOW = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 6 } },
  android: { elevation: 3 },
});

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 28,
    backgroundColor: '#f7fbff',
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    ...SHADOW,
  },
  logoEmoji: { fontSize: 28 },
  headerText: { flex: 1 },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#071133',
  },
  subtitle: {
    marginTop: 4,
    color: '#6b7280',
    fontSize: 13,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eef3fb',
    ...SHADOW,
  },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start' },
  cardIcon: { fontSize: 26, marginRight: 12, width: 32, textAlign: 'center' },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#071133', marginBottom: 6 },
  cardText: { color: '#475569', lineHeight: 20, fontSize: 14 },

  buttonWrap: {
    marginTop: 18,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#1f6feb',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 12,
    minWidth: 220,
    alignItems: 'center',
  },
  buttonAccepted: {
    backgroundColor: '#16a34a',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  smallNote: {
    marginTop: 14,
    color: '#6b7280',
    fontSize: 13,
    lineHeight: 18,
  },
});
