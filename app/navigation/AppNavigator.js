// FILE: app/navigation/AppNavigator.js (Updated)

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import DiaryScreen from '../screens/DiaryScreen';
import ChatScreen from '../screens/ChatScreen';
import ProfileNavigator from './ProfileNavigator';
import CameraScreen from '../screens/CameraScreen'; // Import the new screen

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 1. Create the Tab Navigator component
const TabNavigator = ({ onLogout }) => (
  <Tab.Navigator
    screenOptions={{
      tabBarActiveTintColor: '#4CAF50',
      tabBarInactiveTintColor: 'gray',
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="home" color={color} size={size} />
        ),
      }}
    />
    <Tab.Screen
      name="Diary"
      component={DiaryScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="book-open-variant" color={color} size={size} />
        ),
      }}
    />
    <Tab.Screen
      name="Chat"
      component={ChatScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="robot-happy-outline" color={color} size={size} />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      children={() => <ProfileNavigator onLogout={onLogout} />}
      options={{
        headerShown: false,
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="account" color={color} size={size} />
        ),
      }}
    />
  </Tab.Navigator>
);

// 2. Create the main Stack Navigator that includes the tabs and the modal camera
const AppNavigator = ({ onLogout }) => (
  <Stack.Navigator>
    <Stack.Screen
      name="MainTabs"
      options={{ headerShown: false }}
    >
      {/* Pass the onLogout function down to the TabNavigator */}
      {() => <TabNavigator onLogout={onLogout} />}
    </Stack.Screen>
    <Stack.Screen
      name="Camera"
      component={CameraScreen}
      options={{
        presentation: 'modal', // This makes the screen slide up
        headerShown: false,
      }}
    />
  </Stack.Navigator>
);

export default AppNavigator;