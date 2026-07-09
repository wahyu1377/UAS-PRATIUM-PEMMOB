import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { COLORS, BORDERS } from '../constants/theme';

export default function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    // Subscribe to network state changes
    const unsubscribe = NetInfo.addEventListener((state) => {
      // If state.isConnected is false or state.isInternetReachable is false, mark as offline
      setIsOffline(state.isConnected === false);
    });

    return () => unsubscribe();
  }, []);

  if (!isOffline) return null;

  return (
    <View style={styles.banner}>
      <Text style={styles.bannerText}>Koneksi Internet Terputus. Membuka Mode Offline.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: COLORS.error,
    paddingVertical: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: BORDERS.width,
    borderColor: BORDERS.color,
    ...Platform.select({
      ios: {
        zIndex: 9999,
      },
      android: {
        elevation: 9999,
      },
    }),
  },
  bannerText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: COLORS.onError,
    textAlign: 'center',
  },
});
