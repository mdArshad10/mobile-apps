import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import OnboardScreen from "./src/screens/onboard";
import MainTabs from "./src/screens/home";
import restaurantDetail from "./src/screens/restaurantDetail";
import CartScreen from "./src/screens/cart";

import { QueryClientProvider } from "@tanstack/react-query";
import LoginScreen from "./src/screens/login";
import RegisterScreen from "./src/screens/register";
import { StatusBar } from "expo-status-bar";
import { queryClient } from "./src/api/queryClient";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { createDrawerNavigator } from "@react-navigation/drawer";
import ProfileScreen from "./src/screens/Profile";
import OrderScreen from "./src/screens/order";

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <>
      <Stack.Navigator initialRouteName="Onboard">
        <Stack.Screen
          options={{ headerShown: false }}
          name="Onboard"
          component={OnboardScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Login"
          component={LoginScreen}
        />
        <Stack.Screen
          options={{ headerShown: false }}
          name="Register"
          component={RegisterScreen}
        />
        <Stack.Screen
          name="Home"
          options={{ headerShown: false }}
          component={MainTabs}
        />
        <Stack.Screen name="Restaurant" component={restaurantDetail} />
        <Stack.Screen name="Cart" component={CartScreen} />
      </Stack.Navigator>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="light" />
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer>
          <RootStack />
        </NavigationContainer>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}
