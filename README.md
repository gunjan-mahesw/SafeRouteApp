# 🛡️ SafeRoute - Personal Safety App

A React Native mobile application designed to enhance personal safety through real-time location sharing and emergency SOS features.

## 📱 Features

### Core Features
- **Live Location Tracking**: View your current location on an interactive map
- **Trusted Contacts**: Add and manage emergency contacts
- **SOS Alert System**: One-tap emergency alert that sends your location to all trusted contacts via SMS
- **Privacy First**: All data stored locally on device
- **User Consent**: Explicit permission management for location and contacts

### Technical Features
- Real-time GPS location tracking
- Google Maps integration
- Local data storage using AsyncStorage
- SMS integration for emergency alerts
- Offline-first architecture

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android) or Xcode (for iOS)

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd SafeRouteApp
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npx expo start
```

4. **Run on device/emulator**
- Press `a` for Android
- Press `i` for iOS
- Scan QR code with Expo Go app

## 📦 Build for Production

### Android APK
```bash
# Using EAS Build (Recommended)
eas build -p android --profile preview

# Or using Expo Classic Build
expo build:android
```

### iOS
```bash
eas build -p ios --profile preview
```

## 🎯 How to Use

### First Launch
1. Open the app
2. Read and accept the consent screen
3. Grant location permissions when prompted

### Adding Trusted Contacts
1. Navigate to "Contacts" tab
2. Enter contact name and phone number
3. Tap "Add Contact"
4. Repeat for all emergency contacts

### Sending SOS Alert
1. Press the red SOS button on the home screen
2. Confirm the alert
3. SMS app will open with pre-filled message containing your location
4. Send to all trusted contacts

## 📊 Sample Data

### Example Contact Structure
```json
{
  "id": "1701234567890",
  "name": "Emergency Contact",
  "phone": "+919876543210"
}
```

### Example Location Data
```json
{
  "coords": {
    "latitude": 12.9716,
    "longitude": 77.5946,
    "accuracy": 5
  },
  "timestamp": 1701234567890
}
```

## 🔒 Privacy & Security

- **Local Storage Only**: All contact and preference data stored locally on device
- **No Cloud Sync**: No data transmitted to external servers
- **On-Demand Location**: Location accessed only when app is active
- **User Control**: Users can delete all data by resetting the app or uninstalling

## 📱 Permissions Required

- **Location (ACCESS_FINE_LOCATION)**: For displaying current location on map
- **SMS (SEND_SMS)**: For sending emergency alerts to trusted contacts

## 🛠️ Technology Stack

- **Framework**: React Native (Expo)
- **Navigation**: React Navigation
- **Maps**: React Native Maps
- **Storage**: AsyncStorage
- **Location**: Expo Location
- **Linking**: Expo Linking

## 📋 App Structure

```
SafeRouteApp/
├── App.js                      # Main navigation container
├── screens/
│   ├── ConsentScreen.js       # Initial consent screen
│   ├── HomeScreen.js          # Map and location display
│   ├── ContactsScreen.js      # Manage trusted contacts
│   ├── SettingsScreen.js      # App settings
│   └── PrivacyPolicyScreen.js # Privacy policy
├── components/
│   └── SOSButton.js           # Emergency SOS button
└── utils/
    └── storage.js             # AsyncStorage helper functions
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] App launches and shows consent screen
- [ ] Consent acceptance navigates to main app
- [ ] Location permission request appears
- [ ] Current location displays on map
- [ ] Can add trusted contacts
- [ ] Can delete contacts
- [ ] SOS button opens SMS with location
- [ ] Privacy policy accessible from settings
- [ ] App reset clears all data

### Test Scenarios
1. **Permission Denied**: App shows error message
2. **No Contacts**: SOS shows warning to add contacts
3. **No Location**: SOS shows error message
4. **Multiple Contacts**: SMS sends to all numbers

## 🐛 Known Limitations

- Requires active GPS for accurate location
- SMS sending requires device network connectivity
- Map display requires internet connection for initial load
- Contact limit depends on device SMS app capabilities

## 🔄 Future Enhancements

- Background location tracking
- Route history
- Safe zones with geofencing
- Voice-activated SOS
- Multi-language support
- Emergency services integration

## 📝 License

This project is developed for educational purposes as part of On-Job Training (OJT).

## 👥 Contact

For questions or support, please contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: December 2025  
**Platform**: Android & iOS