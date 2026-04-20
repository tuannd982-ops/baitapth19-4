
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { logoutUser } from '../../services/storageService';

export default function EmptyScreen() {
  const router = useRouter();

  useEffect(() => {
    handleLogout();
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser(); // xóa dữ liệu AsyncStorage
      router.replace('/(auth)/sign-in'); // quay về màn login
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  return (
    <View style={styles.container} />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});
