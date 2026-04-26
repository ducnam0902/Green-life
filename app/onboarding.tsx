import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const OnboardScreen = () => {
  const router = useRouter();

  const handleCreateAccount = () => {
    router.push("/create-account");
  };

  const handleSignIn = () => {
    router.push("/sign-in");
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 justify-end mx-6">
        <Image
          source={require("../assets/images/logo.png")}
          className="w-48 h-20 mb-5"
        />
        <Text className="text-4xl text-text font-semibold mb-4">
          Let&apos;s get started
        </Text>
        <Text className="text-lg font-normal text-muted mb-0 ">
          When it&apos;s hard to start - begin here.
        </Text>
        <Text className="text-lg font-light text-muted mt-0 ">
          We will help you avoid burnout.
        </Text>
        <Pressable
          className="text-center px-4 py-3 bg-primary mt-6 mb-4 rounded-3xl"
          onPress={handleCreateAccount}
        >
          <Text className="text-xl text-center text-white font-bold">
            Create account
          </Text>
        </Pressable>
        <View className="flex-row text-center items-center justify-center gap-1 mb-6">
          <Text className="text-muted text-md">Already have an account? </Text>
          <Pressable
            className="px-4 py-2 bg-primary rounded-3xl"
            onPress={handleSignIn}
          >
            <Text className="text-white font-bold text-md">Sign in</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OnboardScreen;
