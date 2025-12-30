import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as Font from 'expo-font';

// Screens
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import AuthScreen from './screens/AuthScreen';
import HomeScreen from './screens/HomeScreen';
import ChatScreen from './screens/ChatScreen';
import MoodScreen from './screens/MoodScreen';
import ToolsScreen from './screens/ToolsScreen';
import EmergencyScreen from './screens/EmergencyScreen';

// Theme
import { colors } from './theme/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Main Navigation Stacks
const HomeStack = () => ( <
    Stack.Navigator screenOptions = {
        {
            headerShown: false,
        }
    } >
    <
    Stack.Screen name = "HomeMain"
    component = { HomeScreen }
    /> <
    /Stack.Navigator>
);

const ChatStack = () => ( <
    Stack.Navigator screenOptions = {
        {
            headerShown: false,
        }
    } >
    <
    Stack.Screen name = "ChatMain"
    component = { ChatScreen }
    /> <
    /Stack.Navigator>
);

const MoodStack = () => ( <
    Stack.Navigator screenOptions = {
        {
            headerShown: false,
        }
    } >
    <
    Stack.Screen name = "MoodMain"
    component = { MoodScreen }
    /> <
    /Stack.Navigator>
);

const ToolsStack = () => ( <
    Stack.Navigator screenOptions = {
        {
            headerShown: false,
        }
    } >
    <
    Stack.Screen name = "ToolsMain"
    component = { ToolsScreen }
    /> <
    /Stack.Navigator>
);

const EmergencyStack = () => ( <
    Stack.Navigator screenOptions = {
        {
            headerShown: false,
        }
    } >
    <
    Stack.Screen name = "EmergencyMain"
    component = { EmergencyScreen }
    /> <
    /Stack.Navigator>
);

// Bottom Tab Navigator
const HomeTabs = () => ( <
    Tab.Navigator screenOptions = {
        {
            headerShown: false,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: '#999',
            tabBarStyle: {
                backgroundColor: colors.white,
                borderTopColor: colors.lightGray,
                height: 60,
                paddingTop: 8,
            },
            tabBarLabelStyle: {
                fontSize: 10,
                marginTop: -5,
            },
        }
    } >
    <
    Tab.Screen name = "Home"
    component = { HomeStack }
    options = {
        {
            tabBarLabel: 'Home',
            tabBarIcon: ({ color }) => < Text style = {
                { fontSize: 24, color } } > 🏠 < /Text>,
        }
    }
    /> <
    Tab.Screen name = "Chat"
    component = { ChatStack }
    options = {
        {
            tabBarLabel: 'Chat',
            tabBarIcon: ({ color }) => < Text style = {
                { fontSize: 24, color } } > 💬 < /Text>,
        }
    }
    /> <
    Tab.Screen name = "Mood"
    component = { MoodStack }
    options = {
        {
            tabBarLabel: 'Mood',
            tabBarIcon: ({ color }) => < Text style = {
                { fontSize: 24, color } } > 📊 < /Text>,
        }
    }
    /> <
    Tab.Screen name = "Tools"
    component = { ToolsStack }
    options = {
        {
            tabBarLabel: 'Tools',
            tabBarIcon: ({ color }) => < Text style = {
                { fontSize: 24, color } } > 🛠️ < /Text>,
        }
    }
    /> <
    Tab.Screen name = "Emergency"
    component = { EmergencyStack }
    options = {
        {
            tabBarLabel: 'Help',
            tabBarIcon: ({ color }) => < Text style = {
                { fontSize: 24, color } } > 🚨 < /Text>,
        }
    }
    /> <
    /Tab.Navigator>
);

// Main App Navigator
export default function App() {
    const [fontsLoaded, setFontsLoaded] = React.useState(false);

    useEffect(() => {
        async function loadFonts() {
            try {
                // If you have custom fonts, load them here
                // await Font.loadAsync({
                //   'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
                //   'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
                // });
                setFontsLoaded(true);
            } catch (err) {
                console.error('Error loading fonts:', err);
                setFontsLoaded(true); // Continue anyway
            }
        }
        loadFonts();
    }, []);

    if (!fontsLoaded) {
        return null;
    }

    return ( <
        GestureHandlerRootView style = {
            { flex: 1 } } >
        <
        NavigationContainer >
        <
        Stack.Navigator screenOptions = {
            { headerShown: false } } >
        <
        Stack.Screen name = "Splash"
        component = { SplashScreen }
        /> <
        Stack.Screen name = "Onboarding"
        component = { OnboardingScreen }
        /> <
        Stack.Screen name = "Auth"
        component = { AuthScreen }
        /> <
        Stack.Screen name = "HomeTabs"
        component = { HomeTabs }
        /> <
        /Stack.Navigator> <
        /NavigationContainer> <
        /GestureHandlerRootView>
    );
}

// Import Text for tab icons
import { Text } from 'react-native';