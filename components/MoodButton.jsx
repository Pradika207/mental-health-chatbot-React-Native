import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

const MoodButton = ({ emoji, label, onPress, selected }) => (
  <TouchableOpacity
    style={[styles.button, selected && styles.selected]}
    onPress={onPress}
  >
    <Text style={styles.emoji}>{emoji}</Text>
    <Text style={styles.label}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    padding: 10,
    margin: 5,
    borderRadius: 10,
    backgroundColor: colors.lightGray,
  },
  selected: {
    backgroundColor: colors.primary,
  },
  emoji: { fontSize: 30, marginBottom: 5 },
  label: { fontSize: 12, color: colors.text },
});

export default MoodButton;
