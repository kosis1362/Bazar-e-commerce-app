import { ProductCard } from "@/components/product-card";
import {
  BorderRadius,
  Colors,
  FontSizes,
  LetterSpacing,
  Spacing,
} from "@/constants/colors";
import { useCart } from "@/context/CartContext";
import { productsAPI } from "@/services/api";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
  category?: string;
}

export default function ExploreScreen() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category?.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, products]);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const data = await productsAPI.getAll();
      const productList = Array.isArray(data) ? data : data.products || [];
      setProducts(productList);
      setFilteredProducts(productList);
    } catch (error) {
      console.error("Failed to fetch products:", error);
      const demoProducts = [
        {
          id: "1",
          name: "Wireless Headphones",
          price: 1999,
          image: "/assets/images/p1.png",
          category: "Electronics",
        },
        {
          id: "2",
          name: "Smart Watch",
          price: 4999,
          image: "/assets/images/p2.png",
          category: "Electronics",
        },
        {
          id: "3",
          name: "Running Shoes",
          price: 2499,
          image: "/assets/images/p3.png",
          category: "Fashion",
        },
        {
          id: "4",
          name: "Backpack",
          price: 1299,
          image: "/assets/images/p4.png",
          category: "Fashion",
        },
      ];
      setProducts(demoProducts);
      setFilteredProducts(demoProducts);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = async (product: Product) => {
    await addToCart(product, 1);
    Alert.alert("Success", `${product.name} added to cart!`);
  };

  const handleProductPress = (product: Product) => {
    router.push(`/(tabs)/product/${product.id}`);
  };

  const renderProduct = ({ item, index }: { item: Product; index: number }) => (
    <ProductCard
      product={item}
      onPress={() => handleProductPress(item)}
      onAddToCart={() => handleAddToCart(item)}
      index={index}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View entering={FadeInDown.springify()} style={styles.header}>
        <Text style={styles.title}>EXPLORE</Text>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color={Colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search clothes..."
            placeholderTextColor={Colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons
                name="close-circle"
                size={20}
                color={Colors.textMuted}
              />
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>

      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.productsContainer}
        columnWrapperStyle={styles.productRow}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="search-outline"
              size={64}
              color={Colors.textMuted}
            />
            <Text style={styles.emptyText}>
              {searchQuery
                ? "No products found"
                : "Start searching for products"}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  title: {
    fontSize: FontSizes.lg,
    fontWeight: "400",
    color: Colors.text,
    letterSpacing: LetterSpacing.wider,
    textAlign: "center",
    textTransform: "uppercase",
    marginBottom: Spacing.lg,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: BorderRadius.none,
    paddingHorizontal: Spacing.lg,
    height: 48,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSizes.sm,
    color: Colors.text,
    height: "100%",
  },
  productsContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  productRow: {
    justifyContent: "space-between",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.xxl * 2,
  },
  emptyText: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginTop: Spacing.md,
    textAlign: "center",
    letterSpacing: LetterSpacing.wide,
  },
});
