
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import colors from '../theme/colors';

import {getAuth} from '@react-native-firebase/auth';

import {
  getFirestore,
  doc,
  getDoc,
  updateDoc,
} from '@react-native-firebase/firestore';

const EditProfileScreen = ({navigation}: any) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const user = getAuth().currentUser;

        if (!user) {
          Alert.alert('Session Expired', 'Please log in again.');
          navigation.goBack();
          return;
        }

        const db = getFirestore();
        const snapshot = await getDoc(
          doc(db, 'students', user.uid),
        );

        if (snapshot.exists()) {
          const data = snapshot.data();

          setName(data.name || '');
          setEmail(data.email || user.email || '');
          setRollNo(data.rollNo || '');
          setDepartment(data.department || '');
          setSemester(data.semester || '');
        }
      } catch (error) {
        console.log('Edit profile loading error:', error);
        Alert.alert('Error', 'Unable to load student information.');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigation]);

  const saveProfile = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !rollNo.trim() ||
      !department.trim() ||
      !semester.trim()
    ) {
      Alert.alert('Missing Details', 'Please fill in all fields.');
      return;
    }

    try {
      setSaving(true);

      const user = getAuth().currentUser;

      if (!user) {
        Alert.alert('Session Expired', 'Please log in again.');
        return;
      }

      const db = getFirestore();

      await updateDoc(doc(db, 'students', user.uid), {
        name: name.trim(),
        rollNo: rollNo.trim(),
        department: department.trim(),
        semester: semester.trim(),
      });

      Alert.alert(
        'Profile Updated',
        'Your profile has been updated successfully.',
        [{text: 'OK', onPress: () => navigation.goBack()}],
      );
    } catch (error) {
      console.log('Profile update error:', error);
      Alert.alert('Error', 'Unable to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Edit Profile</Text>
        <Text style={styles.subtitle}>
          Update your student information
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor={colors.muted}
        />

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={[styles.input, styles.readOnlyInput]}
          value={email}
          editable={false}
          placeholder="Email address"
          placeholderTextColor={colors.muted}
        />

        <Text style={styles.label}>Roll Number</Text>
        <TextInput
          style={styles.input}
          value={rollNo}
          onChangeText={setRollNo}
          placeholder="Enter roll number"
          placeholderTextColor={colors.muted}
        />

        <Text style={styles.label}>Department</Text>
        <TextInput
          style={styles.input}
          value={department}
          onChangeText={setDepartment}
          placeholder="Enter department"
          placeholderTextColor={colors.muted}
        />

        <Text style={styles.label}>Semester</Text>
        <TextInput
          style={styles.input}
          value={semester}
          onChangeText={setSemester}
          placeholder="Enter semester"
          placeholderTextColor={colors.muted}
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveProfile}
          disabled={saving}>
          <Text style={styles.saveButtonText}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
          disabled={saving}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    marginTop: 12,
    color: colors.primary,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 25,
    paddingTop: 35,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {color: colors.white, fontSize: 25, fontWeight: 'bold'},
  subtitle: {color: '#D7E2F5', marginTop: 7},
  form: {padding: 22},
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 17,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 11,
    padding: 14,
    fontSize: 14,
    color: colors.text,
  },
  readOnlyInput: {
    backgroundColor: '#E9EEF5',
  },
  saveButton: {
    backgroundColor: colors.secondary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  saveButtonText: {color: colors.white, fontSize: 16, fontWeight: 'bold'},
  cancelButton: {padding: 15, alignItems: 'center', marginTop: 5},
  cancelButtonText: {color: colors.muted, fontWeight: '600'},
});

export default EditProfileScreen;
