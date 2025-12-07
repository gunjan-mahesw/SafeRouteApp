// ...existing code...
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  View,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';

export default function SOSButton({ hasLocation, mapsLink, enabled }) {
  const scale = useRef(new Animated.Value(1)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let loop;
    if (enabled && hasLocation) {
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 1,
            duration: 1100,
            useNativeDriver: true,
          }),
          Animated.timing(pulse, {
            toValue: 0,
            duration: 1100,
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
    } else {
      pulse.setValue(0);
    }
    return () => loop && loop.stop();
  }, [enabled, hasLocation, pulse]);

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      friction: 5,
      tension: 160,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
      tension: 160,
    }).start();
  };

  const handlePress = () => {
    if (!enabled) {
      Alert.alert('SOS Disabled', 'Enable SOS in Settings to send alerts.');
      return;
    }
    if (!hasLocation) {
      Alert.alert('Location not ready', 'Waiting for GPS. Try again in a few seconds.');
      return;
    }

    const message = `🚨 SOS ALERT 🚨\nI need help. This is my live location:\n\n${mapsLink}`;
    // Demo: show the constructed message. Replace with real send action.
    Alert.alert('SOS (demo)', message);
  };

  const pulseScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 2.2],
  });
  const pulseOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.18, 0],
  });

  const disabled = !enabled || !hasLocation;

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      {/* pulsating ring behind button when active */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.pulse,
          {
            transform: [{ scale: pulseScale }],
            opacity: pulseOpacity,
          },
        ]}
      />

      <Animated.View style={{ transform: [{ scale }] }}>
        <Pressable
          android_ripple={{ color: 'rgba(255,255,255,0.14)' }}
          onPress={handlePress}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityState={{ disabled }}
          style={[
            styles.button,
            disabled ? styles.buttonDisabled : styles.buttonActive,
          ]}
        >
          <View style={styles.content}>
            <View style={styles.iconWrap}>
              <Text style={styles.icon}>🚨</Text>
            </View>

            <View style={styles.textWrap}>
              <Text style={styles.title}>SOS — Send Emergency Alert</Text>
              <Text style={styles.subtitle}>
                {enabled
                  ? hasLocation
                    ? 'Tap to share your live location with contacts'
                    : 'Acquiring GPS…'
                  : 'Disabled in Settings'}
              </Text>
            </View>

            {!hasLocation && enabled ? (
              <View style={styles.loader}>
                <ActivityIndicator size="small" color="#fff" />
              </View>
            ) : null}
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const BUTTON_SIZE = 78;

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginTop: 22,
    marginHorizontal: 18,
  },
  pulse: {
    position: 'absolute',
    width: BUTTON_SIZE * 2.6,
    height: BUTTON_SIZE * 2.6,
    borderRadius: (BUTTON_SIZE * 2.6) / 2,
    backgroundColor: '#ef4444',
    zIndex: 0,
  },
  button: {
    width: '100%',
    maxWidth: 680,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    zIndex: 1,
    elevation: 6,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
  },
  buttonActive: {
    backgroundColor: '#dc2626',
  },
  buttonDisabled: {
    backgroundColor: '#9ca3af',
    opacity: Platform.OS === 'android' ? 0.98 : 0.9,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  icon: {
    fontSize: 30,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  subtitle: {
    marginTop: 3,
    color: 'rgba(255,255,255,0.92)',
    fontSize: 12,
  },
  loader: {
    width: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
