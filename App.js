// FILE: App.js (Updated with Logout)

import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './app/navigation/AppNavigator';
import AuthNavigator from './app/navigation/AuthNavigator';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    console.log('User logged in!');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    console.log('User logged out!');
    // In a real app, you would clear any stored user tokens here
    setIsAuthenticated(false);
  };

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        // Pass the logout function down to the main app
        <AppNavigator onLogout={handleLogout} />
      ) : (
        <AuthNavigator onLogin={handleLogin} />
      )}
    </NavigationContainer>
  );
}