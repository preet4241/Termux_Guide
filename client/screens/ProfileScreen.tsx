import React, { useState, useCallback } from "react";
import { View, StyleSheet, Image, Pressable, TextInput, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useFocusEffect } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { StatCard } from "@/components/StatCard";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Fonts } from "@/constants/theme";
import { tutorials } from "@/data/tutorials";
import { tools } from "@/data/tools";
import {
  getCompletedTutorials,
  getSavedTools,
  getUserProfile,
  updateUserProfile,
  type UserProfile,
} from "@/lib/storage";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();

  const [profile, setProfile] = useState<UserProfile>({ displayName: "Termux User" });
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [completedCount, setCompletedCount] = useState(0);
  const [savedToolsCount, setSavedToolsCount] = useState(0);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const userProfile = await getUserProfile();
    setProfile(userProfile);
    setEditName(userProfile.displayName);

    const completed = await getCompletedTutorials();
    setCompletedCount(completed.length);

    const savedTools = await getSavedTools();
    setSavedToolsCount(savedTools.length);
  };

  const handleStartEdit = () => {
    setEditName(profile.displayName);
    setIsEditing(true);
  };

  const handleSaveEdit = async () => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    await updateUserProfile({ displayName: editName.trim() || "Termux User" });
    setProfile({ ...profile, displayName: editName.trim() || "Termux User" });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditName(profile.displayName);
    setIsEditing(false);
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <View style={styles.profileSection}>
        <View style={[styles.avatarContainer, { backgroundColor: theme.backgroundDefault }]}>
          <Image
            source={require("../../assets/images/avatar-default.png")}
            style={styles.avatar}
            resizeMode="cover"
          />
        </View>

        {isEditing ? (
          <View style={styles.editContainer}>
            <TextInput
              value={editName}
              onChangeText={setEditName}
              style={[
                styles.nameInput,
                {
                  color: theme.text,
                  backgroundColor: theme.backgroundDefault,
                  fontFamily: Fonts.sans,
                },
              ]}
              placeholder="Enter your name"
              placeholderTextColor={theme.textSecondary}
              autoFocus
            />
            <View style={styles.editActions}>
              <Pressable onPress={handleCancelEdit} style={styles.editButton}>
                <Feather name="x" size={20} color={theme.error} />
              </Pressable>
              <Pressable onPress={handleSaveEdit} style={styles.editButton}>
                <Feather name="check" size={20} color={theme.success} />
              </Pressable>
            </View>
          </View>
        ) : (
          <Pressable onPress={handleStartEdit} style={styles.nameContainer}>
            <ThemedText style={styles.displayName}>{profile.displayName}</ThemedText>
            <Feather name="edit-2" size={16} color={theme.textSecondary} />
          </Pressable>
        )}
      </View>

      <ThemedText style={styles.sectionTitle}>Your Progress</ThemedText>
      <View style={styles.statsRow}>
        <StatCard
          icon="book-open"
          value={completedCount}
          label="Tutorials Completed"
          color={theme.primary}
        />
        <View style={styles.statGap} />
        <StatCard
          icon="download"
          value={savedToolsCount}
          label="Tools Saved"
          color={theme.secondary}
        />
      </View>

      <View style={styles.statsRow}>
        <StatCard
          icon="list"
          value={tutorials.length}
          label="Total Tutorials"
        />
        <View style={styles.statGap} />
        <StatCard
          icon="box"
          value={tools.length}
          label="Total Tools"
        />
      </View>

      <ThemedText style={styles.sectionTitle}>About</ThemedText>
      <View style={[styles.aboutCard, { backgroundColor: theme.backgroundDefault }]}>
        <View style={styles.aboutRow}>
          <Feather name="terminal" size={20} color={theme.primary} />
          <View style={styles.aboutContent}>
            <ThemedText style={styles.aboutTitle}>Termux Tutor</ThemedText>
            <ThemedText style={[styles.aboutDescription, { color: theme.textSecondary }]}>
              Learn Termux commands and discover powerful tools
            </ThemedText>
          </View>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.divider }]} />
        <View style={styles.aboutRow}>
          <Feather name="info" size={20} color={theme.textSecondary} />
          <View style={styles.aboutContent}>
            <ThemedText style={styles.aboutTitle}>Version 1.0.0</ThemedText>
            <ThemedText style={[styles.aboutDescription, { color: theme.textSecondary }]}>
              Built for Termux enthusiasts
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={[styles.tipCard, { backgroundColor: theme.primary + "15" }]}>
        <Feather name="zap" size={24} color={theme.primary} />
        <View style={styles.tipContent}>
          <ThemedText style={[styles.tipTitle, { color: theme.primary }]}>
            Pro Tip
          </ThemedText>
          <ThemedText style={[styles.tipText, { color: theme.text }]}>
            Bookmark tutorials and tools you use frequently for quick access from the Saved tab.
          </ThemedText>
        </View>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  profileSection: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: "hidden",
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  displayName: {
    fontSize: 24,
    fontWeight: "700",
  },
  editContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  nameInput: {
    fontSize: 18,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    minWidth: 180,
    textAlign: "center",
  },
  editActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  editButton: {
    padding: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },
  statGap: {
    width: Spacing.md,
  },
  aboutCard: {
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  aboutRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  aboutContent: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  aboutTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  aboutDescription: {
    fontSize: 14,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  tipCard: {
    flexDirection: "row",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
  },
  tipContent: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
