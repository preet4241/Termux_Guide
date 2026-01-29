import React, { useState, useCallback } from "react";
import { View, FlatList, StyleSheet, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { TutorialCard } from "@/components/TutorialCard";
import { ToolCard } from "@/components/ToolCard";
import { EmptyState } from "@/components/EmptyState";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { tutorials } from "@/data/tutorials";
import { tools } from "@/data/tools";
import { getSavedTutorials, getSavedTools, getCompletedTutorials } from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type Tab = "tutorials" | "tools";

export default function SavedScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const [activeTab, setActiveTab] = useState<Tab>("tutorials");
  const [savedTutorialIds, setSavedTutorialIds] = useState<string[]>([]);
  const [savedToolIds, setSavedToolIds] = useState<string[]>([]);
  const [completedTutorials, setCompletedTutorials] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadSaved();
    }, [])
  );

  const loadSaved = async () => {
    const tutorialIds = await getSavedTutorials();
    const toolIds = await getSavedTools();
    const completed = await getCompletedTutorials();
    setSavedTutorialIds(tutorialIds);
    setSavedToolIds(toolIds);
    setCompletedTutorials(completed);
  };

  const savedTutorials = tutorials.filter((t) => savedTutorialIds.includes(t.id));
  const savedTools = tools.filter((t) => savedToolIds.includes(t.id));

  const handleTabChange = (tab: Tab) => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    setActiveTab(tab);
  };

  const handleTutorialPress = (tutorialId: string) => {
    navigation.navigate("TutorialDetail", { tutorialId });
  };

  const handleToolPress = (toolId: string) => {
    navigation.navigate("ToolDetail", { toolId });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.tabsContainer, { paddingTop: headerHeight + Spacing.lg }]}>
        <View style={[styles.tabs, { backgroundColor: theme.backgroundDefault }]}>
          <Pressable
            onPress={() => handleTabChange("tutorials")}
            style={[
              styles.tab,
              activeTab === "tutorials" && { backgroundColor: theme.primary },
            ]}
          >
            <ThemedText
              style={[
                styles.tabText,
                { color: activeTab === "tutorials" ? theme.buttonText : theme.text },
              ]}
            >
              Tutorials ({savedTutorials.length})
            </ThemedText>
          </Pressable>
          <Pressable
            onPress={() => handleTabChange("tools")}
            style={[
              styles.tab,
              activeTab === "tools" && { backgroundColor: theme.primary },
            ]}
          >
            <ThemedText
              style={[
                styles.tabText,
                { color: activeTab === "tools" ? theme.buttonText : theme.text },
              ]}
            >
              Tools ({savedTools.length})
            </ThemedText>
          </Pressable>
        </View>
      </View>

      {activeTab === "tutorials" ? (
        <FlatList
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingTop: Spacing.lg,
            paddingBottom: tabBarHeight + Spacing.xl,
            paddingHorizontal: Spacing.lg,
            flexGrow: 1,
          }}
          scrollIndicatorInsets={{ bottom: insets.bottom }}
          data={savedTutorials}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TutorialCard
              tutorial={item}
              onPress={() => handleTutorialPress(item.id)}
              isCompleted={completedTutorials.includes(item.id)}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              image={require("../../assets/images/empty-saved.png")}
              title="No saved tutorials"
              description="Bookmark tutorials to access them quickly later."
            />
          }
        />
      ) : (
        <FlatList
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingTop: Spacing.lg,
            paddingBottom: tabBarHeight + Spacing.xl,
            paddingHorizontal: Spacing.lg,
            flexGrow: 1,
          }}
          scrollIndicatorInsets={{ bottom: insets.bottom }}
          data={savedTools}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ToolCard
              tool={item}
              onPress={() => handleToolPress(item.id)}
              isSaved={true}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              image={require("../../assets/images/empty-saved.png")}
              title="No saved tools"
              description="Bookmark tools to access them quickly later."
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabsContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  tabs: {
    flexDirection: "row",
    borderRadius: BorderRadius.sm,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.md,
    alignItems: "center",
    borderRadius: BorderRadius.xs,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
