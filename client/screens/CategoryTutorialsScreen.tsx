import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { TutorialCard } from "@/components/TutorialCard";
import { EmptyState } from "@/components/EmptyState";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { getTutorialsByCategory, categories } from "@/data/tutorials";
import { getCompletedTutorials, getTutorialProgress } from "@/lib/storage";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type RouteProps = RouteProp<RootStackParamList, "CategoryTutorials">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function CategoryTutorialsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { categoryId } = route.params;

  const [completedTutorials, setCompletedTutorials] = useState<string[]>([]);
  const [tutorialProgress, setTutorialProgress] = useState<Record<string, { currentStep: number }>>({});

  const category = categories.find((c) => c.id === categoryId);
  const tutorials = getTutorialsByCategory(categoryId);

  useEffect(() => {
    navigation.setOptions({
      headerTitle: category?.name || "Tutorials",
    });
    loadProgress();
  }, [category, navigation]);

  const loadProgress = async () => {
    const completed = await getCompletedTutorials();
    const progress = await getTutorialProgress();
    setCompletedTutorials(completed);
    setTutorialProgress(progress);
  };

  const handleTutorialPress = (tutorialId: string) => {
    navigation.navigate("TutorialDetail", { tutorialId });
  };

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Spacing.lg,
        flexGrow: 1,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
      data={tutorials}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TutorialCard
          tutorial={item}
          onPress={() => handleTutorialPress(item.id)}
          isCompleted={completedTutorials.includes(item.id)}
          progress={tutorialProgress[item.id]?.currentStep}
        />
      )}
      ListEmptyComponent={
        <EmptyState
          image={require("../../assets/images/empty-search.png")}
          title="No tutorials yet"
          description="Check back later for new tutorials in this category."
        />
      }
    />
  );
}

const styles = StyleSheet.create({});
