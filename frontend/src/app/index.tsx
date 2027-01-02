
import React, { useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function IndexScreen() {
  const router = useRouter();

  useEffect(() => {
    const startApp = async () => {
      try {
        const completed = await AsyncStorage.getItem(
          "hasSeenOnboarding"
        );

        // Display splash screen for 2 seconds
        await new Promise(resolve => setTimeout(resolve, 2000));

        if (completed === "true") {
          router.replace("/login");
        } else {
          router.replace("/onboarding");
        }
      } catch (error) {
        console.log("Navigation error:", error);
        router.replace("/onboarding");
      }
    };

    startApp();
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/Sambaadlogo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Sambaad.</Text>

      <Text style={styles.subtitle}>
        Your community, your voice.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: "#FFFFFF",
  justifyContent: "center",
  alignItems: "center",
  padding: 25,
},

logo: {
  width: 210,
  height: 235,
},

title: {
  fontSize: 34,
  fontWeight: "bold",
  color: "#183B56",
  marginTop: 12,
  letterSpacing: 0.5,
},

subtitle: {
  fontSize: 15,
  color: "#667085",
  marginTop: 8,
},
});
