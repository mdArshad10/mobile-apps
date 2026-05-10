import { styles } from "@/styles";
import { FontAwesome6, MaterialIcons } from "@expo/vector-icons";
import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { Controller, useForm } from "react-hook-form";

import { Pressable, Text, TextInput, View } from "react-native";
import * as yup from "yup";

const signInSchema = yup.object({
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email address is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters long")
    .required("Password is required"),
});

type SignInFormSchema = yup.InferType<typeof signInSchema>;

const SignInForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signInSchema),
  });

  const onSubmit = async (data: SignInFormSchema) => {
    try {
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View>
      <View>
        <Controller
          control={control}
          rules={{
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          }}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={{ marginHorizontal: 20, marginVertical: 10, gap: 5 }}>
              <Text>Email Address</Text>
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: 1,
                  borderRadius: 10,
                  paddingHorizontal: 10,
                  gap: 10,
                }}
              >
                <MaterialIcons name="mail-outline" size={24} />
                <TextInput
                  placeholder="Enter your email..."
                  inputMode="email"
                  style={styles.input}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              </View>
            </View>
          )}
        />
      </View>
      <View style={{ marginHorizontal: 20, gap: 5 }}>
        <Controller
          control={control}
          rules={{
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          }}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <Text>Password</Text>
              <View
                style={{
                  flex: 1,
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: 1,
                  borderRadius: 10,
                  paddingHorizontal: 10,
                  gap: 10,
                }}
              >
                <MaterialIcons name="lock-outline" size={24} />
                <TextInput
                  placeholder="Enter your password ...."
                  inputMode="text"
                  secureTextEntry
                  style={styles.input}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </>
          )}
        />
      </View>
      <Pressable
        onPress={handleSubmit(onSubmit)}
        style={{
          marginHorizontal: 20,
          marginVertical: 10,
          gap: 10,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 10,
          paddingHorizontal: 10,
          paddingVertical: 10,
          backgroundColor: styles.primary.color,
        }}
      >
        <Text style={{ fontSize: 15, fontWeight: "bold", color: "white" }}>
          SignIn
        </Text>
        <FontAwesome6 name="arrow-right-long" size={20} color="white" />
      </Pressable>
    </View>
  );
};

export default SignInForm;
