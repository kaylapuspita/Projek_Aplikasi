// components/NoNetworkDisplay.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '../utils/theme';

interface NoNetworkDisplayProps {
  onRefresh: () => void;
  isVisible: boolean;
}

const { height } = Dimensions.get('window');

const NoNetworkDisplay: React.FC<NoNetworkDisplayProps> = ({ onRefresh, isVisible }) => {
  if (!isVisible) {
    return null;
  }

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Ionicons name="cloud-offline-outline" size={80} color={Colors.darkGrey} style={styles.icon} />
        <Text style={styles.title}>Not Connected</Text>
        <Text style={styles.message}>Ups... You are not connected to internet</Text>
        <Text style={styles.message}>Try again</Text>
        <TouchableOpacity style={styles.tryAgainButton} onPress={onRefresh}>
          <Text style={styles.tryAgainButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.xl * 2,
    alignItems: 'center',
    width: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5.46,
    elevation: 9,
  },
  icon: {
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  message: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  tryAgainButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
    marginTop: Spacing.xl,
  },
  tryAgainButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default NoNetworkDisplay;