
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");

const slides = [
  {
    emoji: "🏘️",
    title: "Connect with your community",
    description:
      "Discover your neighborhood and connect with people around you.",
  },
  {
    emoji: "📢",
    title: "Raise your voice",
    description:
      "Share local problems and bring important concerns to attention.",
  },
  {
    emoji: "🌱",
    title: "Create real change",
    description:
      "Work together to build a safer, cleaner and better community.",
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const finishOnboarding = async () => {
    try {
      setLoading(true);

      await AsyncStorage.setItem(
        "hasSeenOnboarding",
        "true"
      );

      router.replace("/login");
    } catch (error) {
      console.log("Onboarding error:", error);
      setLoading(false);
    }
  };

  const nextSlide = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishOnboarding();
    }
  };

  const slide = slides[currentIndex];

  return (
    <View style={styles.container}>
      {/* Illustration */}
      <View style={styles.topSection}>
        <Text style={styles.logo}>Sambaad.</Text>

        <View style={styles.illustration}>
          <Text style={styles.emoji}>{slide.emoji}</Text>
        </View>

        {/* Dots */}
        <View style={styles.dots}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>
      </View>

      {/* Content */}
      <View style={styles.bottomSection}>
        <Text style={styles.heading}>
          {slide.title}
        </Text>

        <Text style={styles.description}>
          {slide.description}
        </Text>

        <Pressable
          style={styles.button}
          onPress={nextSlide}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {currentIndex === slides.length - 1
              ? loading
                ? "Please wait..."
                : "Get Started"
              : "Continue"}
          </Text>
        </Pressable>

        {currentIndex < slides.length - 1 && (
          <Pressable onPress={finishOnboarding}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EBDFFF",
  },
  topSection: {
    flex: 1.15,
    alignItems: "center",
    justifyContent: "space-evenly",
    paddingHorizontal: 25,
    paddingTop: 35,
  },
  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#351052",
  },
  illustration: {
    width: width * 0.75,
    height: width * 0.75,
    maxHeight: 290,
    maxWidth: 290,
    backgroundColor: "#FFFFFF",
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 105,
  },
  dots: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    backgroundColor: "#B9A2D5",
  },
  activeDot: {
    width: 25,
    backgroundColor: "#351052",
  },
  bottomSection: {
    flex: 0.85,
    backgroundColor: "#26083F",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingHorizontal: 30,
    paddingVertical: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  description: {
    color: "#DCCBEA",
    fontSize: 14,
    lineHeight: 23,
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#A34DE0",
    width: "80%",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  skip: {
    color: "#DCCBEA",
    marginTop: 20,
    fontSize: 13,
  },
});
