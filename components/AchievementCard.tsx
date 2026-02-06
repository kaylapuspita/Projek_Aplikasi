// components/AchievementCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing } from '../utils/theme';

interface AchievementCardProps {
  name: string;
  description: string;
  iconName: keyof typeof Ionicons.glyphMap;
  progress: number;
  target: number;
  earned: boolean;
}

const AchievementCard: React.FC<AchievementCardProps> = ({
  name,
  description,
  iconName,
  progress,
  target,
  earned,
}) => {
  const progressPercentage = Math.min((progress / target) * 100, 100);

  const getStarRating = (progress: number, target: number) => {
    const stars = [];
    const filledStars = Math.floor((progress / target) * 5);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i < filledStars ? 'star' : 'star-outline'}
          size={20}
          color={Colors.primary}
          style={styles.starIcon}
        />,
      );
    }
    return stars;
  };

  return (
    <View style={styles.card}>
      <View style={styles.iconContainer}>
        <Ionicons name={iconName} size={30} color={Colors.white} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.description}>{description}</Text>
        {earned ? (
          <Text style={styles.earnedText}>Achieved!</Text>
        ) : (
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: `${progressPercentage}%` }]} />
            <Text style={styles.progressText}>
              {progress}/{target}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.ratingContainer}>
        {getStarRating(progress, target)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2.22,
    elevation: 2,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  earnedText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.green,
    marginTop: Spacing.xs,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: Colors.lightGrey,
    borderRadius: 3,
    position: 'relative',
    marginTop: Spacing.xs,
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  progressText: {
    position: 'absolute',
    right: 0,
    top: -15,
    fontSize: 10,
    color: Colors.darkGrey,
  },
  ratingContainer: {
    flexDirection: 'row',
    marginLeft: Spacing.md,
  },
  starIcon: {
    marginHorizontal: 1,
  },
});

export default AchievementCard;