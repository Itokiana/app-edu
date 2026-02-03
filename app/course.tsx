import { askOpenai } from "@/services/openai";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function CourseScreen() {
  const { subject, level } = useLocalSearchParams();

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Bonjour 🙂 Je suis ton professeur IA.
      Nous allons apprendre : ${subject} (${level}).
      Pose-moi une question !`,
    },
  ]);

  const send = async () => {
    if (!input) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    const reply = await askOpenai([...messages, userMsg], subject, level);

    if (reply) {
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        {subject} - {level}
      </Text>

      <FlatList
        data={messages}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text style={item.role === "user" ? styles.user : styles.ai}>
            {item.content}
          </Text>
        )}
      />

      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Ta question..."
      />

      <Button title="Envoyer" onPress={send} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  header: { fontSize: 18, textAlign: "center", marginBottom: 10 },
  user: {
    alignSelf: "flex-end",
    margin: 5,
    backgroundColor: "#ddd",
    padding: 8,
  },
  ai: {
    alignSelf: "flex-start",
    margin: 5,
    backgroundColor: "#cde",
    padding: 8,
  },
  input: { borderWidth: 1, padding: 10, marginVertical: 10 },
});
