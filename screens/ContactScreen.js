import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  Platform,
} from 'react-native';

const randomColor = (seed) => {
  const colors = ['#ef4444', '#fb923c', '#f59e0b', '#10b981', '#06b6d4', '#3b82f6', '#8b5cf6'];
  const i = seed.charCodeAt(0) % colors.length;
  return colors[i];
};

export default function ContactScreen() {
  const [contacts, setContacts] = useState([
    { id: '1', name: 'Mom', phone: '9876543210' },
    { id: '2', name: 'Sister', phone: '9876501234' },
  ]);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const addContact = () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert('Invalid', 'Please enter both name and phone number.');
      return;
    }

    setContacts(prev => [
      ...prev,
      { id: Date.now().toString(), name: name.trim(), phone: phone.trim() },
    ]);
    setName('');
    setPhone('');
    Keyboard.dismiss();
  };

  const removeContact = (id) => {
    const item = contacts.find(c => c.id === id);
    Alert.alert(
      'Remove contact',
      `Delete ${item?.name || 'this contact'}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setContacts(prev => prev.filter(c => c.id !== id)),
        },
      ]
    );
  };

  const renderItem = ({ item }) => {
    const initials = item.name
      .split(' ')
      .map(s => s[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <View style={styles.contactItem}>
        <View style={[styles.avatar, { backgroundColor: randomColor(item.name) }]}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{item.name}</Text>
          <Text style={styles.contactPhone}>{item.phone}</Text>
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => removeContact(item.id)}
          accessibilityLabel={`Delete ${item.name}`}
        >
          <Text style={styles.deleteText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Emergency Contacts</Text>
            <Text style={styles.subtitle}>People who will be notified in an emergency</Text>
          </View>
        </View>

        <View style={styles.form}>
          <TextInput
            style={[styles.input, styles.inputLeft]}
            placeholder="Name (e.g. Mom)"
            placeholderTextColor="#9ca3af"
            value={name}
            onChangeText={setName}
            returnKeyType="next"
            onSubmitEditing={() => { /* focus next if using refs */ }}
          />
          <TextInput
            style={[styles.input, styles.inputRight]}
            placeholder="Phone"
            placeholderTextColor="#9ca3af"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            returnKeyType="done"
            onSubmitEditing={addContact}
          />
        </View>

        <TouchableOpacity
          style={[styles.addButton, !(name.trim() && phone.trim()) && styles.addButtonDisabled]}
          onPress={addContact}
          disabled={!(name.trim() && phone.trim())}
        >
          <Text style={styles.addButtonText}>+ Add Contact</Text>
        </TouchableOpacity>

        {contacts.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No contacts yet</Text>
            <Text style={styles.emptyText}>Add emergency contacts so help can reach you quickly.</Text>
          </View>
        ) : (
          <FlatList
            data={contacts}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            style={styles.list}
            contentContainerStyle={{ paddingBottom: 40 }}
          />
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    marginTop: 4,
    color: '#64748b',
    fontSize: 13,
  },

  form: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    borderWidth: 1,
    borderColor: '#e6eef8',
    flex: 1,
    color: '#0f172a',
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 1,
  },
  inputLeft: {
    marginRight: 4,
  },
  inputRight: {
    marginLeft: 4,
  },

  addButton: {
    marginTop: 12,
    backgroundColor: '#ef4444',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#ef4444',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
  },
  addButtonDisabled: {
    backgroundColor: '#fb7185',
    opacity: 0.9,
  },
  addButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },

  list: {
    marginTop: 16,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e6eef8',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 18,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  contactPhone: {
    marginTop: 2,
    color: '#475569',
    fontSize: 13,
  },
  deleteButton: {
    padding: 8,
    borderRadius: 8,
  },
  deleteText: {
    fontSize: 18,
  },

  empty: {
    marginTop: 36,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
  },
  emptyText: {
    marginTop: 8,
    color: '#64748b',
    textAlign: 'center',
    maxWidth: 300,
  },
});
