import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { COLORS, BORDERS } from '../constants/theme';
import ProductCard from '../components/ProductCard';
import { api } from '../services/api';
import { Ionicons } from '@expo/vector-icons';

export default function CatalogScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [wishlist, setWishlist] = useState({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    const productsRes = await api.getProducts();
    const categoriesRes = await api.getCategories();

    if (productsRes.success && categoriesRes.success) {
      setProducts(productsRes.data);
      setFilteredProducts(productsRes.data);
      // Take first 8 categories for better display + 'Semua'
      const readableCategories = categoriesRes.data
        .slice(0, 8)
        .map(cat => cat.charAt(0).toUpperCase() + cat.slice(1));
      setCategories(['Semua', ...readableCategories]);
    } else {
      setError(productsRes.error || categoriesRes.error || 'Gagal memuat data produk');
    }
    setLoading(false);
  };

  useEffect(() => {
    filterAndSearchProducts();
  }, [searchQuery, selectedCategory, products]);

  const filterAndSearchProducts = () => {
    let result = products;

    // Filter by Category
    if (selectedCategory !== 'Semua') {
      result = result.filter(
        (product) =>
          product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
  };

  const handleWishlistPress = (productId) => {
    setWishlist((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Memuat barang kampus...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="alert-circle-outline" size={64} color={COLORS.error} />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadData}>
          <Text style={styles.retryText}>Coba Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.onSurfaceVariant} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari barang kampus..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Category Horizontal Pills */}
      <View style={{ height: 48, marginBottom: 8 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryPill,
                  isSelected ? styles.categoryPillActive : null,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    isSelected ? styles.categoryTextActive : null,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Product List */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            isWishlisted={!!wishlist[item.id]}
            onWishlistPress={() => handleWishlistPress(item.id)}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
          />
        )}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Barang tidak ditemukan</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 12,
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
  searchContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceContainerLowest,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    paddingHorizontal: 12,
    height: 50,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: COLORS.onBackground,
    height: '100%',
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    alignItems: 'center',
    paddingBottom: 4,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    borderRadius: 9999,
    marginRight: 10,
    backgroundColor: COLORS.surfaceContainerLowest,
  },
  categoryPillActive: {
    backgroundColor: COLORS.primaryContainer,
  },
  categoryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: COLORS.onBackground,
  },
  categoryTextActive: {
    color: COLORS.onBackground,
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingBottom: 24,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: COLORS.onSurfaceVariant,
  },
});
