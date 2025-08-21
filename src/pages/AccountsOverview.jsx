import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useIsFocused, useRoute } from "@react-navigation/native";

const AccountsOverview = () => {
  const [activeTab, setActiveTab] = useState("Real");

  // separate modals
  const [defaultModalVisible, setDefaultModalVisible] = useState(false);
  const [createModalVisible, setCreateModalVisible] = useState(false);

  const isFocused = useIsFocused();
  const route = useRoute();

  useEffect(() => {
    if (isFocused) {
      if (route.params?.openCreateAccount) {
        setCreateModalVisible(true);
      } else {
        setDefaultModalVisible(true);
      }
      
    }
  }, [isFocused, route.params]);

  const tabs = ["Real", "Demo", "Archived"];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top Profile Header */}
        <View style={styles.profileHeader}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image
              source={{ uri: "https://i.pravatar.cc/10" }}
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
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Accounts Overview</Text>
          <Ionicons name="options-outline" size={22} color="#fff" />
        </View>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Search bar */}
        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={18}
            color="#888"
            style={{ marginRight: 6 }}
          />
          <TextInput
            placeholder="Search account"
            placeholderTextColor="#777"
            style={styles.searchInput}
          />
        </View>

        {/* Empty state */}
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No Active accounts</Text>
          <Text style={styles.subText}>Create a new account or unarchive</Text>
          <TouchableOpacity>
            <Text style={styles.linkText}>+ Create a new account</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Default Modal */}
      <Modal
        visible={defaultModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setDefaultModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Close Button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setDefaultModalVisible(false)}
            >
              <Ionicons name="close" size={22} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>
              Your trading journey is 2 steps away...
            </Text>
            <Text style={styles.modalSubtitle}>
              Choose your trade account type
            </Text>

            {/* Cards Row */}
            <View style={styles.cardsRow}>
              {/* Live Account Card */}
              <LinearGradient
                colors={["#4E3368", "#30124D"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
              >
                <Text style={styles.cardLabel}>*For Pro Traders</Text>
                <Ionicons
                  name="flash-outline"
                  size={22}
                  color="#fff"
                  style={styles.cardIcon}
                />
                <Text style={styles.cardTitle}>
                  Create a new{"\n"}
                  <Text style={{ fontWeight: "bold" }}>Live account</Text>
                </Text>
                <Text style={styles.cardDesc}>Deposit and trade profits</Text>
              </LinearGradient>

              {/* Demo Account Card */}
              <LinearGradient
                colors={["#4E3368", "#30124D"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
              >
                <Text style={styles.cardLabel}>*For Beginners</Text>
                <Ionicons
                  name="cash-outline"
                  size={22}
                  color="#fff"
                  style={styles.cardIcon}
                />
                <Text style={styles.cardTitle}>
                  Start with{"\n"}
                  <Text style={{ fontWeight: "bold" }}>Demo</Text>
                </Text>
                <Text style={styles.cardDesc}>Trade with virtual capital</Text>
              </LinearGradient>
            </View>
          </View>
        </View>
      </Modal>

      {/* Create Account Modal (from screenshot) */}
      <Modal
        visible={createModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setCreateModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setCreateModalVisible(false)}
            >
              <Ionicons name="close" size={22} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Create Account</Text>

            {/* Account type chips */}
            <View style={{ flexDirection: "row", marginBottom: 12 }}>
              <TouchableOpacity style={styles.chipActive}>
                <Text style={styles.chipTextActive}>Live Account</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.chip}>
                <Text style={styles.chipText}>Demo Account</Text>
              </TouchableOpacity>
            </View>

            {/* Platform chips */}
            <View style={{ flexDirection: "row", marginBottom: 12 }}>
              <TouchableOpacity style={styles.chipActive}>
                <Text style={styles.chipTextActive}>MetaTrader 5</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.chip}>
                <Text style={styles.chipText}>MetaTrader 4</Text>
              </TouchableOpacity>
            </View>

            {/* Accounts choice */}
            <View style={styles.accountOptions}>
              <TouchableOpacity style={styles.accountCardSelected}>
                <Text style={styles.recommendedBadge}>Recommended</Text>
                <Text style={styles.accountTitle}>For Traditional Traders</Text>
                <Text style={styles.accountDetail}>Spread pips: 0.2</Text>
                <Text style={styles.accountDetail}>Commissions: 2%</Text>
                <Text style={styles.accountDetail}>Min Deposit: $100</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.accountCard}>
                <Text style={styles.accountTitle}>For Pro Traders</Text>
                <Text style={styles.accountDetail}>Spread pips: 0.1</Text>
                <Text style={styles.accountDetail}>Commissions: 0%</Text>
                <Text style={styles.accountDetail}>Min Deposit: $500</Text>
              </TouchableOpacity>
            </View>

            {/* Next button */}
            <TouchableOpacity style={styles.nextButton}>
              <Text style={styles.nextText}>Next</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#000" },
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  profileHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  username: { color: "#fff", fontSize: 16, fontWeight: "600", marginRight: 6 },
  badge: {
    backgroundColor: "#F5A623",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: { color: "#000", fontSize: 10, fontWeight: "600" },
  userId: { color: "#aaa", fontSize: 12 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: { color: "#fff", fontSize: 18, fontWeight: "600" },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#111",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 16,
  },
  tab: { flex: 1, paddingVertical: 10, alignItems: "center" },
  tabText: { color: "#888", fontSize: 14, fontWeight: "500" },
  activeTab: { backgroundColor: "#2A1447" },
  activeTabText: { color: "#fff" },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 20,
  },
  searchInput: { flex: 1, color: "#fff", fontSize: 14 },
  emptyBox: {
    borderWidth: 1,
    borderColor: "#333",
    borderStyle: "dashed",
    borderRadius: 8,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: { color: "#fff", fontSize: 16, fontWeight: "600", marginBottom: 4 },
  subText: { color: "#888", fontSize: 13, marginBottom: 12 },
  linkText: { color: "#A259FF", fontSize: 14, fontWeight: "600" },

  // Modal styles
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalContent: {
    backgroundColor: "#111",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  closeButton: { position: "absolute", right: 20, top: 20, zIndex: 10 },
  modalTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "left",
  },
  modalSubtitle: { color: "#aaa", fontSize: 13, marginBottom: 16 },
  cardsRow: { flexDirection: "row", justifyContent: "space-between" },
  card: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
    marginHorizontal: 6,
  },
  cardLabel: { color: "#aaa", fontSize: 11, marginBottom: 6 },
  cardIcon: { position: "absolute", top: 10, right: 10 },
  cardTitle: { color: "#fff", fontSize: 15, marginBottom: 4 },
  cardDesc: { color: "#ccc", fontSize: 12 },

  // Create Account modal styles
  chip: {
    backgroundColor: "#222",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
  },
  chipActive: {
    backgroundColor: "#A259FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
  },
  chipText: { color: "#aaa", fontSize: 13 },
  chipTextActive: { color: "#fff", fontSize: 13, fontWeight: "600" },
  accountOptions: { marginVertical: 12 },
  accountCard: {
    backgroundColor: "#222",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  accountCardSelected: {
    backgroundColor: "#2A1447",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#A259FF",
  },
  recommendedBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#A259FF",
    color: "#fff",
    fontSize: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 6,
  },
  accountTitle: { color: "#fff", fontSize: 14, fontWeight: "600" },
  accountDetail: { color: "#aaa", fontSize: 12, marginTop: 2 },
  nextButton: {
    backgroundColor: "#A259FF",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  nextText: { color: "#fff", fontSize: 15, fontWeight: "600" },
});

export default AccountsOverview;
