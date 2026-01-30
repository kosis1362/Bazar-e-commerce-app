import {
    Colors,
    FontSizes,
    LetterSpacing,
    Spacing
} from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
    FadeInRight,
    FadeOutLeft,
    Layout,
} from "react-native-reanimated";

interface CartItemProps {
  item: {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
  };
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
  index?: number;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
  index = 0,
}) => {
  return (
    <Animated.View
      entering={FadeInRight.delay(index * 100).springify()}
      exiting={FadeOutLeft.springify()}
      layout={Layout.springify()}
      style={styles.container}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.details}>
        <View>
          <Text style={styles.name} numberOfLines={1}>
            {item.name.toUpperCase()}
          </Text>
          <Text style={styles.category}>Collection Piece</Text>
        </View>

        <View style={styles.quantityRow}>
          <View style={styles.quantityControls}>
            <TouchableOpacity style={styles.qtyBtn} onPress={onDecrease}>
              <Ionicons
                name="remove-circle-outline"
                size={22}
                color={Colors.textLight}
              />
            </TouchableOpacity>
            <Text style={styles.quantity}>{item.quantity}</Text>
            <TouchableOpacity style={styles.qtyBtn} onPress={onIncrease}>
              <Ionicons
                name="add-circle-outline"
                size={22}
                color={Colors.textLight}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.price}>₹{item.price.toLocaleString()}</Text>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: Colors.background,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  image: {
    width: 100,
    height: 130,
    backgroundColor: Colors.backgroundDark,
  },
  details: {
    flex: 1,
    marginLeft: Spacing.lg,
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  name: {
    fontSize: FontSizes.sm,
    fontWeight: "400",
    color: Colors.text,
    letterSpacing: LetterSpacing.wider,
  },
  category: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    marginTop: 4,
    letterSpacing: LetterSpacing.wide,
  },
  quantityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  qtyBtn: {
    padding: 2,
  },
  quantity: {
    fontSize: FontSizes.sm,
    fontWeight: "400",
    color: Colors.text,
    minWidth: 20,
    textAlign: "center",
  },
  price: {
    fontSize: FontSizes.sm,
    fontWeight: "400",
    color: Colors.secondary,
    letterSpacing: LetterSpacing.wide,
  },
});
