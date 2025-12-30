import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import MoodButton from '../components/MoodButton';
import { colors } from '../theme/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';

const moods = [
  { emoji: '😊', label: 'Happy', value: 10 },
  { emoji: '😐', label: 'Okay', value: 6 },
  { emoji: '😔', label: 'Sad', value: 3 },
  { emoji: '😡', label: 'Angry', value: 2 },
  { emoji: '😭', label: 'Overwhelmed', value: 1 },
];

const MoodScreen = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodNote, setMoodNote] = useState('');
  const [moodHistory, setMoodHistory] = useState([]);

  useEffect(() => {
    loadMoodHistory();
  }, []);

  const loadMoodHistory = async () => {
    try {
      const saved = await AsyncStorage.getItem('moodHistory');
      if (saved) setMoodHistory(JSON.parse(saved));
    } catch (err) {
      console.log(err);
    }
  };

  const saveMood = async () => {
    if (selectedMood === null) {
      alert('Please select a mood');
      return;
    }

    const newEntry = {
      emoji: moods[selectedMood].emoji,
      label: moods[selectedMood].label,
      value: moods[selectedMood].value,
      note: moodNote,
      timestamp: new Date().toLocaleDateString(),
    };

    const updated = [newEntry, ...moodHistory].slice(0, 30);
    setMoodHistory(updated);

    try {
      await AsyncStorage.setItem('moodHistory', JSON.stringify(updated));
      alert('Mood saved! Keep tracking your emotions. 💙');
      setSelectedMood(null);
      setMoodNote('');
    } catch (err) {
      console.log(err);
    }
  };

  const avgMood =
    moodHistory.length > 0
      ? Math.round(
          moodHistory.reduce((sum, m) => sum + m.value, 0) / moodHistory.length
        )
      : 'N/A';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mood Check-In</Text>
        <Text style={styles.subtitle}>How are you feeling right now?</Text>
      </View>

      <View style={styles.moodSelector}>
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

      <View style={styles.noteContainer}>
        <Text style={styles.noteLabel}>Add a note (optional):</Text>
        <TextInput
          style={styles.noteInput}
          placeholder="What triggered this mood? What helps?"
          value={moodNote}
          onChangeText={setMoodNote}
          multiline
          placeholderTextColor={colors.text}
        />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={saveMood}>
        <Text style={styles.saveText}>Save Mood</Text>
      </TouchableOpacity>

      <View style={styles.historyContainer}>
        <Text style={styles.historyTitle}>Mood History</Text>

        {moodHistory.length === 0 ? (
          <Text style={styles.emptyText}>No mood entries yet. Start tracking! 📊</Text>
        ) : (
          <>
            <View style={styles.statsCard}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Average Mood</Text>
                <Text style={styles.statValue}>{avgMood}/10</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Entries</Text>
                <Text style={styles.statValue}>{moodHistory.length}</Text>
              </View>
            </View>

            {moodHistory.slice(0, 10).map((entry, index) => (
              <View key={index} style={styles.historyItem}>
                <Text style={styles.historyEmoji}>{entry.emoji}</Text>
                <View style={styles.historyContent}>
                  <Text style={styles.historyLabel}>{entry.label}</Text>
                  <Text style={styles.historyDate}>{entry.timestamp}</Text>
                  {entry.note && <Text style={styles.historyNote}>{entry.note}</Text>}
                </View>
              </View>
            ))}
          </>
        )}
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: colors.primary,
  },
  moodSelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 20,
    flexWrap: 'wrap',
  },
  noteContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  noteLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 10,
    padding: 12,
    minHeight: 80,
    color: colors.text,
  },
  saveButton: {
    backgroundColor: colors.secondary,
    marginHorizontal: 20,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  saveText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  historyContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 15,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.primary,
    fontSize: 14,
  },
  statsCard: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    color: colors.text,
    fontSize: 12,
    marginBottom: 5,
  },
  statValue: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: 'bold',
  },
  historyItem: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    elevation: 1,
  },
  historyEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  historyContent: {
    flex: 1,
  },
  historyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  historyDate: {
    fontSize: 12,
    color: colors.primary,
    marginTop: 2,
  },
  historyNote: {
    fontSize: 12,
    color: colors.text,
    marginTop: 4,
    fontStyle: 'italic',
  },
});

export default MoodScreen;
