import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";


import HomeScreen from "./screens/HomeScreen";
import ProfileScreen from "./screens/ProfileScreen";
import MessageScreen from "./screens/MessageScreen";
import SettingsScreen from "./screens/SettingsScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="home" component={HomeScreen} options={{ title: "Início" }} />
      <Stack.Screen name="perfil" component={ProfileScreen} options={{ title: "Perfil" }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator 
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "homeTab") {
            iconName = focused ?"home" : 'home-outline';
          } else if (route.name === "messagens") {
            iconName = focused ?"chatbubbles" : 'chatbubbles-outline';
          } else if (route.name === "confing") {
            iconName = focused ?"settings" : 'settings-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "tomato",
        tabBarInactiveTintColor: "gray",
      })}
      >
        <Tab.Screen name="homeTab" component={HomeStack} options={{ title: "Início" , headerShown: false}} />
        <Tab.Screen name="messagens" component={MessageScreen} options={{ title: "Mensagens" }} />
        <Tab.Screen name="confing" component={SettingsScreen} options={{ title: "Configurações" }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
