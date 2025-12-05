import { Tabs } from "expo-router";
import Logo from "../../components/Logo";
import { FontAwesome6 } from "@expo/vector-icons";

import { FontAwesome5 } from "@expo/vector-icons";
import colors from "../../assets/colors";

const MainLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerTitleAlign: "center",
        headerTitle: () => {
          return <Logo size={"small"} />;
        },
        tabBarActiveTintColor: colors.pink,
        tabBarInactiveTintColor: "grey",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="house" size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: "Around me",
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="map-marked-alt" size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "My profile",
          tabBarIcon: ({ color }) => (
            <FontAwesome6 name="user-gear" size={20} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default MainLayout;
