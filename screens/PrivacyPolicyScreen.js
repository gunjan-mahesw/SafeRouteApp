import React from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';

export default function PrivacyPolicyScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Privacy Policy</Text>
        <Text style={styles.date}>Last updated: December 6, 2025</Text>

        <Text style={styles.heading}>1. Introduction</Text>
        <Text style={styles.text}>
          SafeRoute is committed to protecting your privacy. This Privacy Policy explains how we handle your information when you use our safety application.
        </Text>

        <Text style={styles.heading}>2. Data Collection</Text>
        <Text style={styles.text}>
          We collect only the following information:
        </Text>
        <Text style={styles.text}>
          • Location Data: Your current GPS coordinates when you use the app or trigger an SOS alert.{'\n'}
          • Contact Information: Names and phone numbers of your trusted contacts that you manually add to the app.
        </Text>

        <Text style={styles.heading}>3. How We Use Your Data</Text>
        <Text style={styles.text}>
          Your data is used exclusively for:
        </Text>
        <Text style={styles.text}>
          • Displaying your location on the map{'\n'}
          • Sending your location to trusted contacts during emergencies{'\n'}
          • All data is stored locally on your device only
        </Text>

        <Text style={styles.heading}>4. Data Storage</Text>
        <Text style={styles.text}>
          All your information (contacts and preferences) is stored locally on your device using AsyncStorage. We do not transmit, store, or have access to your data on any remote servers.
        </Text>

        <Text style={styles.heading}>5. Third-Party Services</Text>
        <Text style={styles.text}>
          We use:
        </Text>
        <Text style={styles.text}>
          • Google Maps API: For displaying maps and location{'\n'}
          • Device SMS: For sending emergency messages{'\n'}
          These services have their own privacy policies.
        </Text>

        <Text style={styles.heading}>6. Data Sharing</Text>
        <Text style={styles.text}>
          We do not share, sell, or distribute your data to any third parties. Your location is only shared with your trusted contacts when you explicitly trigger an SOS alert.
        </Text>

        <Text style={styles.heading}>7. Data Security</Text>
        <Text style={styles.text}>
          Since all data is stored locally on your device, the security of your data depends on your device's security measures. We recommend using device encryption and strong passwords.
        </Text>

        <Text style={styles.heading}>8. Your Rights</Text>
        <Text style={styles.text}>
          You have the right to:
        </Text>
        <Text style={styles.text}>
          • Delete all your data by uninstalling the app{'\n'}
          • Reset the app from Settings{'\n'}
          • Remove any trusted contacts at any time
        </Text>

        <Text style={styles.heading}>9. Children's Privacy</Text>
        <Text style={styles.text}>
          This app is not intended for users under 13 years of age. We do not knowingly collect data from children.
        </Text>

        <Text style={styles.heading}>10. Changes to This Policy</Text>
        <Text style={styles.text}>
          We may update this Privacy Policy from time to time. Any changes will be posted in the app.
        </Text>

        <Text style={styles.heading}>11. Contact Us</Text>
        <Text style={styles.text}>
          If you have questions about this Privacy Policy, please contact us through the app's feedback feature.
        </Text>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By using SafeRoute, you agree to this Privacy Policy.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 24,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 20,
    marginBottom: 12,
  },
  text: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 22,
    marginBottom: 12,
  },
  footer: {
    marginTop: 40,
    marginBottom: 40,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  footerText: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});