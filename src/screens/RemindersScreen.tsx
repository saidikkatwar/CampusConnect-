
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import colors from '../theme/colors';

import {getAuth} from '@react-native-firebase/auth';
import {
  getFirestore,
  collection,
  onSnapshot,
  doc,
  updateDoc,
} from '@react-native-firebase/firestore';

type Reminder = {
  id: string;
  title: string;
  due: string;
  time?: string;
  completed: boolean;
};

const RemindersScreen = ({navigation}: any) => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getAuth().currentUser;

    if (!user) {
      setLoading(false);
      return;
    }

    const db = getFirestore();

    const unsubscribe = onSnapshot(
      collection(db, 'students', user.uid, 'tasks'),
      snapshot => {
        const reminderList: Reminder[] = snapshot.docs.map(item => {
          const data = item.data();

          return {
            id: item.id,
            title: data.title || 'Untitled Task',
            due: data.due || 'No due date',
            time: data.time || '',
            completed: data.completed || false,
          };
        });

        setReminders(reminderList);
        setLoading(false);
      },
      error => {
        console.log('Reminders loading error:', error);
        setLoading(false);
        Alert.alert('Error', 'Unable to load reminders.');
      },
    );

    return unsubscribe;
  }, []);

  const toggleReminder = async (id: string, completed: boolean) => {
    try {
      const user = getAuth().currentUser;

      if (!user) {
        return;
      }

      const db = getFirestore();

      await updateDoc(
        doc(db, 'students', user.uid, 'tasks', id),
        {completed: !completed},
      );
    } catch (error) {
      console.log('Reminder update error:', error);
      Alert.alert('Error', 'Unable to update reminder.');
    }
  };

  const upcomingCount = reminders.filter(
    item => !item.completed,
  ).length;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Reminders</Text>
        <Text style={styles.subtitle}>
          Never miss an important deadline
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{upcomingCount}</Text>
          <Text style={styles.summaryLabel}>Upcoming Reminders</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>All Reminders</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddTask')}>
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={colors.secondary}
            style={{marginTop: 30}}
          />
        ) : reminders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Reminders Yet</Text>
            <Text style={styles.emptyText}>
              Add a task to see its deadline here.
            </Text>
          </View>
        ) : (
          reminders.map(item => (
            <View key={item.id} style={styles.reminderCard}>
              <View style={styles.reminderRow}>
                <View style={styles.iconBox}>
                  <Text style={styles.icon}>🔔</Text>
                </View>

                <View style={styles.reminderInfo}>
                  <Text
                    style={[
                      styles.reminderTitle,
                      item.completed && styles.completedText,
                    ]}>
                    {item.title}
                  </Text>
                  <Text style={styles.date}>{item.due}</Text>
                  {item.time ? (
                    <Text style={styles.time}>{item.time}</Text>
                  ) : null}
                </View>

                <TouchableOpacity
                  onPress={() =>
                    toggleReminder(item.id, item.completed)
                  }>
                  <Text style={styles.check}>
                    {item.completed ? '☑' : '☐'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text
                style={[
                  styles.status,
                  item.completed && styles.completedStatus,
                ]}>
                {item.completed ? 'Completed' : 'Upcoming'}
              </Text>
            </View>
          ))
        )}

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('MainTabs')}>
          <Text style={styles.backButtonText}>Back to Dashboard</Text>
        </TouchableOpacity>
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
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {color: colors.white, fontSize: 25, fontWeight: 'bold'},
  subtitle: {color: '#D7E2F5', marginTop: 7},
  content: {padding: 20},
  summaryCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 2,
  },
  summaryNumber: {fontSize: 30, fontWeight: 'bold', color: colors.secondary},
  summaryLabel: {fontSize: 13, color: colors.muted, marginTop: 5},
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 15,
  },
  sectionTitle: {fontSize: 19, fontWeight: 'bold', color: colors.primary},
  addButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 9,
  },
  addButtonText: {color: colors.white, fontWeight: 'bold'},
  reminderCard: {
    backgroundColor: colors.white,
    padding: 17,
    borderRadius: 14,
    marginBottom: 13,
    elevation: 2,
  },
  reminderRow: {flexDirection: 'row', alignItems: 'center'},
  iconBox: {
    width: 42,
    height: 42,
    backgroundColor: colors.lightBlue,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {fontSize: 20},
  reminderInfo: {flex: 1, marginLeft: 12},
  reminderTitle: {fontSize: 14, fontWeight: 'bold', color: colors.primary},
  completedText: {textDecorationLine: 'line-through', color: colors.muted},
  date: {fontSize: 12, color: colors.muted, marginTop: 6},
  time: {fontSize: 12, color: colors.secondary, marginTop: 3},
  check: {fontSize: 25, color: colors.secondary},
  status: {
    fontSize: 11,
    color: colors.warning,
    marginTop: 12,
    fontWeight: 'bold',
  },
  completedStatus: {color: colors.success},
  backButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 15,
  },
  backButtonText: {color: colors.white, fontWeight: 'bold'},
  emptyContainer: {
    backgroundColor: colors.white,
    padding: 25,
    borderRadius: 14,
    alignItems: 'center',
  },
  emptyTitle: {fontSize: 17, fontWeight: 'bold', color: colors.primary},
  emptyText: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default RemindersScreen;
