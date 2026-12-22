
import React from 'react';
import {View, Text, ScrollView, TouchableOpacity, StyleSheet} from 'react-native';
import colors from '../theme/colors';

const NoticeDetailsScreen = ({route, navigation}: any) => {
  const notice = route.params?.notice;

  if (!notice) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Notice not found</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.category}>{notice.category}</Text>
        <Text style={styles.title}>{notice.title}</Text>
        <Text style={styles.date}>Published: {notice.date}</Text>
      </View>

      <View style={styles.content}>
        {notice.important && (
          <View style={styles.importantBox}>
            <Text style={styles.importantText}>IMPORTANT ANNOUNCEMENT</Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>Announcement Details</Text>
        <Text style={styles.description}>{notice.description}</Text>

        <Text style={styles.footer}>
          For further information, contact your respective department.
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Back to Notices</Text>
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
  category: {color: '#93C5FD', fontWeight: 'bold', fontSize: 13},
  title: {color: colors.white, fontSize: 24, fontWeight: 'bold', marginTop: 12},
  date: {color: '#D7E2F5', marginTop: 12, fontSize: 12},
  content: {padding: 22},
  importantBox: {
    backgroundColor: '#FEE2E2',
    padding: 12,
    borderRadius: 9,
    marginBottom: 22,
  },
  importantText: {color: colors.danger, fontWeight: 'bold', fontSize: 12},
  sectionTitle: {fontSize: 19, fontWeight: 'bold', color: colors.primary, marginBottom: 14},
  description: {fontSize: 15, color: colors.muted, lineHeight: 26},
  footer: {fontSize: 13, color: colors.secondary, marginTop: 25, lineHeight: 21},
  backButton: {
    backgroundColor: colors.secondary,
    padding: 15,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 30,
  },
  backButtonText: {color: colors.white, fontWeight: 'bold', fontSize: 15},
  backText: {color: colors.secondary, padding: 20},
});

export default NoticeDetailsScreen;
