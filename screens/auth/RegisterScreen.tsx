import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView } from 'react-native';

const RegisterScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      {/* Bagian Biru Atas */}
      <View style={styles.headerBlue}>
        <SafeAreaView>
          <Image 
            source={require('../../assets/register_illustration.png')} 
            style={styles.illustration} 
            resizeMode="contain" 
          />
        </SafeAreaView>
      </View>

      {/* Bagian Putih Bawah */}
      <View style={styles.contentCard}>
        <Text style={styles.title}>Create Your Profile Now!</Text>
        <Text style={styles.subtitle}>
          Create a profile to save your learning progress and keep learning for free!
        </Text>
        
        <View style={styles.footer}>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.backLink}>Back</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.btnNext} 
            onPress={() => navigation.navigate('RegisterAge')}
          >
            <Text style={styles.btnText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0095FF' 
  },
  headerBlue: { 
    height: '55%', // Sedikit lebih tinggi agar ilustrasi lega
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  illustration: { 
    width: 280, 
    height: 280 
  },
  contentCard: { 
    flex: 1, 
    backgroundColor: '#FFF', 
    borderTopLeftRadius: 50, 
    borderTopRightRadius: 50, 
    padding: 30, 
    alignItems: 'center',
    elevation: 10, // Shadow untuk Android
    shadowColor: '#000', // Shadow untuk iOS
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#1A3365', 
    textAlign: 'center',
    marginTop: 10 
  },
  subtitle: { 
    fontSize: 15, 
    color: '#718096', 
    textAlign: 'center', 
    marginTop: 15,
    lineHeight: 22 
  },
  footer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    width: '100%', 
    marginTop: 'auto', // Menaruh footer di paling bawah kartu putih
    marginBottom: 20 
  },
  backLink: { 
    color: '#0095FF', 
    fontWeight: 'bold', 
    fontSize: 18 
  },
  btnNext: { 
    backgroundColor: '#0095FF', 
    paddingVertical: 15, 
    paddingHorizontal: 45, 
    borderRadius: 30 
  },
  btnText: { 
    color: '#FFF', 
    fontWeight: 'bold', 
    fontSize: 18 
  }
});

export default RegisterScreen;