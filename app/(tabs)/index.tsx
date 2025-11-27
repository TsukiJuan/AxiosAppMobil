import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function Index() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = () => {
    if (task.trim().length === 0) return;
    setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  return (
    <View style={styles.container}>
      {/* Imagen con diseño mejorado */}
      <View style={styles.imageContainer}>
        <View style={styles.imageGlow} />
        <Image
          source={require("../../img/saris.webp")}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* Título */}
      <Text style={styles.title}>AXIOS <Text style={styles.titleAccent}>To Do</Text></Text>
      <Text style={styles.subtitle}>Organiza tu día con estilo</Text>

      {/* Contador de progreso */}
      {totalCount > 0 && (
        <View style={styles.progressContainer}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <View style={styles.statCircle} />
              <Text style={styles.statText}>Pendientes: {totalCount - completedCount}</Text>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statCircle, styles.statCircleCompleted]} />
              <Text style={styles.statText}>Completadas: {completedCount}</Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }
              ]} 
            />
          </View>
        </View>
      )}

      {/* Input + Botón */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Escribe una nueva tarea..."
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
        />

        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de tareas */}
      {tasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📝</Text>
          <Text style={styles.emptyText}>No hay tareas aún</Text>
          <Text style={styles.emptySubtext}>¡Agrega una para comenzar!</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={[styles.taskItem, item.completed && styles.taskItemCompleted]}>
              <TouchableOpacity 
                onPress={() => toggleTask(item.id)}
                style={styles.checkButton}
              >
                <View style={[styles.checkbox, item.completed && styles.checkboxCompleted]}>
                  {item.completed && <Text style={styles.checkmark}>✓</Text>}
                </View>
              </TouchableOpacity>

              <Text style={[styles.taskText, item.completed && styles.taskTextCompleted]}>
                {item.text}
              </Text>

              <TouchableOpacity 
                onPress={() => deleteTask(item.id)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteIcon}>🗑️</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4FF",
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: "center"
  },

  imageContainer: {
    position: "relative",
    marginBottom: 15,
  },

  imageGlow: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 30,
    backgroundColor: "#6366F1",
    opacity: 0.2,
    top: 5,
    left: 5,
  },

  image: {
    width: 140,
    height: 140,
    borderRadius: 28,
    borderWidth: 4,
    borderColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 5,
    color: "#1F2937"
  },

  titleAccent: {
    color: "#006CFF"
  },

  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 20
  },

  progressContainer: {
    width: "100%",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  statItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  statCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#D1D5DB",
    marginRight: 8,
  },

  statCircleCompleted: {
    backgroundColor: "#10B981",
  },

  statText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "600",
  },

  progressBar: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#006CFF",
    borderRadius: 4,
  },

  inputContainer: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 20
  },

  input: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 14,
    fontSize: 16,
    marginRight: 10,
    borderColor: "#E5E7EB",
    borderWidth: 2,
    color: "#1F2937",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  addButton: {
    backgroundColor: "#006CFF",
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#006CFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },

  addButtonText: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "600"
  },

  list: {
    width: "100%",
  },

  listContent: {
    paddingBottom: 20,
  },

  taskItem: {
    backgroundColor: "#FFF",
    padding: 16,
    marginVertical: 6,
    borderRadius: 14,
    borderColor: "#E5E7EB",
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  taskItemCompleted: {
    opacity: 0.6,
  },

  checkButton: {
    marginRight: 12,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
  },

  checkboxCompleted: {
    backgroundColor: "#10B981",
    borderColor: "#10B981",
  },

  checkmark: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  taskText: {
    flex: 1,
    fontSize: 16,
    color: "#1F2937",
  },

  taskTextCompleted: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },

  deleteButton: {
    padding: 8,
  },

  deleteIcon: {
    fontSize: 20,
  },

  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },

  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },

  emptyText: {
    fontSize: 20,
    color: "#6B7280",
    fontWeight: "600",
    marginBottom: 8,
  },

  emptySubtext: {
    fontSize: 16,
    color: "#9CA3AF",
  },
});