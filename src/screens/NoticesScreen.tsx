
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

import {getFirestore, collection, onSnapshot} from '@react-native-firebase/firestore';
import {getAuth} from '@react-native-firebase/auth';

type Notice = {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  important: boolean;
};

const NoticesScreen = ({navigation}: any) => {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getAuth().currentUser;

    if (!user) {
      setLoading(false);
      return;
    }

    const db = getFirestore();

    const unsubscribe = onSnapshot(
      collection(db, 'notices'),
      snapshot => {
        const noticeList: Notice[] = snapshot.docs.map(item => ({
          id: item.id,
          ...item.data(),
        })) as Notice[];

        setNotices(noticeList);
        setLoading(false);
      },
      error => {
        console.log('Notices loading error:', error);
        setLoading(false);
        Alert.alert('Error', 'Unable to load announcements.');
      },
    );

    return unsubscribe;
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notices & Announcements</Text>
        <Text style={styles.subtitle}>Stay updated with campus news</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Latest Updates</Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={colors.secondary}
            style={{marginTop: 30}}
          />
        ) : notices.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Announcements Yet</Text>
            <Text style={styles.emptyText}>
              New college announcements will appear here.
            </Text>
          </View>
        ) : (
          notices.map(notice => (
            <TouchableOpacity
              key={notice.id}
              style={styles.noticeCard}
              onPress={() =>
                navigation.navigate('NoticeDetails', {notice})
              }>
              <View style={styles.topRow}>
                <Text style={styles.category}>{notice.category}</Text>
                {notice.important && (
                  <Text style={styles.important}>IMPORTANT</Text>
                )}
              </View>

              <Text style={styles.noticeTitle}>{notice.title}</Text>

              <Text style={styles.description} numberOfLines={2}>
                {notice.description}
              </Text>

              <View style={styles.bottomRow}>
                <Text style={styles.date}>{notice.date}</Text>
                <Text style={styles.readMore}>Read More →</Text>
              </View>
            </TouchableOpacity>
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
  title: {color: colors.white, fontSize: 23, fontWeight: 'bold'},
  subtitle: {color: '#D7E2F5', marginTop: 7},
  content: {padding: 20},
  sectionTitle: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  noticeCard: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  important: {
    color: colors.danger,
    fontSize: 10,
    fontWeight: 'bold',
    backgroundColor: '#FEE2E2',
    padding: 5,
    borderRadius: 5,
  },
  noticeTitle: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
  description: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  date: {color: colors.muted, fontSize: 11},
  readMore: {color: colors.secondary, fontSize: 12, fontWeight: 'bold'},
  emptyContainer: {
    backgroundColor: colors.white,
    padding: 25,
    borderRadius: 14,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.primary,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default NoticesScreen;
