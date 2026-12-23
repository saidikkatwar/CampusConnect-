
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {getAuth} from '@react-native-firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
} from '@react-native-firebase/firestore';

import colors from '../theme/colors';

const DashboardScreen = ({navigation}: any) => {
  const [studentName, setStudentName] = useState('Student');
  const subjects = [
   {name: 'Mobile App Development', attended: 38, total: 42},
   {name: 'Machine Learning', attended: 35, total: 40},
   {name: 'Cloud Computing', attended: 30, total: 36},
   {name: 'Software Testing', attended: 32, total: 35},
   {name: 'Database Management', attended: 28, total: 32},
  ];

  const totalAttended = subjects.reduce(
    (sum, subject) => sum + subject.attended,
    0,
  );

  const totalClasses = subjects.reduce(
    (sum, subject) => sum + subject.total,
    0,
  );

  const overallAttendance = (
    (totalAttended / totalClasses) * 100
  ).toFixed(1);

  useEffect(() => {
    const loadStudentProfile = async () => {
      try {
        const authInstance = getAuth();
        const user = authInstance.currentUser;

        if (!user) {
          return;
        }

        const db = getFirestore();

        const profileSnapshot = await getDoc(
          doc(db, 'students', user.uid),
        );

        if (profileSnapshot.exists()) {
          const profile = profileSnapshot.data();

          setStudentName(profile.name || 'Student');
        }
      } catch (error) {
        console.log('Dashboard profile error:', error);
      }
    };

    loadStudentProfile();
  }, []);

  const modules = [
    {icon: '📅', title: 'Timetable', screen: 'Timetable'},
    {icon: '📊', title: 'Attendance', screen: 'Attendance'},
    {icon: '📝', title: 'Tasks', screen: 'Tasks'},
    {icon: '📢', title: 'Notices', screen: 'Notices'},
    {icon: '⏰', title: 'Reminders', screen: 'Reminders'},
    {icon: '👤', title: 'Profile', screen: 'Profile'},
  ];

  const initial = studentName.trim().charAt(0).toUpperCase() || 'S';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {studentName} 👋</Text>
        <Text style={styles.subtitle}>Welcome back to CampusConnect</Text>

        <View style={styles.profileCircle}>
          <Text style={styles.profileText}>{initial}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.attendanceCard}>
          <Text style={styles.cardLabel}>Overall Attendance</Text>
          <Text style={styles.percentage}>{overallAttendance}%</Text>
          <Text style={styles.cardHint}>Keep up the great work!</Text>
        </View>

        <Text style={styles.sectionTitle}>Quick Access</Text>

        <View style={styles.grid}>
          {modules.map(item => (
            <TouchableOpacity
              key={item.title}
              style={styles.module}
              onPress={() => navigation.navigate(item.screen)}>
              <Text style={styles.moduleIcon}>{item.icon}</Text>
              <Text style={styles.moduleTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Upcoming Activities</Text>

        <View style={styles.activity}>
          <Text style={styles.activityTitle}>Mobile App Development</Text>
          <Text style={styles.activityDetail}>10:00 AM • Room 204</Text>
        </View>

        <View style={styles.activity}>
          <Text style={styles.activityTitle}>Assignment Submission</Text>
          <Text style={styles.activityDetail}>Due Tomorrow</Text>
        </View>

        <Text style={styles.sectionTitle}>Recent Notices</Text>

        <View style={styles.activity}>
          <Text style={styles.activityTitle}>Examination Schedule Released</Text>
          <Text style={styles.activityDetail}>Academic Department</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  header: {
    backgroundColor: colors.primary,
    padding: 25,
    paddingTop: 35,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  greeting: {color: colors.white, fontSize: 25, fontWeight: 'bold'},
  subtitle: {color: '#D7E2F5', marginTop: 7},
  profileCircle: {
    position: 'absolute',
    right: 25,
    top: 35,
    backgroundColor: colors.white,
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {color: colors.primary, fontSize: 20, fontWeight: 'bold'},
  content: {padding: 20},
  attendanceCard: {
    backgroundColor: colors.white,
    padding: 22,
    borderRadius: 17,
    elevation: 3,
  },
  cardLabel: {color: colors.muted, fontSize: 15},
  percentage: {
    fontSize: 36,
    color: colors.secondary,
    fontWeight: 'bold',
    marginTop: 8,
  },
  cardHint: {color: colors.success, marginTop: 5},
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 25,
    marginBottom: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  module: {
    width: '31.5%',
    backgroundColor: colors.white,
    borderRadius: 15,
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  moduleIcon: {fontSize: 27},
  moduleTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 9,
  },
  activity: {
    backgroundColor: colors.white,
    padding: 17,
    borderRadius: 13,
    marginBottom: 12,
    elevation: 2,
  },
  activityTitle: {fontSize: 14, fontWeight: 'bold', color: colors.primary},
  activityDetail: {fontSize: 12, color: colors.muted, marginTop: 7},
});

export default DashboardScreen;
