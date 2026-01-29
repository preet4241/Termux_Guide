import React from "react";
import { View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface ProgressCardProps {
  completedCount: number;
  totalCount: number;
}

export function ProgressCard({ completedCount, totalCount }: ProgressCardProps) {
  const { theme } = useTheme();
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: theme.primary + "20" }]}>
          <Feather name="award" size={24} color={theme.primary} />
        </View>
        <View style={styles.stats}>
          <ThemedText style={styles.count}>
            {completedCount}
            <ThemedText style={[styles.total, { color: theme.textSecondary }]}>
              /{totalCount}
            </ThemedText>
          </ThemedText>
          <ThemedText style={[styles.label, { color: theme.textSecondary }]}>
            Tutorials Completed
          </ThemedText>
        </View>
      </View>
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { backgroundColor: theme.backgroundTertiary }]}>
          <View
            style={[
              styles.progressFill,
              { backgroundColor: theme.primary, width: `${progress}%` },
            ]}
          />
        </View>
        <ThemedText style={[styles.progressText, { color: theme.textSecondary }]}>
          {Math.round(progress)}%
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  stats: {
    flex: 1,
  },
  count: {
    fontSize: 28,
    fontWeight: "700",
  },
  total: {
    fontSize: 20,
    fontWeight: "400",
  },
  label: {
    fontSize: 14,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  progressBar: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "600",
    minWidth: 40,
    textAlign: "right",
  },
});
