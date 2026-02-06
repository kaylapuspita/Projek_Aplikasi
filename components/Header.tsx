// components/Header.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '../utils/theme';
import { useNavigation } from '@react-navigation/native';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showBurgerMenu?: boolean;
  onBackPress?: () => void;
  onBurgerMenuPress?: () => void;
  accent?: string;
}

const Header: React.FC<HeaderProps> = ({
  title = '',
  showBack = false,
  showBurgerMenu = false,
  onBackPress,
  onBurgerMenuPress,
  accent,
}) => {
  const navigation = useNavigation();

  const handleBack = () => {
    if (onBackPress) return onBackPress();
    // safe fallback
    try {
      navigation.goBack();
    } catch {
      // no-op
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: accent || Colors.white }]}>
      <View style={styles.left}>
        {showBack ? (
          <TouchableOpacity onPress={handleBack} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        ) : (
          <View style={styles.iconPlaceholder} />
        )}
      </View>

      <View style={styles.center}>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
      </View>

      <View style={styles.right}>
        {showBurgerMenu ? (
          <TouchableOpacity onPress={onBurgerMenuPress} style={styles.iconButton}>
            <Ionicons name="ellipsis-horizontal" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        ) : (
          <View style={styles.iconPlaceholder} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 12 : Spacing.xl,
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0,
  },
  left: {
    width: 48,
    alignItems: 'flex-start',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  right: {
    width: 48,
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  iconButton: {
    padding: 6,
  },
  iconPlaceholder: {
    width: 24,
    height: 24,
  },
});

export default Header;