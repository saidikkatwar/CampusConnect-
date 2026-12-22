
import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import colors from '../theme/colors';

const REQUIRED_ATTENDANCE = 75;

const subjects = [
  {name: 'Mobile App Development', attended: 38, total: 42},
  {name: 'Machine Learning', attended: 35, total: 40},
  {name: 'Cloud Computing', attended: 30, total: 36},
  {name: 'Software Testing', attended: 32, total: 35},
  {name: 'Database Management', attended: 28, total: 32},
];

const AttendanceScreen = () => {
  const totalAttended = subjects.reduce(
    (sum, item) => sum + item.attended, 0,
  );

  const totalClasses = subjects.reduce(
    (sum, item) => sum + item.total, 0,
  );

  const totalMissed = totalClasses - totalAttended;

  const percentage = totalClasses > 0
    ? Math.round((totalAttended / totalClasses) * 100)
    : 0;

  const overallColor = percentage >= REQUIRED_ATTENDANCE
    ? colors.success
    : colors.danger;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Attendance</Text>
        <Text style={styles.subtitle}>
          Track your academic progress
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Overall Attendance</Text>

          <Text style={[styles.percentage, {color: overallColor}]}>
            {percentage}%
          </Text>

          <Text style={[styles.summaryHint, {color: overallColor}]}>
            {percentage >= REQUIRED_ATTENDANCE
              ? 'Good attendance! Keep it up.'
              : 'Warning! Your attendance is below 75%.'}
          </Text>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progress,
                {
                  width: `${percentage}%`,
                  backgroundColor: overallColor,
                },
              ]}
            />
          </View>

          <View style={styles.stats}>
            <View>
              <Text style={styles.statNumber}>{totalAttended}</Text>
              <Text style={styles.statLabel}>Attended</Text>
            </View>

            <View>
              <Text style={styles.statNumber}>{totalMissed}</Text>
              <Text style={styles.statLabel}>Missed</Text>
            </View>

            <View>
              <Text style={styles.statNumber}>{totalClasses}</Text>
              <Text style={styles.statLabel}>Total Classes</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Subject-wise Attendance
        </Text>

        {subjects.map(item => {
          const percent = item.total > 0
            ? Math.round((item.attended / item.total) * 100)
            : 0;

          const barColor = percent >= REQUIRED_ATTENDANCE
            ? colors.success
            : colors.danger;

          return (
            <View key={item.name} style={styles.subjectCard}>
              <View style={styles.subjectHeader}>
                <Text style={styles.subjectName}>
                  {item.name}
                </Text>

                <Text style={[styles.subjectPercent, {color: barColor}]}>
                  {percent}%
                </Text>
              </View>

              <View style={styles.progressBackground}>
                <View
                  style={[
                    styles.progress,
                    {
                      width: `${percent}%`,
                      backgroundColor: barColor,
                    },
                  ]}
                />
              </View>

              <Text style={styles.detail}>
                {item.attended} of {item.total} classes attended
              </Text>

              {percent < REQUIRED_ATTENDANCE && (
                <Text style={styles.warning}>
                  ⚠ Attendance below required 75%
                </Text>
              )}

              {percent >= REQUIRED_ATTENDANCE && (
                <Text style={styles.good}>
                  ✓ Attendance requirement satisfied
                </Text>
              )}
            </View>
          );
        })}

        <Text style={styles.note}>
          Minimum required attendance: 75%
        </Text>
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

  title: {
    color: colors.white,
    fontSize: 25,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#D7E2F5',
    marginTop: 7,
  },

  content: {padding: 20},

  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: 17,
    padding: 22,
    elevation: 3,
  },

  summaryLabel: {color: colors.muted, fontSize: 15},

  percentage: {
    fontSize: 42,
    fontWeight: 'bold',
    marginTop: 8,
  },

  summaryHint: {marginTop: 4},

  progressBackground: {
    height: 9,
    backgroundColor: '#E5EAF2',
    borderRadius: 10,
    marginTop: 15,
    overflow: 'hidden',
  },

  progress: {
    height: '100%',
    borderRadius: 10,
  },

  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 22,
  },

  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },

  statLabel: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 5,
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 27,
    marginBottom: 14,
  },

  subjectCard: {
    backgroundColor: colors.white,
    padding: 17,
    borderRadius: 13,
    marginBottom: 12,
    elevation: 2,
  },

  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  subjectName: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },

  subjectPercent: {fontWeight: 'bold'},

  detail: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 9,
  },

  warning: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 8,
    fontWeight: '600',
  },

  good: {
    color: colors.success,
    fontSize: 12,
    marginTop: 8,
    fontWeight: '600',
  },

  note: {
    textAlign: 'center',
    color: colors.muted,
    marginVertical: 20,
    fontSize: 12,
  },
});

export default AttendanceScreen;
