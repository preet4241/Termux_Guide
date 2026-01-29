import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MainTabNavigator from "@/navigation/MainTabNavigator";
import CategoryTutorialsScreen from "@/screens/CategoryTutorialsScreen";
import TutorialDetailScreen from "@/screens/TutorialDetailScreen";
import ToolDetailScreen from "@/screens/ToolDetailScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type RootStackParamList = {
  Main: undefined;
  CategoryTutorials: { categoryId: string };
  TutorialDetail: { tutorialId: string };
  ToolDetail: { toolId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CategoryTutorials"
        component={CategoryTutorialsScreen}
        options={{ headerTitle: "Tutorials" }}
      />
      <Stack.Screen
        name="TutorialDetail"
        component={TutorialDetailScreen}
        options={{ headerTitle: "Tutorial" }}
      />
      <Stack.Screen
        name="ToolDetail"
        component={ToolDetailScreen}
        options={{ headerTitle: "Tool" }}
      />
    </Stack.Navigator>
  );
}
