import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { colors } from '../theme/colors';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🤍</Text>
      <Text style={styles.text}>You're not alone</Text>
      <Text style={styles.subtitle}>Mental Health Companion</Text>
      <Text style={styles.loading}>Loading...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  logo: { fontSize: 80, marginBottom: 20 },
  text: { fontSize: 26, fontWeight: 'bold', color: colors.text, marginBottom: 5 },
  subtitle: { fontSize: 14, color: colors.primary, marginBottom: 30 },
  loading: { fontSize: 14, color: colors.text, marginTop: 20 },
});

export default SplashScreen;
