import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack"; 
import ListScreen from "./screens/ListScreen";
const navigator=createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Personal Info"
            component={ListScreen}
          ></Stack.Screen>
        </Stack.Navigator>
    </NavigationContainer>
  );
} 
