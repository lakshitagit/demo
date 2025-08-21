// frontend/app/index.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Swiper from 'react-native-swiper';

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profile}>
            <Image source={{ uri: 'https://via.placeholder.com/40' }} style={styles.avatar} />
            <View>
              <Text style={styles.name}>
                Zee <Text style={styles.unverified}>Unverified</Text>
              </Text>
              <Text style={styles.userId}>ID: A23212U</Text>
            </View>
          </View>
          <Ionicons name="settings-outline" size={24} color="#fff" />
        </View>

        {/* Wallet Carousel */}
        <View style={{ height: 180, marginBottom: 28 }}>
          <Swiper
            loop={false}
            dot={<View style={styles.dot} />}
            activeDot={<View style={styles.activeDot} />}
            paginationStyle={{ bottom: -16 }}
          >
            <LinearGradient
              colors={['#9D50FF', '#6E48AA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.walletCard}
            >
              <View style={styles.walletTopRow}>
                <Text style={styles.walletId}>Wallet ID: 12832U</Text>
                <Text style={styles.currency}>USD ▾</Text>
              </View>

              <View style={styles.balanceRow}>
                <Text style={styles.balance}>$00.0</Text>
                <Ionicons name="eye-off-outline" size={18} color="#fff" style={{ marginLeft: 6 }} />
              </View>

              <View style={styles.walletBottomRow}>
                <View>
                  <Text style={styles.last24h}>Last 24 hours</Text>
                  <Text style={styles.growth}>+0.00 (+0%)</Text>
                </View>
                <TouchableOpacity style={styles.withdrawButton}>
                  <Text style={styles.withdrawText}>Withdraw</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>

            {/* Example second card */}
            <LinearGradient
              colors={['#FF6A00', '#EE0979']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.walletCard}
            >
              <View style={styles.walletTopRow}>
                <Text style={styles.walletId}>Wallet ID: 55893X</Text>
                <Text style={styles.currency}>EUR ▾</Text>
              </View>
              <View style={styles.balanceRow}>
                <Text style={styles.balance}>€1200.5</Text>
                <Ionicons name="eye-outline" size={18} color="#fff" style={{ marginLeft: 6 }} />
              </View>
              <View style={styles.walletBottomRow}>
                <View>
                  <Text style={styles.last24h}>Last 24 hours</Text>
                  <Text style={styles.growth}>+15.40 (+1.3%)</Text>
                </View>
                <TouchableOpacity style={styles.withdrawButton}>
                  <Text style={styles.withdrawText}>Withdraw</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </Swiper>
        </View>

        {/* Quick Access */}
        <View style={styles.quickAccessContainer}>
          <View style={styles.quickAccessHeader}>
            <Text style={styles.sectionTitle}>Quick Access</Text>
            <TouchableOpacity>
              <Text style={styles.customizeLink}>Customize ›</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.quickAccessRow}>
            <TouchableOpacity style={styles.quickAccessItem}>
              <View style={styles.quickIconCircle}>
                <MaterialCommunityIcons name="cash" size={24} color="#fff" />
              </View>
              <Text style={styles.quickAccessText}>Get Funded</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickAccessItem}>
              <View style={styles.quickIconCircle}>
                <MaterialCommunityIcons name="bank-transfer" size={24} color="#fff" />
              </View>
              <Text style={styles.quickAccessText}>Deposits</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickAccessItem}>
              <View style={styles.quickIconCircle}>
                <MaterialCommunityIcons name="bank-transfer-out" size={24} color="#fff" />
              </View>
              <Text style={styles.quickAccessText}>Withdrawals</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickAccessItem}>
              <View style={styles.quickIconCircle}>
                <MaterialCommunityIcons name="credit-card" size={24} color="#fff" />
              </View>
              <Text style={styles.quickAccessText}>Accounts</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickAccessItem}>
              <View style={styles.quickIconCircle}>
                <Ionicons name="add" size={24} color="#fff" />
              </View>
              <Text style={styles.quickAccessText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ✅ Accounts section (restored) */}
        <View style={styles.accountsHeader}>
          <Text style={[styles.sectionTitle, styles.sectionUnderline]}>Accounts</Text>
         <TouchableOpacity onPress={() => navigation.navigate("AccountsOverview", { openModal: true })}>
  <Text style={styles.createAccountLink}>Create a new account ›</Text>
