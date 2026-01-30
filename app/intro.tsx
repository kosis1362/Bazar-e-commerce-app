import { Colors, FontSizes } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect } from "react";
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSpring,
    withTiming,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function IntroScreen() {
  const logoScale = useSharedValue(0.8);
  const titleOpacity = useSharedValue(0);
  const titleTranslateY = useSharedValue(20);
  const subtitleOpacity = useSharedValue(0);
  const buttonOpacity = useSharedValue(0);

  useEffect(() => {
    logoScale.value = withSpring(1);
    titleOpacity.value = withDelay(400, withTiming(1, { duration: 800 }));
    titleTranslateY.value = withDelay(400, withSpring(0));
    subtitleOpacity.value = withDelay(800, withTiming(1, { duration: 800 }));
    buttonOpacity.value = withDelay(1200, withTiming(1, { duration: 800 }));
  }, []);

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleTranslateY.value }],
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
  }));

  const handleGetStarted = async () => {
    try {
      await AsyncStorage.setItem("hasSeenIntro", "true");
      router.replace("/auth");
    } catch (error) {
      router.replace("/auth");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoRow}>
          <View style={styles.line} />
          <Ionicons name="diamond-outline" size={32} color={Colors.text} />
          <View style={styles.line} />
        </View>

        <Animated.View style={[styles.titleContainer, titleAnimatedStyle]}>
          <Text style={styles.brandTitle}>BAZAR</Text>
          <View style={styles.brandDivider} />
        </Animated.View>

        <Animated.View
          style={[styles.subtitleContainer, subtitleAnimatedStyle]}
        >
          <Text style={styles.subtitle}>ELEVATE YOUR STYLE</Text>
          <Text style={styles.description}>
            Discover the latest trends in high-end fashion design. Crafted for
            the minimalist.
          </Text>
        </Animated.View>

        <Animated.View style={[styles.buttonWrapper, buttonAnimatedStyle]}>
          <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
            <Text style={styles.buttonText}>EXPLORE NOW</Text>
            <Ionicons name="arrow-forward" size={18} color={Colors.textWhite} />
          </TouchableOpacity>
        </Animated.View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>EST. 2024</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginBottom: 40,
  },
  line: {
    height: 1,
    width: 60,
    backgroundColor: Colors.border,
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: "400",
    color: Colors.text,
    letterSpacing: 8,
    textAlign: "center",
  },
  brandDivider: {
    height: 1,
    width: 40,
    backgroundColor: Colors.secondary,
    marginTop: 15,
  },
  subtitleContainer: {
    alignItems: "center",
  },
  subtitle: {
    fontSize: FontSizes.sm,
    fontWeight: "500",
    color: Colors.text,
    letterSpacing: 4,
    marginBottom: 20,
  },
  description: {
    fontSize: FontSizes.sm,
    color: Colors.textLight,
    textAlign: "center",
    lineHeight: 24,
    letterSpacing: 1,
  },
  buttonWrapper: {
    marginTop: 60,
    width: "100%",
  },
  button: {
    backgroundColor: Colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 12,
  },
  buttonText: {
    color: Colors.textWhite,
    fontSize: FontSizes.sm,
    fontWeight: "400",
    letterSpacing: 4,
  },
  footer: {
    paddingBottom: 40,
    alignItems: "center",
  },
  footerText: {
    fontSize: 10,
    color: Colors.textMuted,
    letterSpacing: 2,
  },
});
