import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

import HomeScreen from "../screens/HomeScreen";
import VedasListScreen from "../screens/VedasListScreen";
import VedaDetailScreen from "../screens/VedaDetailScreen";
import UpanishadsListScreen from "../screens/UpanishadsListScreen";
import UpanishadDetailScreen from "../screens/UpanishadDetailScreen";
import MahavakyasScreen from "../screens/MahavakyasScreen";
import ConceptsScreen from "../screens/ConceptsScreen";
import SchoolsScreen from "../screens/SchoolsScreen";
import DailyLifeScreen from "../screens/DailyLifeScreen";
import YogaPathsScreen from "../screens/YogaPathsScreen";
import ModernRelevanceScreen from "../screens/ModernRelevanceScreen";

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const VedasStack = createNativeStackNavigator();
const UpanishadsStack = createNativeStackNavigator();
const RootStack = createNativeStackNavigator();

const screenOptions = {
  headerStyle: { backgroundColor: colors.maroon },
  headerTintColor: "#FFFFFF",
  headerTitleStyle: { fontWeight: "700" },
};

function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={screenOptions}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ title: "Gnana Nidhi" }} />
    </HomeStack.Navigator>
  );
}

function VedasStackScreen() {
  return (
    <VedasStack.Navigator screenOptions={screenOptions}>
      <VedasStack.Screen name="VedasMain" component={VedasListScreen} options={{ title: "The Vedas" }} />
      <VedasStack.Screen name="VedaDetail" component={VedaDetailScreen} />
    </VedasStack.Navigator>
  );
}

function UpanishadsStackScreen() {
  return (
    <UpanishadsStack.Navigator screenOptions={screenOptions}>
      <UpanishadsStack.Screen
        name="UpanishadsMain"
        component={UpanishadsListScreen}
        options={{ title: "Upanishads" }}
      />
      <UpanishadsStack.Screen name="UpanishadDetail" component={UpanishadDetailScreen} />
    </UpanishadsStack.Navigator>
  );
}

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.maroon,
        tabBarInactiveTintColor: colors.inkSoft,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: "home-outline",
            Vedas: "flame-outline",
            Upanishads: "book-outline",
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStackScreen} />
      <Tab.Screen name="Vedas" component={VedasStackScreen} />
      <Tab.Screen name="Upanishads" component={UpanishadsStackScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={screenOptions}>
        <RootStack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <RootStack.Screen name="Mahavakyas" component={MahavakyasScreen} options={{ title: "The Mahavakyas" }} />
        <RootStack.Screen name="Concepts" component={ConceptsScreen} options={{ title: "Core Concepts" }} />
        <RootStack.Screen name="Schools" component={SchoolsScreen} options={{ title: "Schools of Vedanta" }} />
        <RootStack.Screen name="DailyLife" component={DailyLifeScreen} options={{ title: "Life Wisdom" }} />
        <RootStack.Screen name="YogaPaths" component={YogaPathsScreen} options={{ title: "Yoga Paths" }} />
        <RootStack.Screen
          name="ModernRelevance"
          component={ModernRelevanceScreen}
          options={{ title: "Modern Relevance" }}
        />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
