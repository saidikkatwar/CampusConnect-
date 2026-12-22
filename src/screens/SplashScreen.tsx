
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import colors from '../theme/colors';

type Props = {
  navigation: any;
};

const SplashScreen = ({navigation}: Props) => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

      <View style={styles.logoContainer}>
        <Text style={styles.logo}>🎓</Text>
        <Text style={styles.title}>CampusConnect</Text>
        <Text style={styles.subtitle}>Your Campus, One Connection</Text>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.description}>
          Manage your academic life in one place.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Login')}>
          <Text style={styles.buttonText}>Get Started →</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>Made for students, with students.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'space-between',
    padding: 25,
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 75,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.white,
  },
  subtitle: {
    fontSize: 15,
    color: '#D7E2F5',
    marginTop: 12,
  },
  bottom: {
    alignItems: 'center',
    paddingBottom: 25,
  },
  description: {
    color: colors.white,
    fontSize: 15,
    marginBottom: 25,
  },
  button: {
    backgroundColor: colors.white,
    width: '100%',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    color: '#D7E2F5',
    fontSize: 12,
    marginTop: 20,
  },
});

export default SplashScreen;
