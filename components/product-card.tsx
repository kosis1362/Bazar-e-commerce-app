import {
    BorderRadius,
    Colors,
    FontSizes,
    LetterSpacing,
    Spacing,
} from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Dimensions,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, {
    FadeInDown,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - Spacing.lg * 2 - Spacing.md) / 2;

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string | number; // string for URLs, number for require() local images
    description?: string;
    category?: string;
  };
  onPress: () => void;
  onAddToCart: () => void;
  index?: number;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  onAddToCart,
  index = 0,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100).springify()}
      style={styles.cardContainer}
    >
      <AnimatedTouchable
        style={[styles.card, animatedStyle]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
      >
        <View style={styles.imageContainer}>
          <Image
            source={
              typeof product.image === "string"
                ? { uri: product.image }
                : product.image
            }
            style={styles.image}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={styles.wishlistButton}
            onPress={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
          >
            <Ionicons name="heart-outline" size={18} color={Colors.text} />
          </TouchableOpacity>
        </View>
        <View style={styles.details}>
          {product.category && (
            <Text style={styles.category}>
              {product.category.toUpperCase()}
            </Text>
          )}
          <Text style={styles.name} numberOfLines={1}>
            {product.name}
          </Text>
          <Text style={styles.price}>₹{product.price.toLocaleString()}</Text>
        </View>
      </AnimatedTouchable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: CARD_WIDTH,
    marginBottom: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.background,
  },
  imageContainer: {
    position: "relative",
    backgroundColor: Colors.backgroundDark,
  },
  image: {
    width: "100%",
    height: CARD_WIDTH * 1.3,
    backgroundColor: Colors.backgroundDark,
  },
  wishlistButton: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    paddingTop: Spacing.sm,
    paddingHorizontal: 2,
  },
  name: {
    fontSize: FontSizes.sm,
    fontWeight: "400",
    color: Colors.text,
    marginBottom: Spacing.xs,
    letterSpacing: LetterSpacing.normal,
  },
  category: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    marginBottom: Spacing.xs,
    letterSpacing: LetterSpacing.wider,
  },
  price: {
    fontSize: FontSizes.sm,
    fontWeight: "400",
    color: Colors.secondary,
  },
});
