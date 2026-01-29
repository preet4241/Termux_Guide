import React, { useEffect, useState, useCallback } from "react";
import { View, ScrollView, StyleSheet, Pressable, Image, Platform } from "react-native";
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
import { Spacing, BorderRadius, DifficultyColors, CategoryColors } from "@/constants/theme";
import { getTutorialById } from "@/data/tutorials";
import {
  isTutorialSaved,
  saveTutorial,
  unsaveTutorial,
  updateTutorialProgress,
  markTutorialCompleted,
  getCompletedTutorials,
  getTutorialProgress,
} from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type RouteProps = RouteProp<RootStackParamList, "TutorialDetail">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function TutorialDetailScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { tutorialId } = route.params;

  const tutorial = getTutorialById(tutorialId);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadState();
    }, [tutorialId])
  );

  const loadState = async () => {
    const saved = await isTutorialSaved(tutorialId);
    setIsSaved(saved);

    const completed = await getCompletedTutorials();
    setIsCompleted(completed.includes(tutorialId));

    const progress = await getTutorialProgress();
    if (progress[tutorialId]) {
      setCurrentStep(progress[tutorialId].currentStep);
    }
  };

  const handleToggleSave = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    if (isSaved) {
      await unsaveTutorial(tutorialId);
    } else {
      await saveTutorial(tutorialId);
    }
    setIsSaved(!isSaved);
  };

  useEffect(() => {
    navigation.setOptions({
      headerTitle: tutorial?.title || "Tutorial",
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
  }, [navigation, tutorial, isSaved, theme]);

  const handleNextStep = async () => {
    if (!tutorial) return;

    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    if (currentStep < tutorial.steps.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      await updateTutorialProgress(tutorialId, nextStep);
    } else {
      await markTutorialCompleted(tutorialId);
      setIsCompleted(true);
    }
  };

  if (!tutorial) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <ThemedText>Tutorial not found</ThemedText>
      </View>
    );
  }

  const difficultyColor = DifficultyColors[tutorial.difficulty];
  const categoryColor = CategoryColors[tutorial.category] || theme.primary;
  const step = tutorial.steps[currentStep];
  const progress = ((currentStep + 1) / tutorial.steps.length) * 100;

  if (isCompleted) {
    return (
      <ScrollView
        style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing["3xl"],
          paddingHorizontal: Spacing.lg,
          alignItems: "center",
        }}
      >
        <Image
          source={require("../../assets/images/tutorial-complete.png")}
          style={styles.completeImage}
          resizeMode="contain"
        />
        <ThemedText style={styles.completeTitle}>Tutorial Complete!</ThemedText>
        <ThemedText style={[styles.completeDescription, { color: theme.textSecondary }]}>
          Great job! You've completed "{tutorial.title}". Keep learning to master Termux.
        </ThemedText>
        <Button onPress={() => navigation.goBack()} style={styles.completeButton}>
          Back to Tutorials
        </Button>
      </ScrollView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.backgroundRoot }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + 100,
          paddingHorizontal: Spacing.lg,
        }}
      >
        <View style={styles.header}>
          <ThemedText style={styles.title}>{tutorial.title}</ThemedText>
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
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <ThemedText style={[styles.progressLabel, { color: theme.textSecondary }]}>
              Step {currentStep + 1} of {tutorial.steps.length}
            </ThemedText>
            <ThemedText style={[styles.progressPercent, { color: categoryColor }]}>
              {Math.round(progress)}%
            </ThemedText>
          </View>
          <View style={[styles.progressBar, { backgroundColor: theme.backgroundTertiary }]}>
            <View
              style={[
                styles.progressFill,
                { backgroundColor: categoryColor, width: `${progress}%` },
              ]}
            />
          </View>
        </View>

        <View style={[styles.stepCard, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.stepHeader}>
            <View style={[styles.stepNumber, { backgroundColor: categoryColor }]}>
              <ThemedText style={styles.stepNumberText}>{currentStep + 1}</ThemedText>
            </View>
            <ThemedText style={styles.stepTitle}>{step.title}</ThemedText>
          </View>
          <ThemedText style={[styles.stepDescription, { color: theme.textSecondary }]}>
            {step.description}
          </ThemedText>
          {step.command ? (
            <CodeBlock code={step.command} output={step.output} />
          ) : null}
        </View>

        <View style={styles.stepNavigation}>
          {currentStep > 0 ? (
            <Pressable
              onPress={() => setCurrentStep(currentStep - 1)}
              style={[styles.navButton, { backgroundColor: theme.backgroundDefault }]}
            >
              <Feather name="chevron-left" size={20} color={theme.text} />
              <ThemedText style={styles.navButtonText}>Previous</ThemedText>
            </Pressable>
          ) : (
            <View />
          )}
        </View>
      </ScrollView>

      <View style={[styles.floatingButtonContainer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <Button onPress={handleNextStep} style={styles.floatingButton}>
          {currentStep < tutorial.steps.length - 1 ? "Next Step" : "Complete Tutorial"}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: Spacing.md,
    lineHeight: 30,
  },
  badges: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  progressSection: {
    marginBottom: Spacing.xl,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
  },
  progressLabel: {
    fontSize: 14,
  },
  progressPercent: {
    fontSize: 14,
    fontWeight: "600",
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  stepCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
  },
  stepHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  stepNumberText: {
    color: "#000",
    fontSize: 14,
    fontWeight: "700",
  },
  stepTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600",
  },
  stepDescription: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: Spacing.md,
  },
  stepNavigation: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  navButtonText: {
    fontSize: 14,
    fontWeight: "500",
    marginLeft: Spacing.xs,
  },
  floatingButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  floatingButton: {
    width: "100%",
  },
  completeImage: {
    width: 160,
    height: 160,
    marginBottom: Spacing.xl,
    marginTop: Spacing["3xl"],
  },
  completeTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  completeDescription: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    marginBottom: Spacing["3xl"],
    paddingHorizontal: Spacing.xl,
  },
  completeButton: {
    minWidth: 200,
  },
});
