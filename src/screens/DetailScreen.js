import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { COLORS, BORDERS } from '../constants/theme';
import { useCart } from '../context/CartContext';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';

export default function DetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart, isInCart, removeFromCart } = useCart();

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://dummyjson.com/products/${productId}`);
      if (!response.ok) {
        throw new Error('Gagal memuat detail barang');
      }
      const data = await response.json();
      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    const rupiahVal = Math.round(price * 15000);
    return `Rp ${rupiahVal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Memuat detail barang...</Text>
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="alert-circle-outline" size={64} color={COLORS.error} />
        <Text style={styles.errorText}>{error || 'Detail barang kosong'}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadProduct}>
          <Text style={styles.retryText}>Coba Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const alreadyInCart = isInCart(product.id);
  const faculties = ['Fakultas Teknik', 'FISIP', 'FSRD', 'Fasilkom', 'Fakultas Hukum', 'Seni Rupa'];
  const faculty = faculties[product.id % faculties.length];
  const distance = ((product.id * 17) % 5) + 1.2; // Simulated distance for proximity

  const handleCartAction = () => {
    if (alreadyInCart) {
      removeFromCart(product.id);
      Alert.alert('Wishlist', 'Barang dihapus dari wishlist');
    } else {
      addToCart(product);
      Alert.alert('Wishlist', 'Barang ditambahkan ke wishlist');
    }
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.thumbnail }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.titleSection}>
            <Text style={styles.title}>{product.title}</Text>
          </View>

          <Text style={styles.price}>{formatPrice(product.price)}</Text>

          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Ionicons name="star" size={14} color={COLORS.onBackground} style={{ marginRight: 4 }} />
              <Text style={styles.badgeText}>{product.rating} (Review)</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Kondisi: Bekas (Baik)</Text>
            </View>
          </View>

          <View style={styles.sellerCard}>
            <Text style={styles.sellerSectionTitle}>Seller Info</Text>
            <View style={styles.sellerInfoRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>M</Text>
              </View>
              <View>
                <Text style={styles.sellerName}>Mahasiswa Penjual</Text>
                <Text style={styles.sellerSubtitle}>{faculty} • {distance.toFixed(1)} km away</Text>
              </View>
            </View>
          </View>

          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionTitle}>Deskripsi Produk</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.fixedBottom}>
        <CustomButton
          title={alreadyInCart ? "Hapus dari Wishlist" : "Tambah ke Wishlist"}
          onPress={handleCartAction}
          variant={alreadyInCart ? "secondary" : "primary"}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    paddingBottom: 100,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 24,
  },
  loadingText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: COLORS.onSurfaceVariant,
    marginTop: 12,
  },
  errorText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  retryButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: COLORS.primaryContainer,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
  },
  retryText: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 14,
    color: COLORS.onBackground,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: COLORS.surfaceVariant,
    borderBottomWidth: BORDERS.width,
    borderColor: BORDERS.color,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  detailsContainer: {
    padding: 16,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 24,
    color: COLORS.onBackground,
    flex: 1,
  },
  price: {
    fontFamily: 'Montserrat-ExtraBold',
    fontSize: 24,
    color: COLORS.secondary,
    marginBottom: 16,
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 9999,
  },
  badgeText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.onBackground,
  },
  sellerCard: {
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    backgroundColor: COLORS.surface,
    padding: 16,
    marginBottom: 20,
  },
  sellerSectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: COLORS.onBackground,
    textTransform: 'uppercase',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  sellerInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    backgroundColor: COLORS.primaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 16,
    color: COLORS.onBackground,
  },
  sellerName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: COLORS.onBackground,
  },
  sellerSubtitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  descriptionContainer: {
    marginBottom: 16,
  },
  descriptionTitle: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 20,
    color: COLORS.onBackground,
    marginBottom: 8,
  },
  descriptionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: COLORS.onSurfaceVariant,
    lineHeight: 24,
  },
  fixedBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.surface,
    borderTopWidth: BORDERS.width,
    borderColor: BORDERS.color,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
