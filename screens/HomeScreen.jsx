import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  AsyncStorage,
} from 'react-native';
import { colors } from '../theme/colors';
import MoodButton from '../components/MoodButton';

const moods = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '😐', label: 'Okay' },
  { emoji: '😔', label: 'Sad' },
  { emoji: '😡', label: 'Angry' },
  { emoji: '😭', label: 'Overwhelmed' },
];

const HomeScreen = ({ navigation }) => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [userName, setUserName] = useState('Friend');

  useEffect(() => {
    const getUserName = async () => {
      try {
        const name = await AsyncStorage.getItem('userName');
        if (name) setUserName(name);
      } catch (err) {
        console.log(err);
      }
    };
    getUserName();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hi, {userName}! 😊</Text>
        <Text style={styles.subtitle}>How are you feeling today?</Text>
      </View>

      <View style={styles.moodSection}>
        <Text style={styles.moodLabel}>Mood Check-In</Text>
        <View style={styles.moodRow}>
          {moods.map((mood, index) => (
            <MoodButton
              key={index}
              emoji={mood.emoji}
              label={mood.label}
              selected={selectedMood === index}
              onPress={() => setSelectedMood(index)}
            />
          ))}
        </View>
      </View>

      <View style={styles.cardsContainer}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Chat')}
        >
          <Text style={styles.cardEmoji}>🤍</Text>
          <Text style={styles.cardTitle}>Talk to Bot</Text>
          <Text style={styles.cardDesc}>Chat anytime</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Tools')}
        >
          <Text style={styles.cardEmoji}>🫁</Text>
          <Text style={styles.cardTitle}>Breathing</Text>
          <Text style={styles.cardDesc}>Exercise</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Mood')}
        >
          <Text style={styles.cardEmoji}>📊</Text>
          <Text style={styles.cardTitle}>Mood History</Text>
          <Text style={styles.cardDesc}>Track trends</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.emergencyCard]}
          onPress={() => navigation.navigate('Emergency')}
        >
          <Text style={styles.cardEmoji}>🚨</Text>
          <Text style={styles.cardTitle}>Crisis Help</Text>
          <Text style={styles.cardDesc}>24/7 Support</Text>
        </TouchableOpacity>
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
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: colors.primary,
  },
  moodSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  moodLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 10,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  cardsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center',
  },
  emergencyCard: {
    backgroundColor: '#FFE5E5',
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
  },
  cardEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 12,
    color: colors.primary,
  },
});

export default HomeScreen;
