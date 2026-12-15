
import React, { useEffect, useState } from "react";
import {
  View,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function IndexScreen() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const completed = await AsyncStorage.getItem(
          "hasSeenOnboarding"
        );

        if (completed === "true") {
          router.replace("/login");
        } else {
          router.replace("/onboarding");
        }
      } catch (error) {
        console.log("Navigation error:", error);
        router.replace("/onboarding");
      } finally {
        setChecking(false);
      }
    };

    checkOnboarding();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#7041B9" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EBDFFF",
    justifyContent: "center",
    alignItems: "center",
  },
});
