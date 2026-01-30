import {
    BorderRadius,
    Colors,
    FontSizes,
    LetterSpacing,
    Spacing,
} from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import React from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

interface MenuItem {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showArrow?: boolean;
  color?: string;
}

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            await logout();
            // Navigate to auth screen
            router.replace("/auth");
          } catch (e) {
            console.log("Logout error", e);
            router.replace("/auth");
          }
        },
      },
    ]);
  };

  const menuItems: MenuItem[] = [
    {
      id: "1",
      icon: "person-outline",
      title: "Edit Profile",
      subtitle: "Update your personal information",
      onPress: () => Alert.alert("Edit Profile", "Coming soon!"),
      showArrow: true,
    },
    {
      id: "2",
      icon: "location-outline",
      title: "Shipping Address",
      subtitle: "Manage your delivery addresses",
      onPress: () => Alert.alert("Addresses", "Coming soon!"),
      showArrow: true,
    },
    {
      id: "3",
      icon: "card-outline",
      title: "Payment Methods",
      subtitle: "Manage your payment options",
      onPress: () => Alert.alert("Payment", "Coming soon!"),
      showArrow: true,
    },
    {
      id: "4",
      icon: "receipt-outline",
      title: "Order History",
      subtitle: "View your past orders",
      onPress: () => Alert.alert("Orders", "Coming soon!"),
      showArrow: true,
    },
    {
      id: "5",
      icon: "notifications-outline",
      title: "Notifications",
      subtitle: "Manage notification preferences",
      onPress: () => Alert.alert("Notifications", "Coming soon!"),
      showArrow: true,
    },
    {
      id: "6",
      icon: "help-circle-outline",
      title: "Help & Support",
      subtitle: "Get help with your orders",
      onPress: () => Alert.alert("Support", "Coming soon!"),
      showArrow: true,
    },
  ];

  const renderMenuItem = (item: MenuItem, index: number) => (
    <Animated.View
      key={item.id}
      entering={FadeInRight.delay(index * 50).springify()}
    >
      <TouchableOpacity style={styles.menuItem} onPress={item.onPress}>
        <View style={styles.menuIconContainer}>
          <Ionicons
            name={item.icon}
            size={22}
            color={item.color || Colors.text}
          />
        </View>
        <View style={styles.menuContent}>
          <Text style={[styles.menuTitle, item.color && { color: item.color }]}>
            {item.title.toUpperCase()}
          </Text>
        </View>
        {item.showArrow && (
          <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
        )}
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header with Black Background */}
        <Animated.View
          entering={FadeInDown.springify()}
          style={styles.headerContainer}
        >
          <View style={styles.header}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </Text>
              </View>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>
                {user?.name?.toUpperCase() || "GUEST USER"}
              </Text>
              <Text style={styles.userEmail}>
                {user?.email || "guest@example.com"}
              </Text>
              <View style={styles.roleBadge}>
                <Text style={styles.roleText}>
                  {user?.role === "admin" ? "ADMIN" : "CUSTOMER"}
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Stats */}
        <Animated.View
          entering={FadeInDown.delay(100).springify()}
          style={styles.statsContainer}
        >
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>ORDERS</Text>
            <Text style={styles.statNumber}>12</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>WISHLIST</Text>
            <Text style={styles.statNumber}>8</Text>
          </View>
        </Animated.View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => renderMenuItem(item, index))}
        </View>

        {/* Logout Button */}
        <Animated.View
          entering={FadeInDown.delay(300).springify()}
          style={styles.logoutContainer}
        >
          {/* <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons
              name="log-out-outline"
              size={20}
              color={Colors.textMuted}
            />
            <Text style={styles.logoutButtonText}>LOGOUT</Text>
          </Pressable> */}
          <Link href="/auth" asChild>
            <Pressable
              style={{
                backgroundColor: "black",
                width: 100,
                height: 40,
                borderRadius: 8,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "white" }}>LOGOUT</Text>
            </Pressable>
          </Link>
        </Animated.View>

        {/* App Version */}
        <View style={styles.footer}>
          <Text style={styles.brandName}>BAZAR</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerContainer: {
    backgroundColor: "#000000",
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    flexDirection: "row",
    alignItems: "center",
  },
  avatarContainer: {
    marginRight: Spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#333333",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#444444",
  },
  avatarText: {
    fontSize: FontSizes.xxl,
    fontWeight: "400",
    color: "#FFFFFF",
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: FontSizes.md,
    fontWeight: "500",
    color: "#FFFFFF",
    letterSpacing: LetterSpacing.wider,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: FontSizes.sm,
    color: "#AAAAAA",
    marginBottom: Spacing.sm,
  },
  roleBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#333333",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.none,
    borderWidth: 1,
    borderColor: "#444444",
  },
  roleText: {
    fontSize: 10,
    color: "#AAAAAA",
    letterSpacing: LetterSpacing.wider,
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: FontSizes.lg,
    fontWeight: "500",
    color: Colors.text,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.textMuted,
    letterSpacing: LetterSpacing.wider,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
  },
  menuContainer: {
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  menuIconContainer: {
    width: 32,
    marginRight: Spacing.md,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: FontSizes.sm,
    fontWeight: "400",
    color: Colors.text,
    letterSpacing: LetterSpacing.wide,
  },
  logoutContainer: {
    marginTop: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  logoutButtonText: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
    letterSpacing: LetterSpacing.widest,
  },
  footer: {
    alignItems: "center",
    paddingVertical: Spacing.xxl,
  },
  brandName: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: LetterSpacing.widest,
    color: Colors.border,
  },
});
