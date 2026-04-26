import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CreateAccountScreen = () => {
  const router = useRouter();
  const handleSignIn = () => {
    router.push("/sign-in");
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 mx-6 justify-end">
        <Image
          source={require("../../assets/images/logo.png")}
          className="w-48 h-20 mb-5"
        />
        <Text className="text-4xl text-text font-semibold tracking-wider mb-4">
          Start small
        </Text>
        <Text className="text-lg font-normal tracking-wide mb-4 text-grey">
          Create an account in a minute
        </Text>

        <View>
          <TextInput
            className="h-16 bg-[#FAFAFA] rounded-3xl text-grey px-4 py-4 text-lg"
            placeholder="Name"
          />
          <TextInput
            className="h-16 bg-[#FAFAFA] rounded-3xl text-grey px-4 py-4 text-lg mt-4"
            placeholder="Email"
          />
          <TextInput
            className="h-16 bg-[#FAFAFA] rounded-3xl text-grey px-4 py-4 text-lg mt-4"
            placeholder="Password"
            secureTextEntry
          />
          <Pressable
            className="text-center px-4 py-3 bg-primary mt-6 mb-4 rounded-3xl"
            // onPress={handleCreateAccount}
          >
            <Text className="text-xl text-center text-white font-bold">
              Create account
            </Text>
          </Pressable>
          <View className="border-t border-grey relative my-4">
            <Text className="text-grey text-md font-normal text-center overflow-hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-4">
              Or
            </Text>
          </View>
          <Pressable
            className="py-4 my-4 rounded-3xl flex-row items-center justify-center bg-white "
            onPress={handleSignIn}
          >
            <Image
              source={require("../../assets/images/google-icon.png")}
              className="w-6 h-6 mb-1 mr-2 "
            />
            <Text className="text-muted text-center font-bold text-md">
              Continue with Google
            </Text>
          </Pressable>
          <View className="flex-row text-center items-center justify-center gap-1 mb-6">
            <Text className="text-grey font-medium text-md">
              Already have an account?
            </Text>
            <Pressable className="" onPress={handleSignIn}>
              <Text className="text-muted underline font-semibold text-md">
                Sign in
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CreateAccountScreen;
