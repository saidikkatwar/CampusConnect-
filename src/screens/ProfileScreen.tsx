import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import colors from '../theme/colors';

import {getAuth, signOut} from '@react-native-firebase/auth';

import {
  getFirestore,
  doc,
  getDoc,
} from '@react-native-firebase/firestore';

const ProfileScreen = ({navigation}: any) => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    rollNo: '',
    department: '',
    semester: '',
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const loadProfile = async () => {
    try {
      setLoading(true);

      const authInstance = getAuth();
      const user = authInstance.currentUser;

      if (!user) {
        return;
      }

      const db = getFirestore();

      const snapshot = await getDoc(
        doc(db, 'students', user.uid),
      );

      if (snapshot.exists()) {
        const data = snapshot.data();

        setProfile({
          name: data.name || '',
          email: data.email || user.email || '',
          rollNo: data.rollNo || '',
          department: data.department || '',
          semester: data.semester || '',
        });
      }
    } catch (error) {
      console.log('Profile loading error:', error);
      Alert.alert('Error', 'Unable to load profile information.');
    } finally {
      setLoading(false);
    }
  };

  const unsubscribe = navigation.addListener('focus', loadProfile);

  return unsubscribe;
}, [navigation]);

  const initial = profile.name.trim().charAt(0).toUpperCase() || 'S';

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await signOut(getAuth());

            navigation.getParent()?.reset({
              index: 0,
              routes: [{name: 'Login'}],
            });
          } catch (error) {
            Alert.alert('Error', 'Unable to logout. Please try again.');
          }
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>

        <Text style={styles.name}>
          {loading ? 'Loading...' : profile.name || 'Student'}
        </Text>

        <Text style={styles.subtitle}>
          Student | CampusConnect
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>
          Personal Information
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Full Name</Text>
          <Text style={styles.value}>
            {loading ? 'Loading...' : profile.name || 'Not available'}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Email Address</Text>
          <Text style={styles.value}>
            {loading ? 'Loading...' : profile.email || 'Not available'}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Roll Number</Text>
          <Text style={styles.value}>
            {loading ? 'Loading...' : profile.rollNo || 'Not available'}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Department</Text>
          <Text style={styles.value}>
            {loading ? 'Loading...' : profile.department || 'Not available'}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Semester</Text>
          <Text style={styles.value}>
            {loading ? 'Loading...' : profile.semester || 'Not available'}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('EditProfile')}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.version}>CampusConnect v1.0.0</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  header: {
    backgroundColor: colors.primary,
    padding: 30,
    paddingTop: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },
  avatarText: {fontSize: 38, color: colors.primary, fontWeight: 'bold'},
  name: {fontSize: 23, fontWeight: 'bold', color: colors.white},
  subtitle: {fontSize: 13, color: '#D7E2F5', marginTop: 6},
  content: {padding: 20},
  sectionTitle: {fontSize: 19, fontWeight: 'bold', color: colors.primary, marginBottom: 14},
  infoCard: {backgroundColor: colors.white, padding: 19, borderRadius: 15, elevation: 2},
  label: {fontSize: 12, color: colors.muted},
  value: {fontSize: 15, fontWeight: '600', color: colors.primary, marginTop: 5},
  divider: {height: 1, backgroundColor: colors.border, marginVertical: 14},
  editButton: {backgroundColor: colors.secondary, padding: 15, borderRadius: 11, alignItems: 'center', marginTop: 22},
  editButtonText: {color: colors.white, fontWeight: 'bold', fontSize: 15},
  logoutButton: {backgroundColor: '#FEE2E2', padding: 15, borderRadius: 11, alignItems: 'center', marginTop: 12},
  logoutButtonText: {color: colors.danger, fontWeight: 'bold', fontSize: 15},
  version: {textAlign: 'center', color: colors.muted, fontSize: 11, marginTop: 25, marginBottom: 20},
});

export default ProfileScreen;