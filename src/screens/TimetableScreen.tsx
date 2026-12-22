
import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import colors from '../theme/colors';

type ClassItem = {
  time: string;
  subject: string;
  room: string;
  teacher: string;
};

const TimetableScreen = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const timetable: Record<string, ClassItem[]> = {
    Monday: [
      {time: '09:00 - 10:00', subject: 'Mobile App Development', room: 'Room 204', teacher: 'Prof. Sharma'},
      {time: '10:00 - 11:00', subject: 'Machine Learning', room: 'Lab 302', teacher: 'Prof. Patil'},
      {time: '11:30 - 12:30', subject: 'Cloud Computing', room: 'Room 105', teacher: 'Prof. Deshmukh'},
    ],
    Tuesday: [
      {time: '09:00 - 10:00', subject: 'Software Testing', room: 'Room 201', teacher: 'Prof. Kulkarni'},
      {time: '10:00 - 11:00', subject: 'Database Management', room: 'Lab 301', teacher: 'Prof. Joshi'},
    ],
    Wednesday: [
      {time: '09:00 - 10:00', subject: 'Machine Learning', room: 'Room 302', teacher: 'Prof. Patil'},
      {time: '10:00 - 11:00', subject: 'Mobile App Development', room: 'Lab 204', teacher: 'Prof. Sharma'},
    ],
    Thursday: [
      {time: '09:00 - 10:00', subject: 'Cloud Computing', room: 'Room 105', teacher: 'Prof. Deshmukh'},
      {time: '10:00 - 11:00', subject: 'Software Testing', room: 'Lab 201', teacher: 'Prof. Kulkarni'},
    ],
    Friday: [
      {time: '09:00 - 10:00', subject: 'Database Management', room: 'Lab 301', teacher: 'Prof. Joshi'},
      {time: '10:00 - 11:00', subject: 'Machine Learning', room: 'Room 302', teacher: 'Prof. Patil'},
    ],
    Saturday: [
      {time: '09:00 - 10:00', subject: 'Mobile App Development', room: 'Lab 204', teacher: 'Prof. Sharma'},
      {time: '10:00 - 11:00', subject: 'Project Work', room: 'Lab 305', teacher: 'Project Guide'},
    ],
  };

  const days = Object.keys(timetable);
  const classes = timetable[selectedDay];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Timetable</Text>
        <Text style={styles.subtitle}>Your weekly class schedule</Text>
      </View>

      <View style={styles.days}>
        {days.map(day => (
          <TouchableOpacity
            key={day}
            style={[
              styles.day,
              selectedDay === day && styles.selectedDay,
            ]}
            onPress={() => setSelectedDay(day)}>
            <Text
              style={[
                styles.dayText,
                selectedDay === day && styles.selectedDayText,
              ]}>
              {day.substring(0, 3)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.content}>
        <Text style={styles.dateTitle}>{selectedDay}'s Classes</Text>

        <Text style={styles.classCount}>
          {classes.length} {classes.length === 1 ? 'Class' : 'Classes'} Scheduled
        </Text>

        {classes.map((item, index) => (
          <View key={`${selectedDay}-${index}`} style={styles.classCard}>
            <Text style={styles.time}>{item.time}</Text>

            <Text style={styles.subject}>{item.subject}</Text>

            <View style={styles.details}>
              <Text style={styles.detail}>📍 {item.room}</Text>
              <Text style={styles.detail}>👨‍🏫 {item.teacher}</Text>
            </View>
          </View>
        ))}

        {classes.length === 0 && (
          <Text style={styles.empty}>No classes scheduled.</Text>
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
  title: {color: colors.white, fontSize: 25, fontWeight: 'bold'},
  subtitle: {color: '#D7E2F5', marginTop: 7},
  days: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    paddingVertical: 18,
  },
  day: {
    paddingVertical: 12,
    paddingHorizontal: 11,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  selectedDay: {backgroundColor: colors.primary},
  dayText: {color: colors.primary, fontWeight: '600'},
  selectedDayText: {color: colors.white},
  content: {padding: 20},
  dateTitle: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  classCount: {
    color: colors.muted,
    fontSize: 12,
    marginBottom: 15,
  },
  classCard: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
    elevation: 2,
  },
  time: {color: colors.secondary, fontWeight: 'bold', fontSize: 13},
  subject: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 10,
  },
  details: {marginTop: 7},
  detail: {color: colors.muted, marginTop: 5, fontSize: 13},
  empty: {color: colors.muted, textAlign: 'center', marginTop: 30},
});

export default TimetableScreen;
