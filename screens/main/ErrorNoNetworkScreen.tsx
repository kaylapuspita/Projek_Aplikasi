// screens/ErrorNoNeworkScreen.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import NoNetworkDisplay from '../../components/NoNetworkDisplay';
import useInternetConnection from '../../hooks/useInternetConnection';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type ErrorNoNetworkScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const ErrorNoNeworkScreen: React.FC<ErrorNoNetworkScreenProps> = ({ navigation }) => {
  const { isConnected, refreshConnection } = useInternetConnection();

  const handleRetry = async () => {
    await refreshConnection();
    if (isConnected) {
      navigation.goBack();
    } else {
      // still offline
    }
  };

  return (
    <View style={styles.container}>
      <NoNetworkDisplay isVisible={isConnected === false} onRefresh={refreshConnection} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default ErrorNoNeworkScreen;