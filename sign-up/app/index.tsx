import SignInForm from "@/components/signInForm";
import SocialIcons from "@/components/socialIcons";
import { styles } from "@/styles";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <>
      {/* <NavigationBar style="dark" /> */}
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <Image
              source={require("../assets/images/logo.png")}
              style={{
                alignSelf: "center",
                marginVertical: 20,
              }}
              width={100}
              height={100}
            />
            <View
              style={{
                gap: 10,
                marginBottom: 20,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 30,
                  fontWeight: "bold",
                }}
              >
                Sign In
              </Text>
              <Text style={{ fontSize: 12 }}>
                Let&apos;s experience the joy of Telecare AI
              </Text>
            </View>
            <SignInForm />
            <SocialIcons />
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                marginVertical: 20,
              }}
            >
              <Text>
                Don&apos;t have an account?{" "}
                <Text
                  style={{
                    color: styles.primary.color,
                  }}
                >
                  Sign In{" "}
                </Text>
              </Text>
              <Text
                style={{
                  color: styles.primary.color,
                }}
              >
                Forgot your password?{" "}
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}
