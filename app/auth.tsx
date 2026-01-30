import { Button } from "@/components/ui/button";
import { TextInput } from "@/components/ui/text-input";
import {
    BorderRadius,
    Colors,
    FontSizes,
    LetterSpacing,
    Spacing,
} from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

type AuthMode = "login" | "signup";
const { width } = Dimensions.get("window");

export default function AuthScreen() {
  const { login, signup, isLoading } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const switchMode = () => {
    setMode(mode === "login" ? "signup" : "login");
    setErrors({});
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (mode === "signup" && !name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email/Username is required";
    } else if (mode === "signup" && !/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (mode === "signup" && password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      let result;
      if (mode === "login") {
        result = await login(email, password);
      } else {
        result = await signup(name, email, password);
      }

      if (result.success) {
        router.replace("/(tabs)");
      } else {
        Alert.alert("Error", result.error || "Something went wrong");
      }
    } catch (error) {
      Alert.alert("Error", "An unexpected error occurred");
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Gradient - Warm Fashion Palette */}
      <LinearGradient
        colors={["#F4E1D2", "#E5D3C8"]}
        style={StyleSheet.absoluteFill}
      />

      {/* Decorative Elements - Using accent color */}
      <View style={[styles.bgCircle, styles.bgCircle1]}>
        <LinearGradient
          colors={["rgba(221, 133, 96, 0.3)", "transparent"]}
          style={StyleSheet.absoluteFill}
        />
      </View>
      <View style={[styles.bgCircle, styles.bgCircle2]}>
        <LinearGradient
          colors={["transparent", "rgba(221, 133, 96, 0.2)"]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Section */}
          <Animated.View
            entering={FadeInDown.delay(100).springify()}
            style={styles.headerSection}
          >
            <View style={styles.iconWrapper}>
              <View style={styles.iconBackground}>
                <Ionicons
                  name="bag-handle-outline"
                  size={50}
                  color={Colors.primary}
                />
              </View>
            </View>
            <Text style={styles.mainTitle}>BAZAR</Text>
            <Text style={styles.subtitle}>ESTABLISHED 2026</Text>
          </Animated.View>

          {/* Glass Card - Switched to Light Elegance */}
          <Animated.View
            entering={FadeInUp.delay(200).springify()}
            style={styles.glassCard}
          >
            {/* Tab Switcher */}
            <View style={styles.tabSwitcher}>
              <TouchableOpacity
                style={[styles.tab, mode === "login" && styles.activeTab]}
                onPress={() => mode !== "login" && switchMode()}
              >
                <Text
                  style={[
                    styles.tabText,
                    mode === "login" && styles.activeTabText,
                  ]}
                >
                  LOGIN
                </Text>
              </TouchableOpacity>
              <View style={styles.tabDivider} />
              <TouchableOpacity
                style={[styles.tab, mode === "signup" && styles.activeTab]}
                onPress={() => mode !== "signup" && switchMode()}
              >
                <Text
                  style={[
                    styles.tabText,
                    mode === "signup" && styles.activeTabText,
                  ]}
                >
                  SIGN UP
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formSection}>
              {mode === "signup" && (
                <TextInput
                  label="FULL NAME"
                  placeholder="EX. JANE DOE"
                  value={name}
                  onChangeText={setName}
                  error={errors.name}
                  autoCapitalize="words"
                />
              )}

              <TextInput
                label={mode === "login" ? "EMAIL / USERNAME" : "EMAIL"}
                placeholder={mode === "login" ? "ADMIN" : "JANE@EXAMPLE.COM"}
                value={email}
                onChangeText={setEmail}
                error={errors.email}
                keyboardType={mode === "signup" ? "email-address" : "default"}
                autoCapitalize="none"
              />

              <TextInput
                label="PASSWORD"
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                error={errors.password}
                secureTextEntry
              />

              {mode === "signup" && (
                <TextInput
                  label="CONFIRM PASSWORD"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  error={errors.confirmPassword}
                  secureTextEntry
                />
              )}

              {mode === "login" && (
                <TouchableOpacity style={styles.forgotPasswordContainer}>
                  <Text style={styles.forgotPasswordText}>
                    FORGOT PASSWORD?
                  </Text>
                </TouchableOpacity>
              )}

              <Button
                title={mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}
                onPress={handleSubmit}
                loading={isLoading}
                size="large"
                style={styles.primaryButton}
              />
            </View>

            {/* Social Login */}
            <View style={styles.dividerSection}>
              <View style={styles.dividerLineSmall} />
              <Text style={styles.orText}>OR CONNECT WITH</Text>
              <View style={styles.dividerLineSmall} />
            </View>

            <View style={styles.socialButtonsRow}>
              <TouchableOpacity style={styles.modernSocialButton}>
                <Ionicons name="logo-google" size={24} color={Colors.text} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.modernSocialButton}>
                <Ionicons name="logo-apple" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Footer Section */}
          <View style={styles.footerSection}>
            <Text style={styles.footerText}>
              {mode === "login"
                ? "DON'T HAVE AN ACCOUNT? "
                : "ALREADY HAVE AN ACCOUNT? "}
            </Text>
            <TouchableOpacity onPress={switchMode}>
              <Text style={styles.footerLink}>
                {mode === "login" ? "SIGN UP" : "LOG IN"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4E1D2",
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },

  /* Header Section */
  headerSection: {
    alignItems: "center",
    marginBottom: Spacing.lg,
    marginTop: Spacing.md,
  },
  iconWrapper: {
    marginBottom: Spacing.md,
  },
  iconBackground: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.05)",
    backgroundColor: "rgba(255, 255, 255, 0.5)",
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000000",
    letterSpacing: LetterSpacing.widest,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    fontWeight: "600",
    letterSpacing: LetterSpacing.wide,
  },

  /* Glass Card */
  glassCard: {
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.03)",
  },

  /* Tab Switcher */
  tabSwitcher: {
    flexDirection: "row",
    backgroundColor: "rgba(0, 0, 0, 0.05)",
    borderRadius: BorderRadius.md,
    padding: Spacing.xs,
    marginBottom: Spacing.xl,
    alignItems: "center",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  activeTab: {
    backgroundColor: "#000000",
  },
  tabText: {
    fontSize: FontSizes.sm,
    fontWeight: "600",
    color: Colors.textMuted,
    letterSpacing: LetterSpacing.wide,
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  tabDivider: {
    width: 1,
    height: 15,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    marginHorizontal: 4,
  },

  /* Form Section */
  formSection: {
    marginBottom: Spacing.md,
  },

  /* Forgot Password */
  forgotPasswordContainer: {
    alignSelf: "flex-end",
    marginBottom: Spacing.lg,
    marginTop: -Spacing.sm,
  },
  forgotPasswordText: {
    fontSize: 11,
    color: Colors.secondary,
    fontWeight: "600",
    letterSpacing: 0.5,
  },

  /* Primary Button */
  primaryButton: {
    marginTop: Spacing.md,
    backgroundColor: "#000000",
    borderRadius: BorderRadius.none,
  },

  /* Divider Section */
  dividerSection: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: Spacing.xl,
  },
  dividerLineSmall: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
  orText: {
    marginHorizontal: Spacing.md,
    fontSize: 9,
    color: Colors.textMuted,
    fontWeight: "700",
    letterSpacing: 1,
  },

  /* Social Login */
  socialButtonsRow: {
    flexDirection: "row",
    gap: Spacing.lg,
    justifyContent: "center",
  },
  modernSocialButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(0, 0, 0, 0.03)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.05)",
  },

  /* Footer */
  footerSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: Spacing.md,
  },
  footerText: {
    fontSize: 11,
    color: Colors.textMuted,
    letterSpacing: 0.5,
  },
  footerLink: {
    fontSize: 11,
    color: Colors.secondary,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  /* Decoration */
  bgCircle: {
    position: "absolute",
    borderRadius: 200,
  },
  bgCircle1: {
    top: -50,
    right: -50,
    width: 250,
    height: 250,
  },
  bgCircle2: {
    bottom: -100,
    left: -100,
    width: 300,
    height: 300,
  },
});
