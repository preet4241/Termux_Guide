import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TutorialsScreen from "@/screens/TutorialsScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type TutorialsStackParamList = {
  Tutorials: undefined;
};

const Stack = createNativeStackNavigator<TutorialsStackParamList>();

export default function TutorialsStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Tutorials"
        component={TutorialsScreen}
        options={{
          headerTitle: () => <HeaderTitle title="Termux Tutor" />,
        }}
      />
    </Stack.Navigator>
  );
}
