import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const ChatBubble = ({ message, isUser }) => (
  <View style={[styles.bubble, isUser ? styles.userBubble : styles.botBubble]}>
    <Text style={[styles.text, isUser && styles.userText]}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 20,
    marginVertical: 5,
  },
  botBubble: {
    backgroundColor: colors.chatbotBubble,
    alignSelf: 'flex-start',
    marginLeft: 10,
  },
  userBubble: {
    backgroundColor: colors.userBubble,
    alignSelf: 'flex-end',
    marginRight: 10,
  },
  text: {
    fontSize: 16,
    color: colors.text,
  },
  userText: {
    color: 'white',
  },
});

export default ChatBubble;
