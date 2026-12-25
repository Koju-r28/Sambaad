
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

export default function RegisterScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [role, setRole] = useState<"citizen" | "authority">("citizen");

  const handleRegister = () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert("Missing fields", "Please fill in all fields.");
      return;
    }
    Alert.alert(
  "Registration UI ready",
  `You selected ${role === "citizen" ? "Citizen" : "Authority"} registration.`
  );
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      Alert.alert("Invalid phone", "Enter a valid 10-digit phone number.");
      return;
    }

   if (password.length <= 8) {
  Alert.alert(
    "Weak Password",
    "Password must contain more than 8 characters."
  );
  return;
}

if (!/[!@#$%^&*(),.?":{}|<>_\-+=/\\[\]~`;' ]/.test(password)) {
  Alert.alert(
    "Weak Password",
    "Password must contain at least one special character."
  );
  return;
}

    if (password !== confirmPassword) {
      Alert.alert("Password mismatch", "Your passwords do not match.");
      return;
    }

    // Backend registration will be added here.
    Alert.alert(
      "Registration UI ready",
      "Connect your backend to create your account."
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
            Be a part of your community.
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.heading}>Create Account</Text>
          <Text style={styles.subtitle}>
            Join your community and make your voice heard.
          </Text>
             <Text style={styles.label}>Register As</Text>

<View style={styles.roleContainer}>
  <Pressable
    style={[
      styles.roleCard,
      role === "citizen" && styles.selectedRoleCard,
    ]}
    onPress={() => setRole("citizen")}
  >
    <Ionicons
      name="people-outline"
      size={27}
      color={role === "citizen" ? "#7041B9" : "#8B78A8"}
    />

    <Text
      style={[
        styles.roleTitle,
        role === "citizen" && styles.selectedRoleText,
      ]}
    >
      Citizen
    </Text>

    <Text style={styles.roleDescription}>
      Report issues and connect with your community.
    </Text>

    {role === "citizen" && (
      <Ionicons
        name="checkmark-circle"
        size={20}
        color="#7041B9"
        style={styles.checkIcon}
      />
    )}
  </Pressable>

  <Pressable
    style={[
      styles.roleCard,
      role === "authority" && styles.selectedRoleCard,
    ]}
    onPress={() => setRole("authority")}
  >
    <Ionicons
      name="business-outline"
      size={27}
      color={role === "authority" ? "#7041B9" : "#8B78A8"}
    />

    <Text
      style={[
        styles.roleTitle,
        role === "authority" && styles.selectedRoleText,
      ]}
    >
      Authority
    </Text>

    <Text style={styles.roleDescription}>
      Manage reports and respond to citizens.
    </Text>

    {role === "authority" && (
      <Ionicons
        name="checkmark-circle"
        size={20}
        color="#7041B9"
        style={styles.checkIcon}
      />
    )}
  </Pressable>
</View>

         <TextInput
        style={styles.input}
        placeholder="Enter your full name"
        placeholderTextColor="#A99CB9"
        value={name}
        onChangeText={(text) => {
        const filteredText = text.replace(/[^a-zA-Z\s]/g, "");
        setName(filteredText);
        }}
        autoCapitalize="words"
        />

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

          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="call-outline" size={20} color="#8B78A8" />
            <TextInput
              style={styles.input}
              placeholder="Enter your phone number"
              placeholderTextColor="#A99CB9"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#8B78A8" />
            <TextInput
              style={styles.input}
              placeholder="Create a password"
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
          <Text style={styles.passwordHint}>
          Password must contain:
          {"\n"}• More than 8 characters
          {"\n"}• At least one special character (!@#$%)
          </Text>

          <Text style={styles.label}>Confirm Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#8B78A8" />
            <TextInput
              style={styles.input}
              placeholder="Confirm your password"
              placeholderTextColor="#A99CB9"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
            />
            <Pressable
              onPress={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              <Ionicons
                name={
                  showConfirmPassword
                    ? "eye-off-outline"
                    : "eye-outline"
                }
                size={21}
                color="#8B78A8"
              />
            </Pressable>
          </View>

          <Pressable
            style={styles.registerButton}
            onPress={handleRegister}
          >
            <Text style={styles.registerButtonText}>
              Create Account
            </Text>
            <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
          </Pressable>

          <View style={styles.loginContainer}>
            <Text style={styles.normalText}>
              Already have an account?{" "}
            </Text>
            <Pressable onPress={() => router.push("/login")}>
              <Text style={styles.loginText}>Login</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footer}>
          Your voice matters. Your community matters.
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
    paddingVertical: 35,
  },
  header: {
    alignItems: "center",
    marginBottom: 35,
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
    fontSize: 28,
    fontWeight: "800",
    color: "#28143D",
    marginBottom: 9,
  },
  subtitle: {
    fontSize: 14,
    color: "#8B8098",
    lineHeight: 21,
    marginBottom: 25,
  },
  roleContainer: {
  flexDirection: "row",
  gap: 12,
  marginBottom: 20,
},

roleCard: {
  flex: 1,
  backgroundColor: "#FFFFFF",
  borderWidth: 1.5,
  borderColor: "#E8DFF1",
  borderRadius: 14,
  padding: 14,
  minHeight: 145,
  position: "relative",
},

selectedRoleCard: {
  borderColor: "#7041B9",
  backgroundColor: "#F2ECFA",
},

roleTitle: {
  fontSize: 15,
  fontWeight: "700",
  color: "#39264F",
  marginTop: 10,
  marginBottom: 5,
},

selectedRoleText: {
  color: "#7041B9",
},

roleDescription: {
  fontSize: 11,
  lineHeight: 16,
  color: "#8B8098",
},

checkIcon: {
  position: "absolute",
  top: 10,
  right: 10,
},
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#39264F",
    marginBottom: 8,
  },
  inputContainer: {
    height: 53,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8DFF1",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 17,
  },
  input: {
    flex: 1,
    marginLeft: 11,
    fontSize: 14,
    color: "#28143D",
  },
  passwordHint: {
    color: "#8B8098",
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 17,
  },
  registerButton: {
    height: 55,
    backgroundColor: "#7041B9",
    borderRadius: 13,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 10,
    elevation: 3,
  },
  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 27,
  },
  normalText: {
    color: "#8B8098",
    fontSize: 14,
  },
  loginText: {
    color: "#7041B9",
    fontWeight: "700",
    fontSize: 14,
  },
  footer: {
    textAlign: "center",
    color: "#A99CB9",
    fontSize: 12,
    marginTop: 35,
  },
});
