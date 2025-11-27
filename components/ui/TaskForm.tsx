import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Task {
  id: number;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

interface TaskFormProps {
  onCreate: (task: Task) => Promise<void> | void;
}

export default function TaskForm({ onCreate }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  async function submit() {
    if (!title) return alert('El título es requerido');

    const task = {
      id: Date.now(),
      title,
      description,
      date: date || new Date().toISOString(),
      completed: false,
    };

    await onCreate(task);
    setTitle('');
    setDescription('');
    setDate('');
  }

  return (
    <View style={styles.card}>
      <Text style={styles.formTitle}>Agregar Tarea</Text>

      <TextInput
        placeholder="Título"
        placeholderTextColor="#aaa"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Descripción"
        placeholderTextColor="#aaa"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />

      <TextInput
        placeholder="Fecha (YYYY-MM-DD)"
        placeholderTextColor="#aaa"
        value={date}
        onChangeText={setDate}
        style={styles.input}
      />

      <TouchableOpacity onPress={submit} style={styles.btn}>
        <Text style={styles.btnText}>Agregar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: 18,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    marginBottom: 20,

    // sombra iOS
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },

    // sombra Android
    elevation: 4,
  },

  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
    marginBottom: 16,
  },

  input: {
    width: '100%',
    backgroundColor: '#f5f6fa',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
    fontSize: 15,
    color: '#000',
  },

  btn: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',

    // sombra suave
    shadowColor: '#007AFF',
    shadowRadius: 6,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
  },

  btnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  }
});
