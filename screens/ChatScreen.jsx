import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Text,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import ChatBubble from '../components/ChatBubble';
import { colors } from '../theme/colors';

const ChatScreen = () => {
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hi! I\'m here to support you. How are you feeling today? 🤍', isUser: false },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const flatListRef = useRef(null);

  const generateBotResponse = (message) => {
    const lower = message.toLowerCase();

    // Crisis detection
    if (lower.includes('suicide') || lower.includes('harm') || lower.includes('die')) {
      return "I'm so concerned about you right now. Please reach out immediately: 988 (US Crisis Line) or Emergency Services. You matter. 🆘";
    }

    // Emotion-based responses
    if (lower.includes('sad') || lower.includes('depressed') || lower.includes('down')) {
      return "I hear you. Sadness is a valid emotion. Would you like to talk more about what's bringing you down?";
    }

    if (lower.includes('anxious') || lower.includes('anxiety') || lower.includes('nervous')) {
      return "Anxiety can be tough. Have you tried the 5-4-3-2-1 grounding technique? Focus on 5 things you see, 4 you touch...";
    }

    if (lower.includes('stressed') || lower.includes('overwhelmed')) {
      return "I'm sorry you're feeling overwhelmed. Let's slow down. A 4-4-4 breathing exercise might help: inhale 4s, hold 4s, exhale 4s.";
    }

    if (lower.includes('lonely') || lower.includes('alone') || lower.includes('isolated')) {
      return "You're not alone in feeling this way. Many people feel lonely, and it's okay. Want to talk about it? 💙";
    }

    if (lower.includes('angry') || lower.includes('frustrated') || lower.includes('mad')) {
      return "Anger is valid. It's okay to feel angry. Would you like to talk about what's making you feel this way?";
    }

    if (lower.includes('happy') || lower.includes('great') || lower.includes('wonderful')) {
      return "That's wonderful! I'm so happy to hear that! What's bringing you joy today? 😊";
    }

    if (lower.includes('thanks') || lower.includes('thank you')) {
      return "You're very welcome! Remember, I'm always here if you need to talk. Take care of yourself. 💙";
    }

    if (lower.match(/^(hi|hello|hey)/)) {
      return "Hello! I'm really glad you're here. What's on your mind today?";
    }

    // Default response
    return "Thank you for sharing. I'm here to listen and support you. Tell me more about how you're feeling.";
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      text: input,
      isUser: true,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput('');
    setTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(input),
        isUser: false,
      };
      setMessages((prev) => [...prev, botResponse]);
      setTyping(false);
    }, 800);
  };

  useEffect(() => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chat with Support Bot 🤍</Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatBubble message={item.text} isUser={item.isUser} />
        )}
        contentContainerStyle={styles.chatList}
        scrollEnabled={true}
      />

      {typing && (
        <View style={styles.typingContainer}>
          <Text style={styles.typingText}>Bot is typing...</Text>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type your thoughts..."
          placeholderTextColor={colors.text}
          multiline
          maxLength={500}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
          <Text style={styles.sendText}>→</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 16,
    paddingTop: 12,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  chatList: {
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  typingContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  typingText: {
    color: colors.primary,
    fontSize: 12,
    fontStyle: 'italic',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    backgroundColor: colors.white,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    maxHeight: 100,
    color: colors.text,
  },
  sendButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginLeft: 10,
    justifyContent: 'center',
  },
  sendText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ChatScreen;
