import React, { useEffect, useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { CategoryCard } from "@/components/CategoryCard";
import { TutorialCard } from "@/components/TutorialCard";
import { ProgressCard } from "@/components/ProgressCard";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { categories, tutorials, getTutorialsByCategory, type Tutorial } from "@/data/tutorials";
import { getCompletedTutorials, getTutorialProgress } from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function TutorialsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const [completedTutorials, setCompletedTutorials] = useState<string[]>([]);
  const [tutorialProgress, setTutorialProgress] = useState<Record<string, { currentStep: number }>>({});
  const [inProgressTutorials, setInProgressTutorials] = useState<Tutorial[]>([]);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const completed = await getCompletedTutorials();
    const progress = await getTutorialProgress();
    setCompletedTutorials(completed);
    setTutorialProgress(progress);

    const inProgress = tutorials.filter(
      (t) => progress[t.id] && !completed.includes(t.id)
    );
    setInProgressTutorials(inProgress);
  };

  const handleCategoryPress = (categoryId: string) => {
    navigation.navigate("CategoryTutorials", { categoryId });
  };

  const handleTutorialPress = (tutorialId: string) => {
    navigation.navigate("TutorialDetail", { tutorialId });
  };

  const renderCategoryPair = ({ item, index }: { item: typeof categories[0]; index: number }) => {
    const nextItem = categories[index + 1];
    if (index % 2 !== 0) return null;

    return (
      <View style={styles.categoryRow}>
        <CategoryCard
          category={item}
          onPress={() => handleCategoryPress(item.id)}
        />
        {nextItem ? (
          <>
            <View style={styles.categoryGap} />
            <CategoryCard
              category={nextItem}
              onPress={() => handleCategoryPress(nextItem.id)}
            />
          </>
        ) : (
          <View style={styles.categoryPlaceholder} />
        )}
      </View>
    );
  };

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
      data={categories.filter((_, i) => i % 2 === 0)}
      keyExtractor={(item) => item.id}
      renderItem={renderCategoryPair}
      ListHeaderComponent={
        <>
          <ProgressCard
            completedCount={completedTutorials.length}
            totalCount={tutorials.length}
          />
          
          {inProgressTutorials.length > 0 ? (
            <>
              <ThemedText style={styles.sectionTitle}>Continue Learning</ThemedText>
              {inProgressTutorials.map((tutorial) => (
                <TutorialCard
                  key={tutorial.id}
                  tutorial={tutorial}
                  onPress={() => handleTutorialPress(tutorial.id)}
                  isCompleted={false}
                  progress={tutorialProgress[tutorial.id]?.currentStep}
                />
              ))}
            </>
          ) : null}

          <ThemedText style={styles.sectionTitle}>Categories</ThemedText>
        </>
      }
    />
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: Spacing.lg,
    marginTop: Spacing.lg,
  },
  categoryRow: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },
  categoryGap: {
    width: Spacing.md,
  },
  categoryPlaceholder: {
    flex: 1,
  },
});
