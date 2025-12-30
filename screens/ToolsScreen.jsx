import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import ToolCard from '../components/ToolCard';
import { colors } from '../theme/colors';

const tools = [
  {
    emoji: '🫁',
    title: 'Breathing Exercise',
    description: '4-4-4 technique to calm your mind',
  },
  {
    emoji: '🧘',
    title: 'Grounding (5-4-3-2-1)',
    description: 'Use your senses to stay present',
  },
  {
    emoji: '💭',
    title: 'Thought Reframing',
    description: 'Challenge negative thoughts',
  },
  {
    emoji: '📔',
    title: 'Journaling',
    description: 'Express your feelings in writing',
  },
];

const ToolsScreen = () => {
  const [timerActive, setTimerActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const breathingExercise = () => {
    Alert.alert(
      '4-4-4 Breathing Exercise',
      'Follow these steps:\n\n1. Breathe IN for 4 seconds\n2. HOLD for 4 seconds\n3. Breathe OUT for 4 seconds\n4. Repeat 5-10 times\n\nStart now and focus on your breath. You\'ve got this! 🫁'
    );
  };

  const groundingTechnique = () => {
    Alert.alert(
      '5-4-3-2-1 Grounding Technique',
      'Notice:\n\n5 things you can SEE\n4 things you can TOUCH\n3 things you can HEAR\n2 things you can SMELL\n1 thing you can TASTE\n\nThis brings you back to the present moment. 🌍'
    );
  };

  const thoughtReframing = () => {
    Alert.alert(
      'Thought Reframing',
      'Steps:\n\n1. Identify the negative thought\n2. Question: "Is this really true?"\n3. Find evidence against it\n4. Replace with a balanced thought\n\nExample: "I\'m a failure" → "I\'m learning and growing" 💭'
    );
  };

  const journaling = () => {
    Alert.alert(
      'Journaling Tips',
      '✍️ Write freely without judgment\n\n💭 What triggered this feeling?\n\n🎯 What do you need right now?\n\n💪 What helped before?\n\n📖 There\'s no right way to journal'
    );
  };

  const handleToolPress = (toolName) => {
    switch (toolName) {
      case 'breathing':
        breathingExercise();
        break;
      case 'grounding':
        groundingTechnique();
        break;
      case 'reframing':
        thoughtReframing();
        break;
      case 'journaling':
        journaling();
        break;
      default:
        break;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Coping Tools</Text>
        <Text style={styles.subtitle}>Choose a tool that helps you</Text>
      </View>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleToolPress('breathing')}
      >
        <Text style={styles.cardEmoji}>{tools[0].emoji}</Text>
        <Text style={styles.cardTitle}>{tools[0].title}</Text>
        <Text style={styles.cardDesc}>{tools[0].description}</Text>
        <Text style={styles.cardAction}>Tap to start →</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleToolPress('grounding')}
      >
        <Text style={styles.cardEmoji}>{tools[1].emoji}</Text>
        <Text style={styles.cardTitle}>{tools[1].title}</Text>
        <Text style={styles.cardDesc}>{tools[1].description}</Text>
        <Text style={styles.cardAction}>Tap to start →</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleToolPress('reframing')}
      >
        <Text style={styles.cardEmoji}>{tools[2].emoji}</Text>
        <Text style={styles.cardTitle}>{tools[2].title}</Text>
        <Text style={styles.cardDesc}>{tools[2].description}</Text>
        <Text style={styles.cardAction}>Tap to start →</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleToolPress('journaling')}
      >
        <Text style={styles.cardEmoji}>{tools[3].emoji}</Text>
        <Text style={styles.cardTitle}>{tools[3].title}</Text>
        <Text style={styles.cardDesc}>{tools[3].description}</Text>
        <Text style={styles.cardAction}>Tap to start →</Text>
      </TouchableOpacity>

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          💙 These tools are for self-support. If you're in crisis, please seek professional help immediately.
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
  card: {
    backgroundColor: colors.white,
    marginHorizontal: 15,
    marginBottom: 12,
    padding: 18,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardEmoji: {
    fontSize: 36,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 5,
  },
  cardDesc: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 10,
  },
  cardAction: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: '600',
  },
  disclaimer: {
    marginHorizontal: 15,
    marginVertical: 30,
    padding: 15,
    backgroundColor: '#FFF3CD',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  disclaimerText: {
    fontSize: 13,
    color: '#664D03',
    fontWeight: '500',
    lineHeight: 20,
  },
});

export default ToolsScreen;
