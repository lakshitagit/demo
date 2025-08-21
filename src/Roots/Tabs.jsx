import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import AccountsOverview from "../pages/AccountsOverview";
import FundsOverview from "../pages/FundsOverview";
import HomeScreen from "../pages/HomeScreen";



const Tab = createBottomTabNavigator();

export default function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          position: "absolute",
          bottom: 20,
          left: 20,
          right: 20,
          elevation: 5,
          backgroundColor: "#000",
          borderTopWidth: 0,
          height: 70,
          borderRadius: 25,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: "#A259FF",
        tabBarInactiveTintColor: "#555",
        tabBarLabel: ({ focused, color, children }) => (
          <View style={{ alignItems: "center" }}>
            <Text style={{ color, fontSize: 12 }}>{children}</Text>
            {focused && route.name !== "Center" && (
              <View
                style={{
                  width: 20,
                  height: 3,
                  backgroundColor: "#A259FF",
                  borderRadius: 2,
                  marginTop: 2,
                }}
              />
            )}
          </View>
        ),
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Home") iconName = "grid-outline";
          else if (route.name === "Tools") iconName = "globe-outline";
          else if (route.name === "Center") iconName = "trending-up"; // Updated icon for center button
          else if (route.name === "Accounts") iconName = "wallet-outline";
          else if (route.name === "Funds") iconName = "card-outline";

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Tools" component={EmptyScreen} />
      <Tab.Screen
        name="Center"
        component={EmptyScreen}
        options={{
          tabBarButton: (props) => <CustomCenterButton {...props} />,
        }}
      />
     <Tab.Screen name="Accounts" component={AccountsOverview} />

      <Tab.Screen name="Funds" component={FundsOverview} />

    </Tab.Navigator>
  );
}

const EmptyScreen = () => null;

// Custom purple floating middle button
const CustomCenterButton = ({ onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={{
      top: -30,
      justifyContent: "center",
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 5,
    }}
  >
    <View
      style={{
        width: 65,
        height: 65,
        borderRadius: 40,
        backgroundColor: "#A259FF",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Ionicons name="trending-up" size={30} color="#fff" /> {/* Updated icon */}
    </View>
  </TouchableOpacity>
);