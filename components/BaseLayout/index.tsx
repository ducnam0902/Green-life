import React from "react";
import { View } from "react-native";

const BaseLayout = () => {
  return (
    <View className="absolute top-0 left-[-200px] w-fit h-fit overflow-hidden">
      <View className="w-40 h-40  bg-[#74C69D] opacity-30 rounded-full " />
      <View className="w-40 h-40  bg-[#3DAC78] opacity-30 rounded-full absolute top-0 left-20" />
    </View>
  );
};

export default BaseLayout;
