import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';

const screens = [
  { 
    title: 'Welcome', 
    text: 'This is a safe, judgment-free space where you can express your feelings.',
    emoji: '🤍'
  },
  { 
    title: 'What We Offer', 
    text: 'Chat support, mood tracking, breathing exercises, and crisis resources.',
    emoji: '🌿'
  },
  { 
    title: 'Your Privacy', 
    text: 'Your conversations are private and secure. We prioritize your confidentiality.',
    emoji: '🔒'
  },
];

const OnboardingScreen = ({ navigation }) => {
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < screens.length - 1) {
      setCurrent(current + 1);
    } else {
      navigation.replace('Auth');
    }
  };

  const skip = () => {
    navigation.replace('Auth');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.emoji}>{screens[current].emoji}</Text>
        <Text style={styles.title}>{screens[current].title}</Text>
        <Text style={styles.text}>{screens[current].text}</Text>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={next}>
          <Text style={styles.buttonText}>
            {current === screens.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={skip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dotsContainer}>
        {screens.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, current === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.background,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  emoji: { fontSize: 80, marginBottom: 30 },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: colors.primary, 
    marginBottom: 20,
    textAlign: 'center',
  },
  text: { 
    fontSize: 18, 
    textAlign: 'center',
    color: colors.text,
    lineHeight: 26,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  button: { 
    backgroundColor: colors.primary, 
    padding: 15, 
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { 
    color: 'white', 
    fontSize: 16,
    fontWeight: '600',
  },
  skipText: { 
    marginTop: 15, 
    color: colors.secondary,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.lightGray,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: colors.primary,
    width: 30,
  },
});

export default OnboardingScreen;
