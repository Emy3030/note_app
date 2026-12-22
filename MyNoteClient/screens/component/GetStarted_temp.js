import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function GetStarted({ navigation }) {

  const slides = [
  {
    id: 1,
    title: "Welcome to MyNotes",
    subtitle: "Your personal notebook in your pocket.",
    image: require("../assets/intro.png"),
  },
  {
    id: 2,
    title: "Get Started",
    subtitle: "Create, edit and organize your notes easily.",
    image: require("../assets/getstarted.png"),
  },
];

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Welcome to MyNotes</Text>

      {/* App Logo */}
      <Image
        source={require("../../assets/noteImage/Online-Learning-5--Streamline-Milano.png.png")} // put your logo in assets folder
        style={styles.logo}
      />

      {/* Subtitle / Description */}
      <Text style={styles.subtitle}>
        Organize your thoughts, create notes, and never forget anything!
      </Text>

      {/* Get Started Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace("Home")} // navigate to Home
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#b597eea8", // soft background
  },
  logo: {
    width: 301,
    height: 272,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#6C63FF",
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
