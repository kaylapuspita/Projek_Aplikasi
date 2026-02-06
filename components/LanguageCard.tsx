import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../utils/theme';
import { Language } from '../types/types';

interface LanguageCardProps {
  language?: Language;
  languageName?: string;
  name?: string;
  image?: string;
  thumbnail?: string;
  onPress: () => void;
  variant?: 'small' | 'large' | 'progress' | 'learning' | 'default';
  progress?: number;
  isActiveLearning?: boolean;
  level?: number;
  activeParticipants?: number;
  children?: React.ReactNode;
}

const LanguageCard: React.FC<LanguageCardProps> = ({
  language,
  languageName,
  name,
  image,
  thumbnail,
  onPress,
  variant = 'small',
  progress = 0,
  isActiveLearning = false,
  level,
  activeParticipants,
  children,
}) => {
  const displayName = language?.name || languageName || name || 'Unknown';
  const displayImage = language?.thumbnail || thumbnail || image || language?.image || undefined;

  // Memastikan progress adalah angka valid untuk gaya width
  const validProgress = typeof progress === 'number' ? progress : 0;

  if (variant === 'small') {
    return (
      <TouchableOpacity style={styles.smallCard} onPress={onPress}>
        {displayImage ? (
          <Image source={{ uri: displayImage }} style={styles.smallCardImage} />
        ) : (
          <View style={[styles.smallCardImage, { backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' }]}>
            <Ionicons name="language" size={36} color={COLORS.white} />
          </View>
        )}
        <Text style={styles.smallCardText} numberOfLines={1}>{displayName}</Text>
      </TouchableOpacity>
    );
  }

  if (variant === 'large') {
    // Memastikan isActiveLearning adalah boolean murni
    const backgroundColor = !!isActiveLearning ? COLORS.success : COLORS.secondary;
    const textColor = COLORS.white;

    return (
      <TouchableOpacity style={[styles.largeCard, { backgroundColor }]} onPress={onPress}>
        <View>
          <Text style={[styles.largeCardLanguageName, { color: textColor }]}>{displayName}</Text>
          <Text style={[styles.largeCardLevel, { color: textColor }]}>
            {language?.levels?.[0]?.name || (level ? `Level ${level}` : 'Intro')} Level
          </Text>
          <Text style={[styles.largeCardParticipants, { color: textColor }]}>
            {activeParticipants ? `${activeParticipants}K active participants` : '0K active participants'}
          </Text>
        </View>
        <Ionicons name="play-circle" size={34} color={textColor} />
      </TouchableOpacity>
    );
  }

  if (variant === 'progress' || variant === 'learning' || variant === 'default') {
    return (
      <TouchableOpacity style={styles.progressCard} onPress={onPress}>
        {displayImage ? (
          <Image source={{ uri: displayImage }} style={styles.progressCardImage} />
        ) : (
          <View style={[styles.progressCardImage, { backgroundColor: COLORS.lightGray, justifyContent: 'center', alignItems: 'center' }]}>
            <Ionicons name="language" size={28} color={COLORS.darkGray} />
          </View>
        )}
        <View style={styles.progressCardInfo}>
          <Text style={styles.progressCardName}>{displayName}</Text>
          <View style={styles.progressBarBackground}>
            {/* Perbaikan: Gunakan template string yang lebih aman atau angka murni jika memungkinkan */}
            <View style={[styles.progressBarFill, { width: `${validProgress}%` }]} />
          </View>
          {children}
        </View>
        <Text style={styles.progressCardPercentage}>{validProgress}%</Text>
      </TouchableOpacity>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  // ... (Gunakan styles yang sudah Anda miliki)
  smallCard: { width: SIZES.width / 3 - SIZES.padding * 1.5, margin: SIZES.base, alignItems: 'center', backgroundColor: COLORS.white, borderRadius: SIZES.radius, padding: SIZES.base, elevation: 2 },
  smallCardImage: { width: 80, height: 80, borderRadius: SIZES.base, marginBottom: SIZES.base },
  smallCardText: { ...FONTS.body4, color: COLORS.text, textAlign: 'center' },
  largeCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SIZES.padding, borderRadius: SIZES.radius * 2, marginBottom: SIZES.base * 2, elevation: 3 },
  largeCardLanguageName: { ...FONTS.h2, marginBottom: SIZES.base / 2, fontWeight: '600' },
  largeCardLevel: { ...FONTS.body3, fontWeight: '500', marginBottom: SIZES.base },
  largeCardParticipants: { ...FONTS.body4, color: COLORS.white, opacity: 0.8 },
  progressCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: SIZES.radius * 2, padding: SIZES.padding * 0.75, marginBottom: SIZES.base * 2, elevation: 3 },
  progressCardImage: { width: 60, height: 60, borderRadius: SIZES.base, marginRight: SIZES.base * 2 },
  progressCardInfo: { flex: 1 },
  progressCardName: { ...FONTS.h3, color: COLORS.text, marginBottom: SIZES.base / 2, fontWeight: '600' },
  progressBarBackground: { height: 8, backgroundColor: COLORS.lightGray, borderRadius: SIZES.radius, width: '90%' },
  progressBarFill: { height: '100%', backgroundColor: COLORS.success, borderRadius: SIZES.radius },
  progressCardPercentage: { ...FONTS.body3, fontWeight: 'bold', color: COLORS.success, marginLeft: SIZES.base },
});

export default LanguageCard;