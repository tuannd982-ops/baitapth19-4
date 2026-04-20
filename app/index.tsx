
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { getUser } from '../services/storageService';   // thêm dòng này

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    try {
      const user = await getUser();

      setTimeout(() => {
        if (user) {
          router.replace('/(tabs)');        // đã login → vào home
        } else {
          router.replace('/(auth)/onboarding'); // chưa login → onboarding
        }
      }, 2000);

    } catch (error) {
      console.log("Auto login error:", error);
      router.replace('/(auth)/onboarding');
    }
  };

  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/logo.png')}
        style={styles.logoImage}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoImage: {
    width: 200,
    height: 100,
    marginBottom: 20,
  },
});