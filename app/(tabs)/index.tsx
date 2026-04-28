import {Image} from "expo-image";
import {StyleSheet, View} from "react-native";

import {HelloWave} from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import {ThemedText} from "@/components/themed-text";
import {ThemedView} from "@/components/themed-view";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{light: "#1a1a2e", dark: "#0f0f1a"}}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      {/* Welcome */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Hello, I'm Elijah!</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Profile Card */}
      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">🎓 My Profile</ThemedText>

        <View style={styles.infoRow}>
          <ThemedText type="defaultSemiBold">Full Name: </ThemedText>
          <ThemedText>Ilori Elijah</ThemedText>
        </View>

        <View style={styles.infoRow}>
          <ThemedText type="defaultSemiBold">Matric No: </ThemedText>
          <ThemedText>RUN/CMP/22/12921</ThemedText>
        </View>

        <View style={styles.infoRow}>
          <ThemedText type="defaultSemiBold">Department: </ThemedText>
          <ThemedText>Computer Science</ThemedText>
        </View>

        <View style={styles.infoRow}>
          <ThemedText type="defaultSemiBold">University: </ThemedText>
          <ThemedText>Redeemer's University</ThemedText>
        </View>

        <View style={styles.infoRow}>
          <ThemedText type="defaultSemiBold">Level: </ThemedText>
          <ThemedText>400 Level</ThemedText>
        </View>
      </ThemedView>

      {/* Bio */}
      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">About Me</ThemedText>
        <ThemedText>
          I am a Computer Science student learning about mobile app development.
          This is my first React Native app built with Expo.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  card: {
    gap: 10,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  infoRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
