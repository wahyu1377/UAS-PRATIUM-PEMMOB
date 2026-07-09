import React from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity } from 'react-native';
import { useCart } from '../context/CartContext';
import { COLORS, BORDERS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';

export default function CartScreen({ navigation }) {
  const { cartItems, removeFromCart } = useCart();

  const formatPrice = (price) => {
    const rupiahVal = Math.round(price * 15000);
    return `Rp ${rupiahVal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
  };

  const renderItem = ({ item }) => {
    const faculties = ['Fakultas Teknik', 'FISIP', 'FSRD', 'Fasilkom', 'Fakultas Hukum', 'Seni Rupa'];
    const faculty = faculties[item.id % faculties.length];

    return (
      <View style={styles.card}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.thumbnail }} style={styles.image} resizeMode="cover" />
        </View>
        <View style={styles.detailsContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Ionicons name="trash-outline" size={20} color={COLORS.error} />
            </TouchableOpacity>
          </View>
          <Text style={styles.faculty}>{faculty}</Text>
          <View style={styles.footerRow}>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('HomeTab', {
                screen: 'ProductDetail',
                params: { productId: item.id }
              })}
            >
              <Text style={styles.actionButtonText}>Lihat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlist Saya</Text>
      </View>
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-dislike-outline" size={64} color={COLORS.onSurfaceVariant} />
          <Text style={styles.emptyText}>Wishlist Anda masih kosong</Text>
          <CustomButton
            title="Cari Barang"
            onPress={() => navigation.navigate('HomeTab')}
            style={styles.emptyButton}
          />
        </View>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
        />
      )}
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
  listContainer: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceContainerLowest,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    marginBottom: 16,
    height: 110,
    overflow: 'hidden',
  },
  imageContainer: {
    width: 100,
    height: '100%',
    backgroundColor: COLORS.surfaceVariant,
    borderRightWidth: BORDERS.width,
    borderRightColor: BORDERS.color,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  detailsContainer: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: COLORS.onBackground,
    flex: 1,
    marginRight: 8,
  },
  faculty: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontFamily: 'Montserrat-ExtraBold',
    fontSize: 14,
    color: COLORS.secondary,
  },
  actionButton: {
    backgroundColor: COLORS.primaryContainer,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  actionButtonText: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 11,
    color: COLORS.onBackground,
    textTransform: 'uppercase',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: COLORS.onSurfaceVariant,
    marginTop: 16,
    marginBottom: 24,
  },
  emptyButton: {
    paddingHorizontal: 24,
  },
});
