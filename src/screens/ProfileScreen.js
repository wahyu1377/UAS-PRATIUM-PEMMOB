import React from 'react';
import { StyleSheet, Text, View, Image, Platform } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { COLORS, BORDERS } from '../constants/theme';
import CustomButton from '../components/CustomButton';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const { logout, user } = useAuth();
  const email = user?.email || 'mahasiswa@kampus.ac.id';
  const name = user?.name ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : 'Mahasiswa UIR';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profil Saya</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name.charAt(0)}</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statCount}>8</Text>
          <Text style={styles.statLabel}>Barang Dijual</Text>
        </View>
        <View style={[styles.statBox, { borderLeftWidth: BORDERS.width, borderRightWidth: BORDERS.width }]}>
          <Text style={styles.statCount}>24</Text>
          <Text style={styles.statLabel}>Ulasan</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statCount}>4.8</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      <View style={styles.menuContainer}>
        <View style={styles.menuItem}>
          <Ionicons name="card-outline" size={24} color={COLORS.onBackground} />
          <Text style={styles.menuText}>Riwayat Transaksi</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.onSurfaceVariant} />
        </View>
        <View style={styles.menuItem}>
          <Ionicons name="settings-outline" size={24} color={COLORS.onBackground} />
          <Text style={styles.menuText}>Pengaturan Akun</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.onSurfaceVariant} />
        </View>
        <View style={styles.menuItem}>
          <Ionicons name="help-circle-outline" size={24} color={COLORS.onBackground} />
          <Text style={styles.menuText}>Bantuan & Hubungi Kami</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.onSurfaceVariant} />
        </View>
      </View>

      <View style={styles.logoutContainer}>
        <CustomButton
          title="Keluar Akun"
          onPress={logout}
          variant="secondary"
          textStyle={{ color: COLORS.error }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: COLORS.surface,
    borderBottomWidth: BORDERS.width,
    borderBottomColor: BORDERS.color,
  },
  headerTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: COLORS.onBackground,
  },
  profileCard: {
    margin: 16,
    padding: 16,
    backgroundColor: COLORS.surfaceContainerLowest,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 9999,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    backgroundColor: COLORS.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 28,
    color: COLORS.onBackground,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: COLORS.onBackground,
  },
  email: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: COLORS.onSurfaceVariant,
    marginTop: 4,
  },
  statsContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    backgroundColor: COLORS.surfaceContainerLow,
    flexDirection: 'row',
  },
  statBox: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statCount: {
    fontFamily: 'Montserrat-ExtraBold',
    fontSize: 18,
    color: COLORS.onBackground,
  },
  statLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  menuContainer: {
    marginHorizontal: 16,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    backgroundColor: COLORS.surfaceContainerLowest,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outlineVariant,
  },
  menuText: {
    flex: 1,
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: COLORS.onBackground,
    marginLeft: 12,
  },
  logoutContainer: {
    margin: 16,
    marginTop: 'auto',
    marginBottom: Platform.OS === 'ios' ? 32 : 16,
  },
});