</TouchableOpacity>

        </View>

        <View style={styles.accountsBox}>
          <Text style={styles.noAccounts}>No Active accounts</Text>
          <Text style={styles.createText}>Create a new account or unarchive</Text>
        </View>

        {/* Quick Create cards (gradients) */}
  <View style={styles.quickCardsRow}>
  <LinearGradient
    colors={['#4E3368', '#30124D']}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={styles.accountCard}
  >
    {/* Top row: badge + icon */}
    <View style={styles.cardTopRow}>
      <Text style={styles.badge}>*For Pro Traders</Text>
      <View style={styles.iconBubble}>
        <MaterialCommunityIcons name="lightning-bolt" size={18} color="#fff" />
      </View>
    </View>

    {/* Title + subtitle */}
    <Text style={styles.cardTitle}>Create a new{'\n'}Live account</Text>
    <Text style={styles.cardSubtitle}>Deposit and trade profits</Text>
  </LinearGradient>

  <LinearGradient
    colors={['#4E3368', '#30124D']}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={[styles.accountCard, { marginLeft: 12 }]}
  >
    <View style={styles.cardTopRow}>
      <Text style={styles.badge}>*For Beginners</Text>
      <View style={styles.iconBubble}>
        <MaterialCommunityIcons name="currency-usd" size={18} color="#fff" />
      </View>
    </View>

    <Text style={styles.cardTitle}>Start{'\n'}with Demo</Text>
    <Text style={styles.cardSubtitle}>Trade with virtual capital</Text>
  </LinearGradient>
</View>


        {/* Modal (kept simple) */}
        <Modal transparent animationType="slide" visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.bottomSheetHeader}>
                <Text style={styles.modalTitle}>Your trading journey is 2 steps away…</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={22} color="#fff" />
                </TouchableOpacity>
              </View>
              <Text style={styles.bottomSheetSubtitle}>Choose your trade account type</Text>
              {/* … add actions here if needed */}
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0C0C0F' },
  container: { flex: 1, backgroundColor: '#0C0C0F', padding: 16 },

  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  profile: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  name: { color: '#fff', fontWeight: '600' },
  unverified: { backgroundColor: '#FFCE52', color: '#000', fontSize: 10, paddingHorizontal: 4, borderRadius: 4 },
  userId: { color: '#999', fontSize: 12 },

  // Wallet
  walletCard: { flex: 1, borderRadius: 20, padding: 20, marginHorizontal: 10, justifyContent: 'space-between' },
  walletTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  walletId: { color: '#fff', fontSize: 12 },
  currency: { color: '#fff', fontSize: 12, fontWeight: '600' },
  balanceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  balance: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  walletBottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  last24h: { color: '#eee', fontSize: 12 },
  growth: { color: '#0f0', fontSize: 13, fontWeight: '600' },
  withdrawButton: { backgroundColor: '#000', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 16 },
  withdrawText: { color: '#fff', fontWeight: '600' },

  // Swiper dots
  dot: { backgroundColor: 'rgba(255,255,255,0.3)', width: 6, height: 6, borderRadius: 3, margin: 3 },
  activeDot: { backgroundColor: '#fff', width: 8, height: 8, borderRadius: 4, margin: 3 },

  // Quick Access
  quickAccessContainer: { marginBottom: 8 },
  quickAccessHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '600' },
  customizeLink: { color: '#9D7CFF', fontSize: 13, textDecorationLine: 'underline' },
  quickAccessRow: { flexDirection: 'row', justifyContent: 'space-between' },
  quickAccessItem: { alignItems: 'center', flex: 1 },
  quickIconCircle: {
    backgroundColor: '#26262C',
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  quickAccessText: { color: '#ccc', fontSize: 12, textAlign: 'center' },

  // Accounts (restored)
  accountsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, marginBottom: 10 },
  sectionUnderline: { textDecorationLine: 'underline' },
  createAccountLink: { color: '#9D7CFF', fontSize: 13, textDecorationLine: 'underline' },
  accountsBox: {
    backgroundColor: '#141419',
    paddingVertical: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.18)',
  },
  noAccounts: { color: '#fff', fontWeight: '600', marginBottom: 6 },
  createText: { color: '#A0A0AE', fontSize: 12 },

  // Quick create cards
  quickCardsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  accountCard: { flex: 1, borderRadius: 16, padding: 16 },
  badge: { fontSize: 10, color: '#D3CBEA', marginBottom: 6 },
  cardTitle: { color: '#fff', fontWeight: '700', marginBottom: 6 },
  cardSubtitle: { color: '#CCC9D3', fontSize: 12 },

  // Modal skeleton
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#1B1B1F', padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  bottomSheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { color: '#fff', fontSize: 16, fontWeight: '600' },
  bottomSheetSubtitle: { color: '#ccc', marginTop: 6 },
  cardTopRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 8,
},
iconBubble: {
  backgroundColor: '#5E3EA1',
  padding: 6,
  borderRadius: 12,
},
badge: {
  fontSize: 11,
  color: '#C7BADF',
},
cardTitle: {
  color: '#fff',
  fontWeight: '700',
  fontSize: 15,
  marginBottom: 4,
},
cardSubtitle: {
  color: '#A9A5B6',
  fontSize: 12,
},

});
