import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Task {
  id: number;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

interface TaskItemProps {
  task: Task;
  onToggle: (task: Task) => void;
}

export default function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <TouchableOpacity onPress={() => onToggle(task)} style={[styles.card, task.completed && styles.completed]}>
      
      <View style={styles.row}>
        <View style={[styles.checkbox, task.completed && styles.checkboxChecked]} />
        <Text style={[styles.title, task.completed && styles.titleCompleted]}>
          {task.title}
        </Text>
      </View>

      {task.description ? (
        <Text style={styles.description}>{task.description}</Text>
      ) : null}

      <Text style={styles.date}>{task.date}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#eee",

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4
  },

  completed: {
    opacity: 0.6
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#007AFF",
    marginRight: 10
  },

  checkboxChecked: {
    backgroundColor: "#007AFF"
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333"
  },

  titleCompleted: {
    textDecorationLine: "line-through",
    color: "#777"
  },

  description: {
    fontSize: 15,
    color: "#555",
    marginBottom: 6
  },

  date: {
    fontSize: 12,
    color: "#007AFF",
    fontWeight: "600",
    textAlign: "right"
  }
});


