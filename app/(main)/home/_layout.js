import { Stack } from "expo-router";
import { Logo } from "../../../components";

const HomeLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
        headerTintColor: "grey",
        headerTitle: () => {
          return <Logo />;
        },
      }}
    >
      <Stack.Screen name="rooms" />
      <Stack.Screen name="room" />
    </Stack>
  );
};

export default HomeLayout;
