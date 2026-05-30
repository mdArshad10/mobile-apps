import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function HomeLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="[id]/index" options={{ headerShown: false }} />
        <Stack.Screen
          name="create"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </>
  );
}
