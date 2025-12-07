import AsyncStorage from '@react-native-async-storage/async-storage';

// Consent management
export const setConsent = async (value) => {
  try {
    await AsyncStorage.setItem('consent', JSON.stringify(value));
  } catch (e) {
    console.error('Error saving consent:', e);
  }
};

export const getConsent = async () => {
  try {
    const value = await AsyncStorage.getItem('consent');
    return value ? JSON.parse(value) : false;
  } catch (e) {
    console.error('Error reading consent:', e);
    return false;
  }
};

// Contacts management
export const saveContacts = async (contacts) => {
  try {
    await AsyncStorage.setItem('contacts', JSON.stringify(contacts));
  } catch (e) {
    console.error('Error saving contacts:', e);
  }
};

export const getContacts = async () => {
  try {
    const value = await AsyncStorage.getItem('contacts');
    return value ? JSON.parse(value) : [];
  } catch (e) {
    console.error('Error reading contacts:', e);
    return [];
  }
};