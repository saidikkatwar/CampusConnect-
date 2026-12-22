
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

type Task = {
  id: string;
  title: string;
  subject: string;
  description?: string;
  due: string;
  priority: string;
  completed: boolean;
};

const TasksScreen = ({navigation}: any) => {
  const [tasks, setTasks] = useState<Task[]>([]);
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
        const taskList: Task[] = snapshot.docs.map(item => ({
          id: item.id,
          ...item.data(),
        })) as Task[];

        setTasks(taskList);
        setLoading(false);
      },
      error => {
        console.log('Tasks loading error:', error);
        setLoading(false);
        Alert.alert('Error', 'Unable to load your tasks.');
      },
    );

    return unsubscribe;
  }, []);

  const toggleTask = async (id: string, completed: boolean) => {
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
      console.log('Task update error:', error);
      Alert.alert('Error', 'Unable to update task status.');
    }
  };

  const pendingCount = tasks.filter(task => !task.completed).length;
  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tasks & Assignments</Text>
        <Text style={styles.subtitle}>
          Stay organized and meet your deadlines
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.summary}>
          <View>
            <Text style={styles.summaryNumber}>{pendingCount}</Text>
            <Text style={styles.summaryLabel}>Pending</Text>
          </View>
          <View>
            <Text style={styles.summaryNumber}>{completedCount}</Text>
            <Text style={styles.summaryLabel}>Completed</Text>
          </View>
          <View>
            <Text style={styles.summaryNumber}>{tasks.length}</Text>
            <Text style={styles.summaryLabel}>Total Tasks</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Tasks</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddTask')}>
            <Text style={styles.addButtonText}>+ Add Task</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={colors.secondary}
            style={{marginTop: 30}}
          />
        ) : tasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Tasks Yet</Text>
            <Text style={styles.emptyText}>
              Tap + Add Task to create your first assignment.
            </Text>
          </View>
        ) : (
          tasks.map(task => (
            <View key={task.id} style={styles.taskCard}>
              <View style={styles.taskTop}>
                <Text
                  style={[
                    styles.taskTitle,
                    task.completed && styles.completedText,
                  ]}>
                  {task.title}
                </Text>

                <TouchableOpacity
                  onPress={() => toggleTask(task.id, task.completed)}>
                  <Text style={styles.checkButton}>
                    {task.completed ? '☑' : '☐'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.subject}>{task.subject}</Text>

              {task.description ? (
                <Text style={styles.subject}>{task.description}</Text>
              ) : null}

              <View style={styles.taskBottom}>
                <Text style={styles.due}>Due: {task.due}</Text>
                <Text
                  style={[
                    styles.priority,
                    task.priority === 'High'
                      ? styles.high
                      : task.priority === 'Medium'
                      ? styles.medium
                      : styles.low,
                  ]}>
                  {task.priority}
                </Text>
              </View>

              <Text
                style={[
                  styles.status,
                  task.completed && styles.doneStatus,
                ]}>
                {task.completed ? 'Completed' : 'Pending'}
              </Text>
            </View>
          ))
        )}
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
  title: {color: colors.white, fontSize: 24, fontWeight: 'bold'},
  subtitle: {color: '#D7E2F5', marginTop: 7},
  content: {padding: 20},
  summary: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    elevation: 2,
  },
  summaryNumber: {
    fontSize: 23,
    fontWeight: 'bold',
    color: colors.secondary,
    textAlign: 'center',
  },
  summaryLabel: {fontSize: 12, color: colors.muted, marginTop: 5},
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 15,
  },
  sectionTitle: {fontSize: 20, fontWeight: 'bold', color: colors.primary},
  addButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  addButtonText: {color: colors.white, fontWeight: 'bold'},
  taskCard: {
    backgroundColor: colors.white,
    padding: 17,
    borderRadius: 14,
    marginBottom: 13,
    elevation: 2,
  },
  taskTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.primary,
    flex: 1,
    marginRight: 10,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: colors.muted,
  },
  checkButton: {fontSize: 25, color: colors.secondary},
  subject: {color: colors.muted, fontSize: 12, marginTop: 8},
  taskBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 13,
  },
  due: {fontSize: 12, color: colors.muted},
  priority: {
    fontSize: 11,
    fontWeight: 'bold',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  high: {backgroundColor: '#FEE2E2', color: '#DC2626'},
  medium: {backgroundColor: '#FEF3C7', color: '#B45309'},
  low: {backgroundColor: '#DCFCE7', color: '#15803D'},
  status: {
    fontSize: 11,
    color: colors.warning,
    marginTop: 10,
    fontWeight: '600',
  },
  doneStatus: {color: colors.success},
  emptyContainer: {
    backgroundColor: colors.white,
    padding: 25,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.primary,
  },
  emptyText: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default TasksScreen;
