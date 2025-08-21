// App.js

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Navigation from "./src/Roots/Navigation";

// Import your screens


const Tab = createBottomTabNavigator();

export default function App() {
  return (
  <Navigation />
  );
}
