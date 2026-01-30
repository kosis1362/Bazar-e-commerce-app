import { CartItem } from "@/components/cart-item";
import {
    Colors,
    FontSizes,
    LetterSpacing,
    Spacing
} from "@/constants/colors";
import { useCart } from "@/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CartScreen() {
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } =
    useCart();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    Alert.alert("CHECKOUT", "Proceed to payment?", [
      { text: "CANCEL", style: "cancel" },
      {
        text: "CONFIRM",
        onPress: () => {
          Alert.alert("SUCCESS", "Order placed!");
          clearCart();
        },
      },
    ]);
  };

  const renderCartItem = ({ item, index }: { item: any; index: number }) => (
    <CartItem
      item={item}
      index={index}
      onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
      onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
      onRemove={() => removeFromCart(item.id)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>CART</Text>
      </View>

      {cart.length > 0 ? (
        <>
          <FlatList
            data={cart}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.cartList}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.footer}>
            <View style={styles.divider} />
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>EST. TOTAL</Text>
              <Text style={styles.totalValue}>
                ₹{cartTotal.toLocaleString()}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={handleCheckout}
            >
              <Ionicons
                name="bag-check-outline"
                size={20}
                color={Colors.textWhite}
              />
              <Text style={styles.checkoutText}>CHECKOUT</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="bag-outline" size={64} color={Colors.textMuted} />
          <Text style={styles.emptyTitle}>YOUR CART IS EMPTY</Text>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => Alert.alert("STAY TUNED", "Redirecting to Home...")}
          >
            <Text style={styles.continueText}>CONTINUE SHOPPING</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingVertical: Spacing.md,
    alignItems: "center",
  },
  title: {
    fontSize: FontSizes.lg,
    fontWeight: "400",
    color: Colors.text,
    letterSpacing: LetterSpacing.widest,
  },
  cartList: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 40,
  },
  footer: {
    padding: Spacing.lg,
    backgroundColor: Colors.background,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginBottom: Spacing.lg,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  totalLabel: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    letterSpacing: LetterSpacing.wider,
  },
  totalValue: {
    fontSize: FontSizes.lg,
    color: Colors.secondary,
    fontWeight: "400",
    letterSpacing: LetterSpacing.wide,
  },
  checkoutButton: {
    backgroundColor: Colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    gap: Spacing.sm,
  },
  checkoutText: {
    color: Colors.textWhite,
    fontSize: FontSizes.sm,
    fontWeight: "400",
    letterSpacing: LetterSpacing.widest,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.xxl,
  },
  emptyTitle: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginTop: Spacing.lg,
    letterSpacing: LetterSpacing.wider,
  },
  continueButton: {
    marginTop: Spacing.xl,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  continueText: {
    fontSize: FontSizes.xs,
    color: Colors.text,
    letterSpacing: LetterSpacing.wider,
  },
});
