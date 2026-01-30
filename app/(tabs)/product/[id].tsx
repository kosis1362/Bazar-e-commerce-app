import {
    BorderRadius,
    Colors,
    FontSizes,
    LetterSpacing,
    Spacing,
} from "@/constants/colors";
import { useCart as useActualCart } from "@/context/CartContext";
import { productsAPI } from "@/services/api";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
  category?: string;
}

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useActualCart();

  useEffect(() => {
    if (!id) return;
    (async () => {
      setLoading(true);
      const p = await productsAPI.getById(String(id));
      setProduct(p as Product | null);
      setLoading(false);
    })();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="small" color={Colors.primary} />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>PRODUCT NOT FOUND</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>GO BACK</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backIcon}
          >
            <Ionicons name="chevron-back" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
        <Image source={{ uri: product.image }} style={styles.image} />
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{product.name.toUpperCase()}</Text>
            <TouchableOpacity>
              <Ionicons name="share-outline" size={22} color={Colors.text} />
            </TouchableOpacity>
          </View>

          <Text style={styles.price}>₹{product.price.toLocaleString()}</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>DESCRIPTION</Text>
            <Text style={styles.description}>
              {product.description ||
                "A luxury piece crafted with the finest materials for a timeless look and comfortable feel."}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={async () => {
            await addToCart(product, 1);
            router.push("/(tabs)/cart");
          }}
        >
          <Ionicons name="add" size={20} color={Colors.textWhite} />
          <Text style={styles.addText}>ADD TO BASKET</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
  },
  backIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    alignItems: "center",
    justifyContent: "center",
  },
  image: { width: "100%", height: 450, backgroundColor: Colors.backgroundDark },
  content: { padding: Spacing.lg },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: FontSizes.lg,
    fontWeight: "400",
    color: Colors.text,
    letterSpacing: LetterSpacing.wider,
    flex: 1,
    marginRight: Spacing.md,
  },
  price: {
    fontSize: FontSizes.lg,
    fontWeight: "400",
    color: Colors.secondary,
    marginBottom: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.xs,
    fontWeight: "500",
    color: Colors.text,
    letterSpacing: LetterSpacing.widest,
    marginBottom: 8,
  },
  description: {
    fontSize: FontSizes.sm,
    color: Colors.textLight,
    lineHeight: 22,
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    backgroundColor: Colors.background,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: BorderRadius.none,
    gap: Spacing.sm,
  },
  addText: {
    color: Colors.textWhite,
    fontWeight: "400",
    fontSize: FontSizes.sm,
    letterSpacing: LetterSpacing.widest,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.lg,
    backgroundColor: Colors.background,
  },
  notFound: {
    color: Colors.textMuted,
    fontSize: FontSizes.sm,
    letterSpacing: LetterSpacing.wider,
    marginBottom: Spacing.md,
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.none,
  },
  backText: {
    color: Colors.textWhite,
    fontWeight: "400",
    letterSpacing: LetterSpacing.wider,
  },
});
