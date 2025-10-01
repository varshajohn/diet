// FILE: app/screens/DiaryScreen.js

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, SectionList } from 'react-native';
import DiaryEntryCard from '../components/DiaryEntryCard';

// Mock data - this will come from your backend, grouped by date
const diaryData = [
  {
    title: 'Today, October 26',
    data: [
      { id: '1', name: 'Chicken Salad', calories: 350, protein: 30, carbs: 10, fats: 20, time: '1:15 PM', imageUrl: 'https://placekitten.com/200/201' },
      { id: '2', name: 'Apple', calories: 95, protein: 1, carbs: 25, fats: 0, time: '9:30 AM', imageUrl: 'https://placekitten.com/200/202' },
    ],
  },
  {
    title: 'Yesterday, October 25',
    data: [
      { id: '3', name: 'Scanned Pizza Slice', calories: 285, protein: 12, carbs: 36, fats: 10, time: '7:00 PM', imageUrl: 'https://placekitten.com/200/203' },
      { id: '4', name: 'Oats with Berries', calories: 250, protein: 10, carbs: 45, fats: 5, time: '8:00 AM', imageUrl: 'https://placekitten.com/200/204' },
    ],
  },
];

const DiaryScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Diary</Text>
      </View>
      <SectionList
        sections={diaryData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <DiaryEntryCard item={item} />}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        contentContainerStyle={styles.list}
      />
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
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  list: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
});

export default DiaryScreen;