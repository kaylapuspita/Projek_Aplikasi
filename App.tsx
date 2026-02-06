// App.tsx
import React from 'react';




import AppNavigator from './navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';
import useInternetConnection from './hooks/useInternetConnection';
import NoNetworkDisplay from './components/NoNetworkDisplay';

export default function App() {
  const { isConnected, refreshConnection } = useInternetConnection();

  return (
    <>
      <StatusBar style="dark" />
      <AppNavigator />
      {isConnected === false && (
        <NoNetworkDisplay isVisible={true} onRefresh={refreshConnection} />
      )}
    </>
  );
}