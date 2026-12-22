
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import {
  getAuth,
  createUserWithEmailAndPassword,
  signOut,
} from '@react-native-firebase/auth';

import {
  getFirestore,
  doc,
  setDoc,
  serverTimestamp,
} from '@react-native-firebase/firestore';

import colors from '../theme/colors';

type Props = {
  navigation: any;
};

const RegisterScreen = ({navigation}: Props) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (
      !name.trim() ||
      !normalizedEmail ||
      !rollNo.trim() ||
      !department.trim() ||
      !semester.trim() ||
      !password.trim()
    ) {
      Alert.alert('Missing Details', 'Please fill in all fields.');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Weak Password',
        'Password must contain at least 6 characters.',
      );
      return;
    }

    if (!/^\d+$/.test(semester.trim())) {
      Alert.alert('Invalid Semester', 'Please enter a valid semester number.');
      return;
    }

    setLoading(true);

    try {
      const authInstance = getAuth();

      const userCredential = await createUserWithEmailAndPassword(
        authInstance,
        normalizedEmail,
        password,
      );

      const user = userCredential.user;

      const db = getFirestore();

      await setDoc(doc(db, 'students', user.uid), {
        uid: user.uid,
        name: name.trim(),
        email: normalizedEmail,
        rollNo: rollNo.trim(),
        department: department.trim(),
        semester: semester.trim(),
        createdAt: serverTimestamp(),
      });

      await signOut(authInstance);

      Alert.alert(
        'Registration Successful',
        'Your account has been created. You can now log in.',
        [
          {
            text: 'Continue',
            onPress: () => navigation.navigate('Login'),
          },
        ],
      );
    } catch (error: any) {
      console.log('REGISTRATION ERROR:', error);
      console.log('ERROR CODE:', error.code);
      console.log('ERROR MESSAGE:', error.message);

      let message = error.message || 'Something went wrong.';

      if (error.code === 'auth/email-already-in-use') {
        message = 'This email is already registered. Please log in.';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Please enter a valid email address.';
      } else if (error.code === 'auth/weak-password') {
        message = 'Please choose a stronger password.';
      } else if (error.code === 'firestore/permission-denied') {
        message = 'Database permission denied. Please check Firestore rules.';
      }

      Alert.alert('Registration Failed', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.logo}>🎓</Text>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join CampusConnect today</Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        placeholderTextColor={colors.muted}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Email Address</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        placeholderTextColor={colors.muted}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Roll Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter roll number"
        placeholderTextColor={colors.muted}
        value={rollNo}
        onChangeText={setRollNo}
      />

      <Text style={styles.label}>Department</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter department"
        placeholderTextColor={colors.muted}
        value={department}
        onChangeText={setDepartment}
      />

      <Text style={styles.label}>Semester</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter semester"
        placeholderTextColor={colors.muted}
        keyboardType="numeric"
        value={semester}
        onChangeText={setSemester}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Create password"
        placeholderTextColor={colors.muted}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
        disabled={loading}>
        {loading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={styles.buttonText}>Create Account</Text>
        )}
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {padding: 25, paddingBottom: 35},
  logo: {fontSize: 50, textAlign: 'center', marginTop: 20},
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  label: {
    color: colors.primary,
    fontWeight: '600',
    marginTop: 14,
    marginBottom: 7,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 28,
  },
  buttonText: {color: colors.white, fontSize: 16, fontWeight: 'bold'},
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },
  footerText: {color: colors.muted},
  loginText: {color: colors.secondary, fontWeight: 'bold'},
});

export default RegisterScreen;
