import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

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
      completed: false 
    };
    await onCreate(task);
    setTitle(''); 
    setDescription(''); 
    setDate('');
  }


  return (
    <View style={styles.container}>
      <TextInput 
        placeholder="Título" 
        placeholderTextColor="#888" 
        value={title} 
        onChangeText={setTitle} 
        style={[styles.input, { color: '#000' }]}
      />
      <TextInput 
        placeholder="Descripción" 
        placeholderTextColor="#888" 
        value={description} 
        onChangeText={setDescription} 
        style={[styles.input, { color: '#000' }]}
      />
      <TextInput 
        placeholder="Fecha (YYYY-MM-DD) opcional" 
        placeholderTextColor="#888" 
        value={date} 
        onChangeText={setDate} 
        style={[styles.input, { color: '#000' }]}
      />
      <TouchableOpacity 
        onPress={submit} 
        style={styles.btn}
      >
        <Text style={{color: 'white'}}>Agregar</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { 
    width: '100%', 
    marginBottom: 12 
  }, 
  input: { 
    borderWidth: 1, 
    borderColor: '#ddd', 
    padding: 8, 
    borderRadius: 4, 
    marginBottom: 8 
  }, 
  btn: { 
    backgroundColor: '#007AFF', 
    padding: 12, 
    borderRadius: 4, 
    alignItems: 'center' 
  }
});