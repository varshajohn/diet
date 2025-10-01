// FILE: app/screens/HomeScreen.js

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import NutritionSummaryCard from '../components/NutritionSummaryCard';
import { useNavigation } from '@react-navigation/native'; // Import useNavigation

const HomeScreen = () => {
  const navigation = useNavigation(); // Get the navigation object

  const handleCameraScan = () => {
    console.log('Camera Scan Pressed');
    navigation.navigate('Camera'); // Navigate to the Camera screen
  };


  const handleBarcodeScan = () => {
    console.log('Barcode Scan Pressed');
    // Navigate to the barcode scanner screen
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>NutriSnap</Text>
        <Text style={styles.welcomeText}>Welcome, Varsha!</Text>
      </View>

      <NutritionSummaryCard
        calories={850}
        protein={45}
        carbs={120}
        fats={30}
      />

      <View style={styles.actionContainer}>
        <Text style={styles.actionTitle}>Start Tracking Your Meal</Text>
        <TouchableOpacity style={styles.button} onPress={handleCameraScan}>
          <MaterialCommunityIcons name="camera" size={30} color="white" />
          <Text style={styles.buttonText}>Scan with Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleBarcodeScan}>
          <MaterialCommunityIcons name="barcode-scan" size={30} color="white" />
          <Text style={styles.buttonText}>Scan Barcode</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  welcomeText: {
    fontSize: 18,
    color: 'gray',
    marginTop: 5,
  },
  actionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  actionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#444',
    marginBottom: 30,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    width: '80%',
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
  },
});

export default HomeScreen;