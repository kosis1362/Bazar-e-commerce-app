import { ProductCard } from "@/components/product-card";
import {
  BorderRadius,
  Colors,
  FontSizes,
  LetterSpacing,
  Spacing,
} from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeInLeft,
  FadeInRight,
  FadeOutLeft,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

// Local product images from assets folder
// Images are imported using require() which is the standard way in React Native
// Path: @/assets/images/p1.jpg through p6.jpg
const productImages: { [key: string]: any } = {
  p1: require("@/assets/images/p1.jpg"),
  p2: require("@/assets/images/p2.jpg"),
  p3: require("@/assets/images/p3.jpg"),
  p4: require("@/assets/images/p4.jpg"),
  p5: require("@/assets/images/p5.jpg"),
  p6: require("@/assets/images/p6.jpg"),
};

// Slider/Banner Data - using local images from assets/images folder
const sliderData = [
  {
    id: "1",
    title: "SUMMER COLLECTION",
    subtitle: "Up to 50% Off",
    image: require("@/assets/images/p1.jpg"),
    buttonText: "SHOP NOW",
  },
  {
    id: "2",
    title: "NEW ARRIVALS",
    subtitle: "Exclusive Styles",
    image: require("@/assets/images/p2.jpg"),
    buttonText: "EXPLORE",
  },
  {
    id: "3",
    title: "ACCESSORIES",
    subtitle: "Complete Your Look",
    image: require("@/assets/images/p3.jpg"),
    buttonText: "DISCOVER",
  },
];

// Menu Items for Drawer
const menuItems = [
  { id: "1", icon: "home-outline" as const, label: "Home", route: "/(tabs)" },
  {
    id: "2",
    icon: "grid-outline" as const,
    label: "Categories",
    route: "/(tabs)/explore",
  },
  {
    id: "3",
    icon: "heart-outline" as const,
    label: "Wishlist",
    route: "/(tabs)/wishlist",
  },
  {
    id: "4",
    icon: "bag-outline" as const,
    label: "My Orders",
    route: "/(tabs)/orders",
  },
  {
    id: "5",
    icon: "gift-outline" as const,
    label: "Offers",
    route: "/(tabs)/offers",
  },
  {
    id: "6",
    icon: "person-outline" as const,
    label: "Profile",
    route: "/(tabs)/profile",
  },
  {
    id: "7",
    icon: "settings-outline" as const,
    label: "Settings",
    route: "/(tabs)/settings",
  },
  {
    id: "8",
    icon: "help-circle-outline" as const,
    label: "Help & Support",
    route: "/(tabs)/help",
  },
];

interface Product {
  id: string;
  name: string;
  price: number;
  image: string | number; // string for URLs, number for require() local images
  description?: string;
  category?: string;
}

