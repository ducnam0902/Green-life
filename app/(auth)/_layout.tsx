import { Stack } from "expo-router";

export default function AuthRoutesLayout() {
  //   const { isSignedIn, isLoaded } = useAuth();
  // const isSignedIn = true;
  // const isLoaded = true;

  // if (!isLoaded) {
  //   return null;
  // }

  // if (isSignedIn) {
  //   return <Redirect href={"/"} />;
  // }

  return <Stack screenOptions={{ headerShown: false }} />;
}
