
import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Sambaad.</Text>
      <Text style={styles.heading}>
        Welcome to your community!
      </Text>
      <Text style={styles.subtitle}>
        Discover what's happening around you.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6FC",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  logo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#7041B9",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20,
    color: "#241A35",
    textAlign: "center",
  },
  subtitle: {
    color: "#888194",
    marginTop: 10,
  },
});
