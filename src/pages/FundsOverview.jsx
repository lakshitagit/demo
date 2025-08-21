import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const FundsOverview = () => {
  const fundsOptions = [
    {
      title: "Deposit",
      subtitle: "Min Deposit is $10.",
      icon: <FontAwesome5 name="money-bill-wave" size={22} color="#fff" />,
      gradient: ["#FF4ECD", "#A259FF"],
    },
    {
      title: "Withdraw",
      subtitle: "Max withdrawal is $1M.",
      icon: <Ionicons name="cash-outline" size={22} color="#fff" />,
      gradient: ["#6A5AE0", "#6EE7FF"],
    },
    {
      title: "Transfer",
      subtitle: "Funds Limit: Unlimited",
      icon: <MaterialIcons name="compare-arrows" size={24} color="#fff" />,
      gradient: ["#007AFF", "#00C6FF"],
    },
    {
      title: "Transactions",
      subtitle: "Recent Transactions",
      icon: <Ionicons name="receipt-outline" size={22} color="#fff" />,
      gradient: ["#A259FF", "#FF4ECD"],
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image
              source={{ uri: "https://i.pravatar.cc/100" }}
              style={styles.avatar}
            />
            <View style={{ marginLeft: 10 }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={styles.username}>Zee</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Unverified</Text>
                </View>
              </View>
              <Text style={styles.userId}>ID: A232121u</Text>
            </View>
          </View>
          <Ionicons name="settings-outline" size={22} color="#fff" />
        </View>

        {/* Section Header */}
        <Text style={styles.sectionTitle}>Funds Overview</Text>

        {/* Grid */}
        <View style={styles.grid}>
          {fundsOptions.map((item, index) => (
            <TouchableOpacity key={index} style={styles.card}>
              <LinearGradient
                colors={item.gradient}
                style={styles.iconWrapper}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                {item.icon}
              </LinearGradient>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  profileHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  username: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 6,
  },
  badge: {
    backgroundColor: "#F5A623",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: {
    color: "#000",
    fontSize: 10,
    fontWeight: "600",
  },
  userId: {
    color: "#aaa",
    fontSize: 12,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#111",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  iconWrapper: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },
  cardSubtitle: {
    color: "#aaa",
    fontSize: 12,
  },
});

export default FundsOverview;
