import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ToolsScreen from "@/screens/ToolsScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type ToolsStackParamList = {
  Tools: undefined;
};

const Stack = createNativeStackNavigator<ToolsStackParamList>();

export default function ToolsStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Tools"
        component={ToolsScreen}
        options={{
          headerTitle: "Tools",
        }}
      />
    </Stack.Navigator>
  );
}
