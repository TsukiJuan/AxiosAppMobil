// Storage simple sin dependencias externas
const TASKS_KEY = '@tasks';

interface Task {
  id: number;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

// Simulación de storage en memoria
let memoryStorage: { [key: string]: string } = {};

function getItem(key: string): string | null {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage.getItem(key);
  }
  return memoryStorage[key] || null;
}

function setItem(key: string, value: string): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(key, value);
  } else {
    memoryStorage[key] = value;
  }
}

function removeItem(key: string): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem(key);
  } else {
    delete memoryStorage[key];
  }
}

export async function loadTasks(): Promise<Task[]> {
  try {
    const jsonValue = getItem(TASKS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error loading tasks:', e);
    return [];
  }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  try {
    const jsonValue = JSON.stringify(tasks);
    setItem(TASKS_KEY, jsonValue);
  } catch (e) {
    console.error('Error saving tasks:', e);
  }
}

export async function clearTasks(): Promise<void> {
  try {
    removeItem(TASKS_KEY);
  } catch (e) {
    console.error('Error clearing tasks:', e);
  }
}