import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, FlatList, StyleSheet } from 'react-native';
import TaskItem from '../../components/ui/TaskItem';
import TaskForm from '../../components/ui/TaskForm';
import { loadTasks, saveTasks } from '../storage/tasksStorage';

interface Task {
  id: number;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  async function load() {
    const data = await loadTasks();
    setTasks(data || []);
  }

  useEffect(() => { load(); }, []);

  async function onCreate(task: Task) {
    const newTasks = [task, ...tasks];
    setTasks(newTasks);
    await saveTasks(newTasks);
  }

  async function onToggle(task: Task) {
    const updated = tasks.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t);
    setTasks(updated);
    await saveTasks(updated);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📋 Mis Tareas</Text>
      </View>
      
      <TaskForm onCreate={onCreate} />
      
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={onToggle} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay tareas aún</Text>
            <Text style={styles.emptySubtext}>Agrega una nueva tarea arriba</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16
  },
  header: {
    marginBottom: 20,
    marginTop: 10
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000'
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginBottom: 8
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc'
  }
});