import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === "unspecified" ? "light" : scheme];
  return (
    <Tabs
      screenOptions={{
        sceneStyle: {
          backgroundColor: colors.background,
        },
        headerStyle: {
          backgroundColor: colors.background,
        },
        tabBarStyle: {
          backgroundColor: colors.background,
          width: "50%",
          position: "absolute",
          bottom: 35,
          marginHorizontal: "25%",
          height: 60,
          borderRadius: 30,
          borderTopWidth: 0,
          paddingBottom: 0,
          // Adding shadow for a premium floating effect
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 10,
          },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
        },
        // tabBarShowLabel: false,
        tabBarItemStyle: {
          justifyContent: "center",
          marginTop: 5,
          alignItems: "center",
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Movies",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="film-outline" color={color} />
          ),
          tabBarActiveTintColor: colors.activeElement,
        }}
      />
      <Tabs.Screen
        name="tv"
        options={{
          title: "TV",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="tv-outline" color={color} />
          ),
          tabBarActiveTintColor: colors.activeElement,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="search-outline" color={color} />
          ),
          tabBarActiveTintColor: colors.activeElement,
        }}
      />
    </Tabs>
  );
}
