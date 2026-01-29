import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, DifficultyColors, CategoryColors } from "@/constants/theme";
import type { Tutorial } from "@/data/tutorials";

interface TutorialCardProps {
  tutorial: Tutorial;
  onPress: () => void;
  isCompleted?: boolean;
  progress?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function TutorialCard({ tutorial, onPress, isCompleted, progress }: TutorialCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);
  const difficultyColor = DifficultyColors[tutorial.difficulty];
  const categoryColor = CategoryColors[tutorial.category] || theme.primary;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const progressPercent = progress
    ? Math.round((progress / tutorial.steps.length) * 100)
    : 0;

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        { backgroundColor: theme.backgroundDefault },
        animatedStyle,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: difficultyColor + "20" }]}>
            <ThemedText style={[styles.badgeText, { color: difficultyColor }]}>
              {tutorial.difficulty}
            </ThemedText>
          </View>
          <View style={[styles.badge, { backgroundColor: theme.backgroundTertiary }]}>
            <Feather name="clock" size={12} color={theme.textSecondary} />
            <ThemedText style={[styles.badgeText, { color: theme.textSecondary, marginLeft: 4 }]}>
              {tutorial.estimatedTime}
            </ThemedText>
          </View>
        </View>
        {isCompleted ? (
          <View style={[styles.completedBadge, { backgroundColor: theme.success + "20" }]}>
            <Feather name="check-circle" size={16} color={theme.success} />
          </View>
        ) : null}
      </View>

      <ThemedText style={styles.title} numberOfLines={2}>
        {tutorial.title}
      </ThemedText>
      <ThemedText style={[styles.description, { color: theme.textSecondary }]} numberOfLines={2}>
        {tutorial.description}
      </ThemedText>

      {progressPercent > 0 && !isCompleted ? (
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: theme.backgroundTertiary }]}>
            <View
              style={[
                styles.progressFill,
                { backgroundColor: categoryColor, width: `${progressPercent}%` },
              ]}
            />
          </View>
          <ThemedText style={[styles.progressText, { color: theme.textSecondary }]}>
            {progressPercent}%
          </ThemedText>
        </View>
      ) : null}

      <View style={styles.footer}>
        <ThemedText style={[styles.stepsCount, { color: theme.textSecondary }]}>
          {tutorial.steps.length} steps
        </ThemedText>
        <Feather name="chevron-right" size={20} color={theme.textSecondary} />
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  badges: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  completedBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: Spacing.xs,
    lineHeight: 22,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "500",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stepsCount: {
    fontSize: 13,
  },
});
