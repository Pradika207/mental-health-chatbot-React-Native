import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../theme/colors';

const AuthScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const anonymousLogin = async () => {
    try {
      await AsyncStorage.setItem('user', 'anonymous');
      await AsyncStorage.setItem('userName', 'Friend');
      navigation.replace('HomeTabs');
    } catch (err) {
      setError('Failed to login. Try again.');
    }
  };

  const emailLogin = async () => {
    if (!email.trim()) {
      setError('Please enter an email');
      return;
    }
    try {
      await AsyncStorage.setItem('user', email);
      await AsyncStorage.setItem('userName', email.split('@')[0]);
      navigation.replace('HomeTabs');
    } catch (err) {
      setError('Failed to login. Try again.');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.emoji}>🙂</Text>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Choose how you'd like to begin</Text>

      {error && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity style={styles.button} onPress={anonymousLogin}>
        <Text style={styles.buttonText}>🔐 Continue Anonymously</Text>
      </TouchableOpacity>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.line} />
      </View>

      <TextInput
        style={styles.input}
        placeholder="Enter your email (optional)"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setError('');
        }}
        placeholderTextColor={colors.text}
        keyboardType="email-address"
      />

      <TouchableOpacity style={styles.button} onPress={emailLogin}>
        <Text style={styles.buttonText}>📧 Sign in with Email</Text>
      </TouchableOpacity>

      <Text style={styles.disclaimer}>
        Your privacy is our priority. We never share your data.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.background,
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: '100%',
  },
  emoji: { fontSize: 60, marginBottom: 20 },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 30,
  },
  error: {
    color: colors.error,
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: '600',
  },
  button: { 
    backgroundColor: colors.primary, 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15, 
    width: '100%',
  },
  buttonText: { 
    color: 'white', 
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    width: '100%',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.lightGray,
  },
  dividerText: {
    marginHorizontal: 10,
    color: colors.text,
    fontSize: 12,
  },
  input: { 
    borderWidth: 1, 
    borderColor: colors.lightGray,
    padding: 15, 
    width: '100%', 
    marginBottom: 15, 
    borderRadius: 10,
    color: colors.text,
    fontSize: 16,
  },
  disclaimer: {
    fontSize: 12,
    color: colors.text,
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },
});

export default AuthScreen;
