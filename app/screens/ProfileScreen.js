// FILE: app/screens/ProfileScreen.js

import React from 'react';
import { useNavigation } from '@react-navigation/native'; // Import this hook

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import InfoRow from '../components/InfoRow';
import TagList from '../components/TagList';

// Mock data - this will eventually come from your database
const user = {
  name: 'Varsha John',
  email: 'varsha@example.com',
  age: 21,
  height: '165 cm',
  weight: '58 kg',
  goal: 'Maintain Weight',
  allergies: ['Peanuts', 'Shellfish', 'Gluten'],
  conditions: ['Lactose Intolerance', 'Diabetes Type 2'],
  avatar: 'https://placekitten.com/200/200', // A placeholder image
};

const ProfileScreen = ({ onLogout }) => { // Remove { navigation } from props
  const navigation = useNavigation(); // Use the hook to get navigation object

  const handleEditProfile = () => {
    console.log('Edit Profile Pressed');
    navigation.navigate('EditProfile'); // Navigate to the EditProfile screen
  };
  const handleLogoutPress = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "OK", onPress: onLogout } // Call the onLogout function
      ]
    );
  };

  return (
     <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <InfoRow icon="cake-variant-outline" label="Age" value={`${user.age} years`} />
          <InfoRow icon="human-male-height" label="Height" value={user.height} />
          <InfoRow icon="weight-kilogram" label="Weight" value={user.weight} />
          <InfoRow icon="flag-checkered" label="Primary Goal" value={user.goal} />
        </View>

        <View style={styles.healthContainer}>
          <TagList title="Allergies" data={user.allergies} />
          <TagList title="Health Conditions" data={user.conditions} />
        </View>
      <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogoutPress}>
            <MaterialCommunityIcons name="logout" size={22} color="#d32f2f" />
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#4CAF50',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#333',
  },
  email: {
    fontSize: 16,
    color: 'gray',
    marginTop: 5,
  },
  editButton: {
    marginTop: 20,
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  editButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  detailsContainer: {
    backgroundColor: 'white',
    marginTop: 10,
    paddingHorizontal: 20,
  },
  healthContainer: {
    backgroundColor: 'white',
    marginTop: 10,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    paddingTop: 20,
    paddingBottom: 5,
  },
logoutContainer: {
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 50, // Add space at the bottom
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffebee', // Light red background
    paddingVertical: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ffcdd2', // Lighter red border
  },
  logoutButtonText: {
    color: '#d32f2f', // Dark red text
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default ProfileScreen;