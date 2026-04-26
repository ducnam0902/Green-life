import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const index = () => {
  return (
    <SafeAreaView className="flex-1 bg-[#f9f8ff]">
      <View className="flex-1 items-center justify-center bg-[#f9f8ff]">
        <Text className="text-red-500 text-2xl font-bold">Home</Text>
      </View>
    </SafeAreaView>
  );
};

export default index;
