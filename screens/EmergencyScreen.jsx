import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
} from 'react-native';
import { colors } from '../theme/colors';

const EmergencyScreen = () => {
  const callHotline = (number) => {
    Linking.openURL(`tel:${number}`);
  };

  const sendText = (number) => {
    Linking.openURL(`sms:${number}`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Crisis Support</Text>
        <Text style={styles.subtitle}>You matter. Help is available 24/7.</Text>
      </View>

      <TouchableOpacity
        style={styles.sosButton}
        onPress={() => callHotline('988')}
      >
        <Text style={styles.sosText}>🆘 Call 988 (US Crisis Lifeline)</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emergency Hotlines</Text>

        <TouchableOpacity
          style={styles.hotlineCard}
          onPress={() => callHotline('988')}
        >
          <Text style={styles.hotlineEmoji}>📞</Text>
          <View style={styles.hotlineContent}>
            <Text style={styles.hotlineTitle}>988 Suicide & Crisis Lifeline</Text>
            <Text style={styles.hotlineDesc}>US • Free • 24/7 • Confidential</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.hotlineCard}
          onPress={() => callHotline('1800599019')}
        >
          <Text style={styles.hotlineEmoji}>📞</Text>
          <View style={styles.hotlineContent}>
            <Text style={styles.hotlineTitle}>Kiran Lifeline</Text>
            <Text style={styles.hotlineDesc}>India • 1800-599-0019 • 24/7</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.hotlineCard}
          onPress={() => callHotline('9122-2754-6669')}
        >
          <Text style={styles.hotlineEmoji}>📞</Text>
          <View style={styles.hotlineContent}>
            <Text style={styles.hotlineTitle}>AASRA</Text>
            <Text style={styles.hotlineDesc}>India • 91-22-2754-6669 • 24/7</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Grounding Techniques</Text>

        <View style={styles.groundingCard}>
          <Text style={styles.groundingEmoji}>🫁</Text>
          <Text style={styles.groundingTitle}>4-4-4 Breathing</Text>
          <Text style={styles.groundingDesc}>
            Inhale 4s • Hold 4s • Exhale 4s • Repeat 5-10x
          </Text>
        </View>

        <View style={styles.groundingCard}>
          <Text style={styles.groundingEmoji}>🌍</Text>
          <Text style={styles.groundingTitle}>5-4-3-2-1 Grounding</Text>
          <Text style={styles.groundingDesc}>
            5 things you see • 4 you touch • 3 you hear • 2 you smell • 1 you taste
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Important Reminders</Text>
        <View style={styles.reminderBox}>
          <Text style={styles.reminderText}>
            💙 Your life has value. Even when things feel hopeless, this feeling can change.
          </Text>
        </View>
        <View style={styles.reminderBox}>
          <Text style={styles.reminderText}>
            🤝 You don't have to face this alone. Reach out to someone you trust.
          </Text>
        </View>
        <View style={styles.reminderBox}>
          <Text style={styles.reminderText}>
            🏥 If you're in immediate danger, call emergency services (911 in US).
          </Text>
        </View>
      </View>

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          This app is not a substitute for professional mental health care. If you're experiencing a mental health crisis, please reach out to a professional or emergency services immediately.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 30,
    backgroundColor: colors.error,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFE5E5',
  },
  sosButton: {
    backgroundColor: colors.error,
    marginHorizontal: 15,
    marginVertical: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
    shadowColor: colors.error,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  sosText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 25,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  hotlineCard: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  hotlineEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  hotlineContent: {
    flex: 1,
  },
  hotlineTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 3,
  },
  hotlineDesc: {
    fontSize: 12,
    color: colors.primary,
  },
  groundingCard: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    elevation: 1,
  },
  groundingEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  groundingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 5,
  },
  groundingDesc: {
    fontSize: 12,
    color: colors.text,
    lineHeight: 18,
  },
  reminderBox: {
    backgroundColor: '#E3F2FD',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  reminderText: {
    fontSize: 13,
    color: '#1565C0',
    lineHeight: 20,
  },
  disclaimer: {
    marginHorizontal: 15,
    marginBottom: 30,
    padding: 14,
    backgroundColor: '#FFF3CD',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  disclaimerText: {
    fontSize: 12,
    color: '#664D03',
    lineHeight: 18,
    fontWeight: '500',
  },
});

export default EmergencyScreen;
