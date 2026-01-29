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
import { Spacing, BorderRadius, CategoryColors } from "@/constants/theme";
import type { TutorialCategory } from "@/data/tutorials";

interface CategoryCardProps {
  category: TutorialCategory;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);
  const categoryColor = CategoryColors[category.id] || theme.primary;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const getIconName = (): keyof typeof Feather.glyphMap => {
    switch (category.icon) {
      case "terminal":
        return "terminal";
      case "wifi":
        return "wifi";
      case "package":
        return "package";
      case "folder":
        return "folder";
      case "code":
        return "code";
      default:
        return "book-open";
    }
  };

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
      <View style={[styles.iconContainer, { backgroundColor: categoryColor + "20" }]}>
        <Feather name={getIconName()} size={24} color={categoryColor} />
      </View>
      <ThemedText style={styles.title}>{category.name}</ThemedText>
      <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
        {category.description}
      </ThemedText>
      <ThemedText style={[styles.count, { color: categoryColor }]}>
        {category.tutorialCount} tutorials
      </ThemedText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    minHeight: 140,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: Spacing.sm,
  },
  count: {
    fontSize: 12,
    fontWeight: "600",
  },
});
