// FILE: app/screens/EditProfileScreen.js

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Button,
  SafeAreaView,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';

import AppTextInput from '../components/AppTextInput';

const validationSchema = Yup.object().shape({
  name: Yup.string().required().label('Name'),
  age: Yup.number().required().positive().integer().label('Age'),
  height: Yup.string().required().label('Height'),
  weight: Yup.string().required().label('Weight'),
  goal: Yup.string().label('Goal'),
  allergies: Yup.string().label('Allergies'),
  conditions: Yup.string().label('Conditions'),
});

// Mock data to pre-fill the form
const currentUser = {
  name: 'Varsha John',
  age: '21',
  height: '165 cm',
  weight: '58 kg',
  goal: 'Maintain Weight',
  allergies: 'Peanuts, Shellfish, Gluten',
  conditions: 'Lactose Intolerance, Diabetes Type 2',
};

const EditProfileScreen = ({ navigation }) => {
  const handleSave = (values) => {
    console.log('Saving profile:', values);
    // Here, you would send the data to your backend API
    // and then navigate back.
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Formik
          initialValues={{
            name: currentUser.name,
            age: currentUser.age,
            height: currentUser.height,
            weight: currentUser.weight,
            goal: currentUser.goal,
            allergies: currentUser.allergies,
            conditions: currentUser.conditions,
          }}
          onSubmit={handleSave}
          validationSchema={validationSchema}
        >
          {({ handleChange, handleSubmit, values, errors }) => (
            <View style={styles.formContainer}>
              <Text style={styles.label}>Name</Text>
              <AppTextInput
                onChangeText={handleChange('name')}
                value={values.name}
              />
              {errors.name && <Text style={styles.error}>{errors.name}</Text>}

              <Text style={styles.label}>Age</Text>
              <AppTextInput
                onChangeText={handleChange('age')}
                value={values.age}
                keyboardType="numeric"
              />
              {errors.age && <Text style={styles.error}>{errors.age}</Text>}

              <Text style={styles.label}>Height (e.g., 165 cm)</Text>
              <AppTextInput
                onChangeText={handleChange('height')}
                value={values.height}
              />
              {errors.height && <Text style={styles.error}>{errors.height}</Text>}

              <Text style={styles.label}>Weight (e.g., 58 kg)</Text>
              <AppTextInput
                onChangeText={handleChange('weight')}
                value={values.weight}
              />
              {errors.weight && <Text style={styles.error}>{errors.weight}</Text>}

              <Text style={styles.label}>Primary Goal</Text>
              <AppTextInput
                onChangeText={handleChange('goal')}
                value={values.goal}
              />

              <Text style={styles.label}>Allergies (comma-separated)</Text>
              <AppTextInput
                onChangeText={handleChange('allergies')}
                value={values.allergies}
                multiline
              />

              <Text style={styles.label}>Health Conditions (comma-separated)</Text>
              <AppTextInput
                onChangeText={handleChange('conditions')}
                value={values.conditions}
                multiline
              />

              <View style={styles.buttonContainer}>
                <Button title="Save Changes" onPress={handleSubmit} color="#4CAF50" />
              </View>
            </View>
          )}
        </Formik>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  formContainer: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 10,
  },
  error: {
    color: 'red',
    fontSize: 12,
  },
  buttonContainer: {
    marginTop: 30,
  },
});

export default EditProfileScreen;