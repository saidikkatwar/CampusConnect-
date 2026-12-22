
import React, {useState} from 'react';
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
  collection,
  addDoc,
  serverTimestamp,
} from '@react-native-firebase/firestore';

const AddTaskScreen = ({navigation}: any) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [saving, setSaving] = useState(false);

  const saveTask = async () => {
    if (!title.trim() || !subject.trim() || !dueDate.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter the task title, subject and due date.',
      );
      return;
    }

    try {
      setSaving(true);

      const user = getAuth().currentUser;

      if (!user) {
        Alert.alert('Login Required', 'Please log in again.');
        return;
      }

      const db = getFirestore();

      await addDoc(
        collection(db, 'students', user.uid, 'tasks'),
        {
          title: title.trim(),
          subject: subject.trim(),
          description: description.trim(),
          due: dueDate.trim(),
          priority,
          completed: false,
          createdAt: serverTimestamp(),
        },
      );

      Alert.alert(
        'Task Saved',
        'Your task has been saved successfully.',
        [{text: 'OK', onPress: () => navigation.goBack()}],
      );
    } catch (error) {
      console.log('Save task error:', error);
      Alert.alert('Error', 'Unable to save task. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Add New Task</Text>
        <Text style={styles.subtitle}>Create a task or assignment</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Task Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter task title"
          placeholderTextColor={colors.muted}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Subject *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter subject name"
          placeholderTextColor={colors.muted}
          value={subject}
          onChangeText={setSubject}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter task description"
          placeholderTextColor={colors.muted}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Due Date *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 25 Dec 2026"
          placeholderTextColor={colors.muted}
          value={dueDate}
          onChangeText={setDueDate}
        />

        <Text style={styles.label}>Priority</Text>
        <View style={styles.priorityRow}>
          {['Low', 'Medium', 'High'].map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.priorityButton,
                priority === item && styles.selectedPriority,
              ]}
              onPress={() => setPriority(item)}>
              <Text
                style={[
                  styles.priorityText,
                  priority === item && styles.selectedPriorityText,
                ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveTask}
          disabled={saving}>
          {saving ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.saveButtonText}>Save Task</Text>
          )}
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
  header: {backgroundColor: colors.primary, padding: 25, paddingTop: 35, borderBottomLeftRadius: 24, borderBottomRightRadius: 24},
  title: {color: colors.white, fontSize: 25, fontWeight: 'bold'},
  subtitle: {color: '#D7E2F5', marginTop: 7},
  form: {padding: 22},
  label: {fontSize: 14, fontWeight: '600', color: colors.primary, marginBottom: 8, marginTop: 15},
  input: {backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, borderRadius: 11, padding: 14, fontSize: 14, color: colors.text},
  textArea: {height: 105, textAlignVertical: 'top'},
  priorityRow: {flexDirection: 'row', gap: 10, marginTop: 5},
  priorityButton: {flex: 1, padding: 13, borderRadius: 10, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, alignItems: 'center'},
  selectedPriority: {backgroundColor: colors.primary, borderColor: colors.primary},
  priorityText: {color: colors.primary, fontWeight: '600'},
  selectedPriorityText: {color: colors.white},
  saveButton: {backgroundColor: colors.secondary, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 30},
  saveButtonText: {color: colors.white, fontSize: 16, fontWeight: 'bold'},
  cancelButton: {padding: 15, alignItems: 'center', marginTop: 5},
  cancelButtonText: {color: colors.muted, fontWeight: '600'},
});

export default AddTaskScreen;
