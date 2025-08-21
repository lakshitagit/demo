import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../pages/HomeScreen";
import AccountsOverview from "../pages/AccountsOverview";
import FundsOverview from "../pages/FundsOverview";
import Tabs from "./Tabs";

const Stack = createNativeStackNavigator();

function Navigation() {
  return (
    <NavigationContainer>
      <Tabs />
    </NavigationContainer>
  );
}

export default Navigation;
