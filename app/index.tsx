import { Image } from "expo-image";
import { StyleSheet, TextInput } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Button } from "@react-navigation/elements";
import { router } from "expo-router";
import { useState } from "react";

export default function HomeScreen() {
  const [subject, setSubject] = useState("");
  const [level, setLevel] = useState("");

  const startLearning = () => {
    if (!subject || !level) return;
    router.push({
      pathname: "/course",
      params: { subject, level },
    });
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">🎓 Bienvenue</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Sujet</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Ex: Fractions"
          value={subject}
          onChangeText={setSubject}
        />
        <ThemedText style={styles.stepContainer}>Niveau</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Ex: Collège"
          value={level}
          onChangeText={setLevel}
        />
        <Button onPress={startLearning}>Commencer</Button>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  input: { borderWidth: 1, padding: 10, marginBottom: 15 },
});
