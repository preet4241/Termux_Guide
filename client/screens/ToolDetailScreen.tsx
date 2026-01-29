import React, { useEffect, useState, useCallback } from "react";
import { View, ScrollView, StyleSheet, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useRoute, useNavigation, RouteProp, useFocusEffect } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { HeaderButton } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { CodeBlock } from "@/components/CodeBlock";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getToolById } from "@/data/tools";
import { isToolSaved, saveTool, unsaveTool } from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type RouteProps = RouteProp<RootStackParamList, "ToolDetail">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const categoryIcons: Record<string, keyof typeof Feather.glyphMap> = {
  Development: "code",
  Editors: "edit-3",
  Networking: "globe",
  Media: "film",
  System: "monitor",
};

export default function ToolDetailScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { toolId } = route.params;

  const tool = getToolById(toolId);
  const [isSaved, setIsSaved] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadState();
    }, [toolId])
  );

  const loadState = async () => {
    const saved = await isToolSaved(toolId);
    setIsSaved(saved);
  };

  const handleToggleSave = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    if (isSaved) {
      await unsaveTool(toolId);
    } else {
      await saveTool(toolId);
    }
    setIsSaved(!isSaved);
  };

  useEffect(() => {
    navigation.setOptions({
      headerTitle: tool?.name || "Tool",
      headerRight: () => (
        <HeaderButton onPress={handleToggleSave}>
          <Feather
            name={isSaved ? "bookmark" : "bookmark"}
            size={22}
            color={isSaved ? theme.primary : theme.text}
            style={{ opacity: isSaved ? 1 : 0.7 }}
          />
        </HeaderButton>
      ),
    });
  }, [navigation, tool, isSaved, theme]);

  if (!tool) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <ThemedText>Tool not found</ThemedText>
      </View>
    );
  }

  const iconName = categoryIcons[tool.category] || "box";

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: insets.bottom + Spacing["3xl"],
        paddingHorizontal: Spacing.lg,
      }}
    >
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: theme.primary + "20" }]}>
          <Feather name={iconName} size={32} color={theme.primary} />
        </View>
        <ThemedText style={styles.name}>{tool.name}</ThemedText>
        <View style={[styles.categoryBadge, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText style={[styles.categoryText, { color: theme.textSecondary }]}>
            {tool.category}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
        {tool.description}
      </ThemedText>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Installation</ThemedText>
        <CodeBlock code={tool.installCommand} />
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Usage Examples</ThemedText>
        {tool.usageExamples.map((example, index) => (
          <View key={index} style={styles.exampleContainer}>
            <ThemedText style={[styles.exampleDescription, { color: theme.textSecondary }]}>
              {example.description}
            </ThemedText>
            <CodeBlock code={example.command} showCopy={true} />
          </View>
        ))}
      </View>

      <Button onPress={handleToggleSave} style={styles.actionButton}>
        {isSaved ? "Remove from Saved" : "Save Tool"}
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "500",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },
  exampleContainer: {
    marginBottom: Spacing.md,
  },
  exampleDescription: {
    fontSize: 14,
    marginBottom: Spacing.xs,
  },
  actionButton: {
    marginTop: Spacing.lg,
  },
});
