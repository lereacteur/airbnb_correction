import { Stack } from "expo-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const RootNavigator = () => {
  const { userId, userToken } = useContext(AuthContext);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!userId && !userToken}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={userId && userToken}>
        <Stack.Screen name="(main)" />
      </Stack.Protected>
    </Stack>
  );
};

export default RootNavigator;
