import { ThemedText } from "@/components/themed-text";
import React, { useState } from "react";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";

// A tiny in-app DSA quiz game — multiple choice with scoring
const QUESTIONS = [
  {
    id: "q1",
    q: "What is the time complexity of binary search on a sorted array?",
    choices: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    ans: 1,
  },
  {
    id: "q2",
    q: "Which data structure uses FIFO ordering?",
    choices: ["Stack", "Queue", "Tree", "Graph"],
    ans: 1,
  },
  {
    id: "q3",
    q: "What is the worst-case time complexity of quicksort?",
    choices: ["O(n^2)", "O(n log n)", "O(log n)", "O(n)"],
    ans: 0,
  },
  {
    id: "q4",
    q: "Which traversal is used to get sorted order from a BST?",
    choices: ["Pre-order", "In-order", "Post-order", "Level-order"],
    ans: 1,
  },
];

export default function DsaGame() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const current = QUESTIONS[index];

  function submit() {
    if (selected === null) return;
    if (selected === current.ans) setScore((s) => s + 1);
    const next = index + 1;
    setSelected(null);
    if (next >= QUESTIONS.length) {
      setFinished(true);
    } else {
      setIndex(next);
    }
  }

  function reset() {
    setIndex(0);
    setScore(0);
    setFinished(false);
    setSelected(null);
  }

  if (finished) {
    return (
      <View style={styles.container}>
        <ThemedText type="subtitle">Quiz Complete</ThemedText>
        <Text style={styles.score}>
          Score: {score} / {QUESTIONS.length}
        </Text>
        <Button title="Play Again" onPress={reset} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ThemedText type="subtitle">
        Question {index + 1} / {QUESTIONS.length}
      </ThemedText>
      <Text style={styles.question}>{current.q}</Text>

      {current.choices.map((c, i) => (
        <Pressable
          key={i}
          onPress={() => setSelected(i)}
          style={({ pressed }) => [
            styles.choice,
            selected === i && styles.choiceSelected,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text>{c}</Text>
        </Pressable>
      ))}

      <View style={styles.controls}>
        <Button title="Submit" onPress={submit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#eef2ff",
    marginBottom: 12,
  },
  question: {
    fontSize: 16,
    marginVertical: 8,
  },
  choice: {
    padding: 10,
    borderRadius: 6,
    backgroundColor: "#fff",
    marginVertical: 6,
  },
  choiceSelected: {
    backgroundColor: "#dbeafe",
  },
  controls: {
    marginTop: 8,
  },
  score: {
    fontSize: 18,
    marginVertical: 8,
  },
});
