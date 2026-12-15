
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing fields", "Please enter your email and password.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    // Backend authentication will be added here.
    Alert.alert(
      "Login UI ready",
      "Connect your backend authentication to continue."
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>Sambaad.</Text>
          <Text style={styles.tagline}>
            Your community, your voice.
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.heading}>Welcome Back!</Text>
          <Text style={styles.subtitle}>
            Sign in to stay connected with your community.
          </Text>

          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color="#8B78A8" />
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#A99CB9"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#8B78A8" />
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#A99CB9"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={21}
                color="#8B78A8"
              />
            </Pressable>
          </View>

          <Pressable
            style={styles.forgotContainer}
            onPress={() =>
              Alert.alert("Forgot Password", "Password recovery will be added soon.")
            }
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </Pressable>

          <Pressable style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Login</Text>
            <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
          </Pressable>

          <View style={styles.signupContainer}>
            <Text style={styles.normalText}>
              Don't have an account?{" "}
            </Text>
            <Pressable onPress={() => router.push("/register")}>
              <Text style={styles.signupText}>Sign Up</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footer}>
          Together, let's make our community better.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FC",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 27,
    paddingVertical: 45,
  },
  header: {
    alignItems: "center",
    marginBottom: 48,
  },
  logo: {
    fontSize: 36,
    fontWeight: "800",
    color: "#7041B9",
    letterSpacing: -1,
  },
  tagline: {
    color: "#9586A8",
    fontSize: 14,
    marginTop: 7,
  },
  formContainer: {
    width: "100%",
  },
  heading: {
    fontSize: 29,
    fontWeight: "800",
    color: "#28143D",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#8B8098",
    lineHeight: 21,
    marginBottom: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#39264F",
    marginBottom: 9,
  },
  inputContainer: {
    height: 55,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8DFF1",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 22,
  },
  input: {
    flex: 1,
    marginLeft: 11,
    fontSize: 14,
    color: "#28143D",
  },
  forgotContainer: {
    alignItems: "flex-end",
    marginTop: -8,
    marginBottom: 27,
  },
  forgotText: {
    color: "#7041B9",
    fontWeight: "600",
    fontSize: 13,
  },
  loginButton: {
    height: 55,
    backgroundColor: "#7041B9",
    borderRadius: 13,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    elevation: 3,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },
  normalText: {
    color: "#8B8098",
    fontSize: 14,
  },
  signupText: {
    color: "#7041B9",
    fontWeight: "700",
    fontSize: 14,
  },
  footer: {
    textAlign: "center",
    color: "#A99CB9",
    fontSize: 12,
    marginTop: 55,
  },
});
