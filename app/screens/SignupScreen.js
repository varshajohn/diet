// FILE: app/screens/SignupScreen.js

import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const SignupScreen = ({ navigation }) => (
  <View style={styles.container}>
    <Text style={styles.text}>Signup Screen</Text>
    <Button title="Back to Login" onPress={() => navigation.goBack()} />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 24, marginBottom: 20 },
});

export default SignupScreen;