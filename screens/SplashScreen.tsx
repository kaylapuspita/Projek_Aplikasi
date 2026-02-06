// screens/SplashScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { COLORS, SIZES } from '../utils/theme';

const SplashScreen: React.FC = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      // AppNavigator handles navigation after auth check
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.appName}>BahasaKu</Text>
      <ActivityIndicator size="large" color={COLORS.white} style={styles.loadingIndicator} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: SIZES.margin || 20,
  },
  appName: {
    fontSize: SIZES.h1,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.margin || 20,
  },
  loadingIndicator: {
    marginTop: SIZES.margin || 10,
  },
});

export default SplashScreen;