interface Category {
  id: string;
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const categories: Category[] = [
  { id: "1", name: "All", icon: "grid-outline" },
  { id: "2", name: "Apparel", icon: "shirt-outline" },
  { id: "3", name: "Shoes", icon: "walk-outline" },
  { id: "4", name: "Bags", icon: "bag-handle-outline" },
  { id: "5", name: "Accessory", icon: "watch-outline" },
];

export default function HomeScreen() {
  const { user } = useAuth();
  const { addToCart, cartCount } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [menuVisible, setMenuVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollY = useSharedValue(0);
  const sliderRef = useRef<FlatList>(null);

  // Auto-slide for carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const nextSlide = (prev + 1) % sliderData.length;
        sliderRef.current?.scrollToIndex({ index: nextSlide, animated: true });
        return nextSlide;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 100], [1, 0.9]),
  }));

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      // Using local demo products with images from assets/images folder
      // Comment out the API call and use local images instead
      // const data = await productsAPI.getAll();
      // setProducts(Array.isArray(data) ? data : (data as any).products || []);

      // Demo products with local images from assets/images folder
      setProducts([
        {
          id: "1",
          name: "Wireless Headphones",
          price: 1999,
          image: productImages.p1,
          category: "Electronics",
        },
        {
          id: "2",
          name: "Smart Watch",
          price: 4999,
          image: productImages.p2,
          category: "Electronics",
        },
        {
          id: "3",
          name: "Running Shoes",
          price: 2499,
          image: productImages.p3,
          category: "Fashion",
        },
        {
          id: "4",
          name: "Backpack",
          price: 1299,
          image: productImages.p4,
          category: "Fashion",
        },
        {
          id: "5",
          name: "Sunglasses",
          price: 899,
          image: productImages.p5,
          category: "Fashion",
        },
        {
          id: "6",
          name: "Bluetooth Speaker",
          price: 1599,
          image: productImages.p6,
          category: "Electronics",
        },
      ]);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  }, []);

  const handleAddToCart = async (product: Product) => {
    await addToCart(product, 1);
    Alert.alert("Success", `${product.name} added to cart!`);
  };

  const handleProductPress = (product: Product) => {
    router.push(`/(tabs)/product/${product.id}`);
  };

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const renderProduct = ({ item, index }: { item: Product; index: number }) => (
    <ProductCard
      product={item}
      onPress={() => handleProductPress(item)}
      onAddToCart={() => handleAddToCart(item)}
      index={index}
    />
  );

  // Admin Dashboard
  if (user?.role === "admin") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.adminHeader}>
          <Text style={styles.adminTitle}>Admin Dashboard</Text>
          <Text style={styles.adminSubtitle}>Welcome back, {user.name}</Text>
        </View>

        <ScrollView
          style={styles.adminContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.statsContainer}>
            <Animated.View
              entering={FadeInDown.delay(100)}
              style={styles.statCard}
            >
              <LinearGradient
                colors={[Colors.primary, Colors.primaryLight]}
                style={styles.statGradient}
              >
                <Ionicons
                  name="cube-outline"
                  size={32}
                  color={Colors.textWhite}
                />
                <Text style={styles.statNumber}>{products.length}</Text>
                <Text style={styles.statLabel}>Products</Text>
              </LinearGradient>
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(200)}
              style={styles.statCard}
            >
              <LinearGradient
                colors={[Colors.success, "#34D399"]}
                style={styles.statGradient}
              >
                <Ionicons
                  name="cart-outline"
                  size={32}
                  color={Colors.textWhite}
                />
                <Text style={styles.statNumber}>156</Text>
                <Text style={styles.statLabel}>Orders</Text>
              </LinearGradient>
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(300)}
              style={styles.statCard}
            >
              <LinearGradient
                colors={[Colors.info, "#60A5FA"]}
                style={styles.statGradient}
              >
                <Ionicons
                  name="people-outline"
                  size={32}
                  color={Colors.textWhite}
                />
                <Text style={styles.statNumber}>48</Text>
                <Text style={styles.statLabel}>Users</Text>
              </LinearGradient>
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(400)}
              style={styles.statCard}
            >
              <LinearGradient
                colors={[Colors.warning, "#FBBF24"]}
                style={styles.statGradient}
              >
                <Ionicons
                  name="cash-outline"
                  size={32}
                  color={Colors.textWhite}
                />
                <Text style={styles.statNumber}>₹2.4L</Text>
                <Text style={styles.statLabel}>Revenue</Text>
              </LinearGradient>
            </Animated.View>
          </View>

          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons
                name="add-circle-outline"
                size={28}
                color={Colors.primary}
              />
              <Text style={styles.actionText}>Add Product</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons name="list-outline" size={28} color={Colors.primary} />
              <Text style={styles.actionText}>View Orders</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons
                name="analytics-outline"
                size={28}
                color={Colors.primary}
              />
              <Text style={styles.actionText}>Analytics</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // User Home Screen
  return (
    <SafeAreaView style={styles.container}>
      {/* Side Menu Drawer */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="none"
        onRequestClose={() => setMenuVisible(false)}
      >
        <View style={styles.menuOverlay}>
          <Pressable
            style={styles.menuBackdrop}
            onPress={() => setMenuVisible(false)}
          />
          <Animated.View
            entering={FadeInLeft.duration(300)}
            exiting={FadeOutLeft.duration(200)}
            style={styles.menuDrawer}
          >
            <View style={styles.menuHeader}>
              <View style={styles.menuUserAvatar}>
                <Ionicons name="person" size={32} color={Colors.textWhite} />
              </View>
              <Text style={styles.menuUserName}>{user?.name || "Guest"}</Text>
              <Text style={styles.menuUserEmail}>
                {user?.email || "Sign in to continue"}
              </Text>
            </View>

            <ScrollView style={styles.menuItems}>
              {menuItems.map((item, index) => (
                <Animated.View
                  key={item.id}
                  entering={FadeInLeft.delay(index * 50)}
                >
                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => {
                      setMenuVisible(false);
                      // Navigate based on route
                      if (item.route === "/(tabs)") {
                        // Already on home
                      } else if (item.route === "/(tabs)/profile") {
                        router.push("/(tabs)/profile");
                      } else if (item.route === "/(tabs)/explore") {
                        router.push("/(tabs)/explore");
                      }
                    }}
                  >
                    <View style={styles.menuItemIcon}>
                      <Ionicons
                        name={item.icon}
                        size={22}
                        color={Colors.text}
                      />
                    </View>
                    <Text style={styles.menuItemLabel}>{item.label}</Text>
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={Colors.textMuted}
                    />
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </ScrollView>

            <View style={styles.menuFooter}>
              <TouchableOpacity style={styles.menuFooterItem}>
                <Ionicons
                  name="log-out-outline"
                  size={20}
                  color={Colors.error}
                />
                <Text style={[styles.menuFooterText, { color: Colors.error }]}>
                  Logout
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>

      {/* Header */}
      <Animated.View style={[styles.header, headerAnimatedStyle]}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setMenuVisible(true)}
          >
            <Ionicons name="menu-outline" size={24} color={Colors.text} />
          </TouchableOpacity>

          <Text style={styles.brandName}>BAZAR</Text>

          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="search-outline" size={22} color={Colors.text} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => router.push("/(tabs)/cart")}
            >
              <Ionicons name="bag-outline" size={22} color={Colors.text} />
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      {/* Products Grid with Header Components */}
      <Animated.FlatList
        ListHeaderComponent={
          <>
            {/* Hero Slider */}
            <View style={styles.sliderContainer}>
              <FlatList
                ref={sliderRef}
                data={sliderData}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                onMomentumScrollEnd={(e) => {
                  const index = Math.floor(
                    e.nativeEvent.contentOffset.x / width,
                  );
                  setCurrentSlide(index);
                }}
                renderItem={({ item }) => (
                  <View style={styles.slide}>
                    <Image
                      source={item.image}
                      style={styles.slideImage}
                      resizeMode="cover"
                    />
                    <LinearGradient
                      colors={["transparent", "rgba(0,0,0,0.7)"]}
                      style={styles.slideGradient}
                    >
                      <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
                      <Text style={styles.slideTitle}>{item.title}</Text>
                      <TouchableOpacity style={styles.slideButton}>
                        <Text style={styles.slideButtonText}>
                          {item.buttonText}
                        </Text>
                      </TouchableOpacity>
                    </LinearGradient>
                  </View>
                )}
              />
              {/* Slider Indicators */}
              <View style={styles.sliderIndicators}>
                {sliderData.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.indicator,
                      currentSlide === index && styles.indicatorActive,
                    ]}
                  />
                ))}
              </View>
            </View>

            {/* Categories */}
            <View style={styles.categoriesContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoriesContent}
              >
                {categories.map((category, index) => (
                  <Animated.View
                    key={category.id}
                    entering={FadeInRight.delay(index * 100).springify()}
                  >
                    <TouchableOpacity
                      style={[
                        styles.categoryButton,
                        selectedCategory === category.name &&
                          styles.categoryButtonActive,
                      ]}
                      onPress={() => setSelectedCategory(category.name)}
                    >
                      <Text
                        style={[
                          styles.categoryText,
                          selectedCategory === category.name &&
                            styles.categoryTextActive,
                        ]}
                      >
                        {category.name.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  </Animated.View>
                ))}
              </ScrollView>
            </View>

            {/* Section Title */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>NEW ARRIVAL</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
          </>
        }
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.productsContainer}
        columnWrapperStyle={styles.productRow}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cube-outline" size={64} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No products found</Text>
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
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    zIndex: 10,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 60,
  },
  brandName: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: LetterSpacing.widest,
    color: Colors.text,
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  iconButton: {
    padding: Spacing.xs,
    position: "relative",
  },
  cartBadge: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: Colors.secondary,
    borderRadius: 10,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadgeText: {
    color: Colors.textWhite,
    fontSize: 9,
    fontWeight: "700",
  },
  categoriesContainer: {
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.lg,
  },
  categoryButton: {
    paddingBottom: Spacing.xs,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  categoryButtonActive: {
    borderBottomColor: Colors.secondary,
  },
  categoryText: {
    fontSize: FontSizes.sm,
    fontWeight: "400",
    color: Colors.textMuted,
    letterSpacing: LetterSpacing.wide,
  },
  categoryTextActive: {
    color: Colors.text,
    fontWeight: "500",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: "400",
    color: Colors.text,
    letterSpacing: LetterSpacing.widest,
    textAlign: "center",
  },
  seeAllText: {
    display: "none", // Following the more minimal look for now
  },
  productsContainer: {
    paddingHorizontal: Spacing.lg,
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
    fontSize: FontSizes.md,
    color: Colors.textMuted,
    marginTop: Spacing.md,
  },
  // Admin styles (updated to match theme)
  adminHeader: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
    alignItems: "center",
  },
  adminTitle: {
    fontSize: FontSizes.xl,
    fontWeight: "700",
    color: Colors.textWhite,
    letterSpacing: LetterSpacing.wider,
  },
  adminSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textWhite,
    opacity: 0.8,
    marginTop: Spacing.xs,
  },
  adminContent: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    borderRadius: BorderRadius.sm,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statGradient: {
    padding: Spacing.lg,
    alignItems: "center",
    backgroundColor: Colors.surface,
  },
  statNumber: {
    fontSize: FontSizes.xl,
    fontWeight: "700",
    color: Colors.text,
    marginTop: Spacing.sm,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    letterSpacing: LetterSpacing.wide,
  },
  actionsContainer: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    alignItems: "center",
  },
  actionText: {
    fontSize: FontSizes.xs,
    letterSpacing: LetterSpacing.wide,
    color: Colors.text,
    marginTop: Spacing.sm,
    textAlign: "center",
  },
  // Slider Styles
  sliderContainer: {
    height: 220,
    marginBottom: Spacing.md,
  },
  slide: {
    width: width,
    height: 220,
    position: "relative",
  },
  slideImage: {
    width: "100%",
    height: "100%",
  },
  slideGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "70%",
    justifyContent: "flex-end",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  slideSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textWhite,
    letterSpacing: LetterSpacing.wider,
    opacity: 0.9,
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.textWhite,
    letterSpacing: LetterSpacing.widest,
    marginTop: Spacing.xs,
  },
  slideButton: {
    backgroundColor: Colors.textWhite,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    alignSelf: "flex-start",
    marginTop: Spacing.md,
  },
  slideButtonText: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
    color: Colors.text,
    letterSpacing: LetterSpacing.wider,
  },
  sliderIndicators: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: Spacing.md,
    left: 0,
    right: 0,
    gap: Spacing.xs,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.5)",
  },
  indicatorActive: {
    backgroundColor: Colors.textWhite,
    width: 24,
  },
  // Menu Drawer Styles
  menuOverlay: {
    flex: 1,
    flexDirection: "row",
  },
  menuBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.overlay,
  },
  menuDrawer: {
    width: width * 0.75,
    maxWidth: 300,
    backgroundColor: Colors.background,
    height: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  menuHeader: {
    backgroundColor: Colors.primary,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
  },
  menuUserAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  menuUserName: {
    fontSize: FontSizes.lg,
    fontWeight: "600",
    color: Colors.textWhite,
    letterSpacing: LetterSpacing.wide,
  },
  menuUserEmail: {
    fontSize: FontSizes.sm,
    color: Colors.textWhite,
    opacity: 0.8,
    marginTop: Spacing.xs,
  },
  menuItems: {
    flex: 1,
    paddingTop: Spacing.md,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  menuItemLabel: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.text,
    letterSpacing: LetterSpacing.normal,
  },
  menuFooter: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingVertical: Spacing.md,
  },
  menuFooterItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  menuFooterText: {
    fontSize: FontSizes.md,
    fontWeight: "500",
  },
});
