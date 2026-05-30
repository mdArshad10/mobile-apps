import { useAsyncStorage } from "@react-native-async-storage/async-storage";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);
  const [isHomePage, setIsHomePage] = useState(false);
  const { getItem } = useAsyncStorage("isLandingOnPage");

  const readItemFromStorage = async () => {
    const item = await getItem();
    console.log(item);
    setIsHomePage(Boolean(item));
    setIsReady(true);
    await SplashScreen.hideAsync();
  };

  useEffect(() => {
    readItemFromStorage();
  }, []);

  if (!isReady) return null;

  return (
    <>
      <StatusBar style="auto" />
      <Stack initialRouteName={isHomePage ? "home" : "index"}>
        <Stack.Screen
          name="home"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}
