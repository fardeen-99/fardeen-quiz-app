import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

const QUESTIONS = [
  {
    q: "React Native kis language par based hai?",
    options: ["JavaScript", "Python", "C++", "Swift"],
    answer: 0,
  },
  {
    q: "State ko update karne ke liye kaunsa hook use hota hai?",
    options: ["useState", "useEffect", "useRef", "useMemo"],
    answer: 0,
  },
  {
    q: "Expo CLI start karne ke liye kaunsi command hai?",
    options: ["npm start", "expo start", "react start", "node app"],
    answer: 1,
  },
];

export default function QuizScreen() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handlePress = (i: number) => {
    if (finished) return;
    if (i === QUESTIONS[index].answer) setScore((s) => s + 1);

    if (index + 1 < QUESTIONS.length) setIndex(index + 1);
    else setFinished(true);
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setFinished(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {!finished ? (
        <View style={styles.card}>
          <Text style={styles.title}>Simple Quiz App</Text>
          <Text style={styles.qCount}>
            Question {index + 1}/{QUESTIONS.length}
          </Text>
          <Text style={styles.question}>{QUESTIONS[index].q}</Text>
          {QUESTIONS[index].options.map((opt, i) => (
            <TouchableOpacity key={i} style={styles.option} onPress={() => handlePress(i)}>
              <Text style={styles.optionText}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.title}>Result 🎉</Text>
          <Text style={styles.result}>Your Score: {score}/{QUESTIONS.length}</Text>
          <TouchableOpacity style={styles.restartBtn} onPress={restart}>
            <Text style={styles.restartText}>Restart Quiz</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "90%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    elevation: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },
  qCount: {
    textAlign: "center",
    color: "#666",
    marginBottom: 10,
  },
  question: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },
  option: {
    backgroundColor: "#007bff15",
    borderRadius: 8,
    padding: 12,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: "#007bff30",
  },
  optionText: {
    fontSize: 16,
    textAlign: "center",
    color: "#222",
  },
  result: {
    fontSize: 20,
    textAlign: "center",
    marginVertical: 20,
  },
  restartBtn: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
  },
  restartText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});
