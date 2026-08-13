import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WorkoutDetailsScreen from "./screens/WorkoutDetailsScreen";
import WorkoutListScreen from "./screens/WorkoutListScreen";

export type RootStackParamList = {
  WorkoutList: undefined;

  WorkoutDetails: {
    workout: {
      id: string;
      title: string;
      duration: string;
      calories: string;
      image: string;
    };
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="WorkoutList"
          component={WorkoutListScreen}
          options={{ title: "WORKOUT" }}
        />

        <Stack.Screen
          name="WorkoutDetails"
          component={WorkoutDetailsScreen}
          options={{ title: "Workout Details" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
