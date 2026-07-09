import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, BORDERS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export default function ProductCard({ product, onPress, isWishlisted, onWishlistPress }) {
  const faculties = ['Fakultas Teknik', 'FISIP', 'FSRD', 'Fasilkom', 'Fakultas Hukum', 'Seni Rupa'];
  const faculty = faculties[product.id % faculties.length];

  // Debouncing / Trottling using useRef to prevent double clicks
  const isPressing = useRef(false);
  const handlePress = () => {
    if (isPressing.current) return;
    isPressing.current = true;
    onPress();
    setTimeout(() => {
      isPressing.current = false;
    }, 1000); // 1-second lock window
  };

  const formatPrice = (price) => {
    const rupiahVal = Math.round(price * 15000);
    return `Rp ${rupiahVal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={handlePress}
      style={styles.card}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onWishlistPress}
          style={styles.wishlistButton}
        >
          <Ionicons
            name={isWishlisted ? 'favorite' : 'favorite-border'}
            size={18}
            color={COLORS.onBackground}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.detailsContainer}>
        <View>
          <Text style={styles.title} numberOfLines={2}>
            {product.title}
          </Text>
          <Text style={styles.faculty}>
            {faculty}
          </Text>
        </View>
        <Text style={styles.price}>
          {formatPrice(product.price)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.surfaceContainerLowest,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    margin: 6,
  },
  imageContainer: {
    height: 140,
    width: '100%',
    backgroundColor: COLORS.surfaceVariant,
    borderBottomWidth: BORDERS.width,
    borderColor: BORDERS.color,
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  wishlistButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.surface,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    borderRadius: 9999,
    padding: 6,
    zIndex: 10,
  },
  detailsContainer: {
    padding: 10,
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
    gap: 8,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: COLORS.onBackground,
    lineHeight: 18,
  },
  faculty: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  price: {
    fontFamily: 'Montserrat-ExtraBold',
    fontSize: 16,
    color: COLORS.secondary,
  },
});
