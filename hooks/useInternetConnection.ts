// hooks/useInternetConnection.ts
import { useState, useEffect } from 'react';
import * as Network from 'expo-network';

const useInternetConnection = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const networkState = await Network.getNetworkStateAsync();
        setIsConnected(networkState.isConnected ?? false);
      } catch (e) {
        setIsConnected(false);
      }
    };

    checkConnection();

    const subscription = Network.addNetworkStateListener((networkState) => {
      setIsConnected(networkState.isConnected ?? false);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const refreshConnection = async () => {
    setIsConnected(null);
    try {
      const networkState = await Network.getNetworkStateAsync();
      setIsConnected(networkState.isConnected ?? false);
    } catch (e) {
      setIsConnected(false);
    }
  };

  return { isConnected, refreshConnection };
};

export default useInternetConnection;