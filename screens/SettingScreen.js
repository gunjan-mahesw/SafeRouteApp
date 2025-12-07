// ...existing code...
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useSettings } from '../hooks/useSettings';

export default function SettingScreen() {
  const { settings, updateSetting } = useSettings();
  const { darkMode, locationEnabled, sosEnabled } = settings;

  const resetDefaults = () => {
    updateSetting('darkMode', false);
    updateSetting('locationEnabled', true);
    updateSetting('sosEnabled', true);
  };

  const bg = darkMode ? styles.containerDark : styles.container;

  return (
    <View style={[styles.root, bg]}>
      <View style={[styles.header, darkMode && styles.headerDark]}>
        <View style={[styles.logoWrap, darkMode && styles.logoWrapDark]}>
          <Text style={[styles.logoEmoji, darkMode && { fontSize: 26 }]}>🛡️</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.title, darkMode && styles.titleDark]}>Settings</Text>
          <Text style={[styles.subtitle, darkMode && styles.subtitleDark]}>
            Control app appearance and privacy behaviour
          </Text>
        </View>
      </View>

      <View style={[styles.card, darkMode && styles.cardDark]}>
        <View style={styles.cardRow}>
          <View style={styles.labelWrap}>
            <Text style={[styles.label, darkMode && styles.labelDark]}>Dark Mode (UI only)</Text>
            <Text style={[styles.desc, darkMode && styles.descDark]}>
              Toggle the app theme. This changes background & text for better night reading.
            </Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={(v) => updateSetting('darkMode', v)}
            thumbColor={Platform.OS === 'android' ? (darkMode ? '#fff' : '#fff') : undefined}
            trackColor={{ true: '#2563eb', false: '#d1d5db' }}
            accessibilityLabel="Toggle dark mode"
          />
        </View>
      </View>

      <View style={[styles.card, darkMode && styles.cardDark]}>
        <View style={styles.cardRow}>
          <View style={styles.labelWrap}>
            <Text style={[styles.label, darkMode && styles.labelDark]}>Location access</Text>
            <Text style={[styles.desc, darkMode && styles.descDark]}>
              Allow SafeRoute to access your location for route suggestions and SOS sharing.
            </Text>
          </View>
          <Switch
            value={locationEnabled}
            onValueChange={(v) => updateSetting('locationEnabled', v)}
            trackColor={{ true: '#ef4444', false: '#d1d5db' }}
            accessibilityLabel="Toggle location access"
          />
        </View>
      </View>

      <View style={[styles.card, darkMode && styles.cardDark]}>
        <View style={styles.cardRow}>
          <View style={styles.labelWrap}>
            <Text style={[styles.label, darkMode && styles.labelDark]}>SOS Alerts</Text>
            <Text style={[styles.desc, darkMode && styles.descDark]}>
              Enable to allow immediate emergency alerts to your saved contacts.
            </Text>
          </View>
          <Switch
            value={sosEnabled}
            onValueChange={(v) => updateSetting('sosEnabled', v)}
            trackColor={{ true: '#ef4444', false: '#d1d5db' }}
            accessibilityLabel="Toggle SOS alerts"
          />
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={resetDefaults}
          style={[styles.resetBtn, darkMode && styles.resetBtnDark]}
          activeOpacity={0.8}
        >
          <Text style={[styles.resetText, darkMode && styles.resetTextDark]}>Reset to defaults</Text>
        </TouchableOpacity>

        <Text style={[styles.helpText, darkMode && styles.helpTextDark]}>
          Note: These toggles control app features — system-level permissions (like GPS) must be granted
          from your device settings. Changes are applied immediately.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: 20 },
  container: { backgroundColor: '#f7fbff' },
  containerDark: { backgroundColor: '#030417' },

  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  headerDark: {},
  logoWrap: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  logoWrapDark: { backgroundColor: '#071021' },
  logoEmoji: { fontSize: 28 },
  headerText: { flex: 1 },
  title: { fontSize: 22, fontWeight: '800', color: '#0b1220' },
  titleDark: { color: '#e6eef8' },
  subtitle: { marginTop: 4, color: '#6b7280', fontSize: 13 },
  subtitleDark: { color: '#9ca3af' },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eef3fb',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  cardDark: {
    backgroundColor: '#071021',
    borderColor: '#11202a',
  },
  cardRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  labelWrap: { flex: 1, paddingRight: 12 },
  label: { fontSize: 16, fontWeight: '700', color: '#071133' },
  labelDark: { color: '#e6eef8' },
  desc: { marginTop: 4, fontSize: 13, color: '#64748b' },
  descDark: { color: '#9ca3af' },

  footer: { marginTop: 18, alignItems: 'center' },
  resetBtn: {
    backgroundColor: '#eef2ff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  resetBtnDark: {
    backgroundColor: '#062034',
    borderColor: '#0d2540',
  },
  resetText: { color: '#1e3a8a', fontWeight: '700' },
  resetTextDark: { color: '#9cc6ff' },

  helpText: {
    marginTop: 12,
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 13,
    lineHeight: 18,
    maxWidth: 560,
  },
  helpTextDark: { color: '#9ca3af' },
});
