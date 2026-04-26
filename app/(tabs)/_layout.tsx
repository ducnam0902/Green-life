import { Ionicons } from "@expo/vector-icons";
import { Redirect, Tabs } from "expo-router";
import React from "react";
const isSignedIn = false;

const TabsLayout = () => {
  if (!isSignedIn) {
    // return <Redirect href={"/(auth)/sign-in"} />;
    return <Redirect href={"/onboarding"} />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "var(--color-primary)",
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons size={20} name="home" color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
