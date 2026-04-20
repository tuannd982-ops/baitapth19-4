import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';
import { saveUser } from '../../services/storageService';

export default function SignInScreen() {
  const router = useRouter();

  const handleLogin = async () => {
    try {
      const user = {
        name: "Tuấn Phạm",
        email: "student@nectar.com"
      };

      await saveUser(user);

      router.replace('/(tabs)');
    } catch (error) {
      console.log("Login error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Image 
        source={require('../../assets/signin.png')}
        style={styles.topImage} 
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Get your groceries{'\n'}with nectar</Text>
        
        <TouchableOpacity 
          style={styles.phoneInput} 
          activeOpacity={0.7}
          onPress={() => router.push('/(auth)/number')}
        >
          <Image 
            source={require('../../assets/flag.png')} 
            style={styles.flag} 
          />
          <Text style={styles.phonePrefix}>+880</Text>
          <View style={styles.divider} />
        </TouchableOpacity>

        <Text style={styles.orText}>Or connect with social media</Text>

        {/* Google Login */}
        <TouchableOpacity 
          style={[styles.socialBtn, { backgroundColor: '#5383EC' }]}
          onPress={handleLogin}
        >
          <Ionicons name="logo-google" size={24} color="#fff" style={styles.socialIcon} />
          <Text style={styles.socialText}>Continue with Google</Text>
        </TouchableOpacity>

        {/* Facebook */}
        <TouchableOpacity 
          style={[styles.socialBtn, { backgroundColor: '#4A66AC', marginTop: 15 }]}
        >
          <Ionicons name="logo-facebook" size={24} color="#fff" style={styles.socialIcon} />
          <Text style={styles.socialText}>Continue with Facebook</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Colors.background 
  },
  topImage: { 
    width: '100%', 
    height: 300, 
    resizeMode: 'cover' 
  },
  content: { 
    flex: 1, 
    paddingHorizontal: 25,
    paddingTop: 20 
  },
  title: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: Colors.text, 
    marginBottom: 30,
    lineHeight: 32 
  },
  phoneInput: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderBottomWidth: 1, 
    borderBottomColor: '#E2E2E2', 
    paddingBottom: 10, 
    marginBottom: 40 
  },
  flag: { 
    width: 28, 
    height: 20, 
    marginRight: 15,
    borderRadius: 3
  },
  phonePrefix: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: Colors.text 
  },
  divider: { 
    flex: 1 
  },
  orText: { 
    textAlign: 'center', 
    color: Colors.gray, 
    marginBottom: 35,
    fontSize: 14,
    fontWeight: '600'
  },
  socialBtn: { 
    flexDirection: 'row', 
    padding: 18, 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center',
    position: 'relative'
  },
  socialIcon: { 
    position: 'absolute', 
    left: 25 
  },
  socialText: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: '600' 
  }
});