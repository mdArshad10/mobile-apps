import Headers from "@/components/headers";
import { theme } from "@/styles";
import { TabList, TabSlot, TabTrigger, Tabs } from "expo-router/ui";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { Pressable, type PressableProps, Text, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

interface TabButtonProps extends PressableProps {
  label: string;
  iconName: SymbolViewProps["name"];
  isFocused?: boolean;
}

export function TabButton({
  iconName,
  label,
  isFocused,
  ...props
}: TabButtonProps) {
  return (
    <Pressable
      {...props}
      style={[
        {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "column",
          gap: 5,
          flex: 1,
          padding: 10,
        },
        isFocused ? { backgroundColor: "white" } : undefined,
      ]}
    >
      <View>
        <SymbolView
          name={iconName}
          size={22}
          // tintColor={}
          type="monochrome"
        />
      </View>
      <Text style={{ color: theme.colors.onPrimary }}>{label}</Text>
      {isFocused && <View />}
    </Pressable>
  );
}

export default function HomeTab() {
  const { bottom, top } = useSafeAreaInsets();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Tabs>
        <Headers />
        <TabSlot />
        <TabList>
          <TabTrigger name="index" href={"/home"} asChild>
            <TabButton
              label="Home"
              iconName={{ android: "home", web: "home" }}
            />
          </TabTrigger>
          <TabTrigger name="dashboard" href={"/home/dashboard"} asChild>
            <TabButton
              label="Dashboard"
              iconName={{ android: "speed", web: "speed" }}
            />
          </TabTrigger>
          <TabTrigger name="setting" href={"/home/setting"} asChild>
            <TabButton
              label="Setting"
              iconName={{ android: "settings", web: "settings" }}
            />
          </TabTrigger>
        </TabList>
      </Tabs>
    </SafeAreaView>
  );
}
