// ...existing code...
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Share,
  Alert,
  Platform,
} from 'react-native';
import SOSButton from '../components/SOSButton';
import * as Location from 'expo-location';
import { useSettings } from '../hooks/useSettings';

export default function HomeScreen() {
  const { settings } = useSettings();
  const { darkMode, locationEnabled, sosEnabled } = settings;

  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setErrorMsg('');
      setLocation(null);

      if (!locationEnabled) {
        setErrorMsg('Location access is turned OFF in Settings.');
        setLoading(false);
        return;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Location permission denied. Please enable it in system Settings.');
        setLoading(false);
        return;
      }

      try {
        const currentLocation = await Location.getCurrentPositionAsync({});
        setLocation(currentLocation.coords);
      } catch (e) {
        setErrorMsg('Could not read your location.');
      } finally {
        setLoading(false);
      }
    })();
  }, [locationEnabled]);

  const mapsLink =
    location
      ? `https://www.google.com/maps?q=${location.latitude},${location.longitude}`
      : '';

  const shareLocation = async () => {
    if (!mapsLink) {
      Alert.alert('No location', 'Location not available to share yet.');
      return;
    }
    try {
      await Share.share({
        message: `Emergency — my live location:\n${mapsLink}`,
        url: mapsLink, // some platforms use url field
        title: 'My live location',
      });
    } catch (e) {
      console.warn('Share error', e);
    }
  };

  const renderLocationInfo = () => {
    const cardStyle = [styles.card, darkMode && styles.cardDark];

    if (!locationEnabled) {
      return (
        <View style={cardStyle}>
          <Text style={[styles.cardTitle, darkMode && styles.cardTitleDark]}>
            Location Disabled
          </Text>
          <Text style={[styles.cardText, darkMode && styles.cardTextDark]}>
            Location tracking is turned off in app Settings. Turn it on to enable SOS sharing.
          </Text>
        </View>
      );
    }

    if (loading) {
      return (
        <View style={cardStyle}>
          <ActivityIndicator size="large" color={darkMode ? '#fff' : '#ef4444'} />
          <Text style={[styles.cardText, darkMode && styles.cardTextDark, { marginTop: 12 }]}>
            Acquiring GPS signal… This may take a few seconds.
          </Text>
        </View>
      );
    }

    if (errorMsg) {
      return (
        <View style={cardStyle}>
          <Text style={[styles.cardTitle, darkMode && styles.cardTitleDark]}>Location Error</Text>
          <Text style={[styles.cardText, darkMode && styles.cardTextDark]}>{errorMsg}</Text>
        </View>
      );
    }

    if (!location) {
      return (
        <View style={cardStyle}>
          <Text style={[styles.cardTitle, darkMode && styles.cardTitleDark]}>No Location</Text>
          <Text style={[styles.cardText, darkMode && styles.cardTextDark]}>
            We couldn't get your location. Move outdoors or check permissions.
          </Text>
        </View>
      );
    }

    return (
      <View style={cardStyle}>
        <View style={styles.row}>
          <View style={styles.coords}>
            <Text style={[styles.cardTitle, darkMode && styles.cardTitleDark]}>Your Location</Text>
            <Text style={[styles.cardText, darkMode && styles.cardTextDark]}>Latitude: {location.latitude.toFixed(6)}</Text>
            <Text style={[styles.cardText, darkMode && styles.cardTextDark]}>Longitude: {location.longitude.toFixed(6)}</Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionBtn, styles.shareBtn]}
              onPress={shareLocation}
              accessibilityLabel="Share location"
            >
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, styles.copyBtn]}
              onPress={() => {
                // quick feedback; keep simple to avoid new deps
                if (!mapsLink) return Alert.alert('No link', 'No location link to copy.');
                // Use Clipboard from expo or RN if already present; here show share as fallback
                Share.share({ message: mapsLink }).catch(() => {});
              }}
              accessibilityLabel="Copy link"
            >
              <Text style={styles.actionTextSecondary}>Copy Link</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={[styles.note, darkMode && styles.noteDark]}>
          This Google Maps link is generated from your GPS coordinates and can be shared with trusted contacts.
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#030412' : '#f4f7fb' }]}>
      <View style={styles.header}>
        <View style={[styles.logo, darkMode && styles.logoDark]}>
          <Text style={styles.logoEmoji}>🛡️</Text>
        </View>
        <View style={styles.heading}>
          <Text style={[styles.title, darkMode && styles.titleDark]}>SafeRoute</Text>
          <Text style={[styles.subtitle, darkMode && styles.subtitleDark]}>Location & Emergency SOS</Text>
        </View>
      </View>

      {renderLocationInfo()}

      <SOSButton
        hasLocation={!!location && locationEnabled}
        mapsLink={mapsLink}
        enabled={sosEnabled}
      />

      <Text style={[styles.footerHint, darkMode && styles.footerHintDark]}>
        Manage Consent, Contacts and Settings from the tabs below.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 56 : 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  logoDark: {
    backgroundColor: '#0b1020',
  },
  logoEmoji: {
    fontSize: 28,
  },
  heading: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0b1220',
  },
  titleDark: {
    color: '#e6eef8',
  },
  subtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  subtitleDark: {
    color: '#9ca3af',
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#e6eef8',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  cardDark: {
    backgroundColor: '#071021',
    borderColor: '#16202a',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0b1220',
    marginBottom: 6,
  },
  cardTitleDark: {
    color: '#e6eef8',
  },
  cardText: {
    fontSize: 13,
    color: '#475569',
  },
  cardTextDark: {
    color: '#9ca3af',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  coords: {
    flex: 1,
    paddingRight: 8,
  },
  actions: {
    width: 120,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  actionBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 8,
    minWidth: 90,
    alignItems: 'center',
  },
  shareBtn: {
    backgroundColor: '#ef4444',
  },
  copyBtn: {
    backgroundColor: '#f3f4f6',
    borderWidth: 0,
  },
  actionText: {
    color: '#fff',
    fontWeight: '700',
  },
  actionTextSecondary: {
    color: '#111827',
    fontWeight: '700',
  },

  note: {
    marginTop: 12,
    fontSize: 12,
    color: '#6b7280',
  },
  noteDark: {
    color: '#9ca3af',
  },

  footerHint: {
    marginTop: 14,
    textAlign: 'center',
    fontSize: 12,
    color: '#6b7280',
  },
  footerHintDark: {
    color: '#9ca3af',
  },
});
