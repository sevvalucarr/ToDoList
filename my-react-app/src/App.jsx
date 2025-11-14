import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';

export default function App() {
  const initialTodos = [
    { id: 1, text: 'Learn React', isCompleted: false },
    { id: 2, text: 'Read a book', isCompleted: false },
    { id: 3, text: 'Go for a walk', isCompleted: false },
  ];

  const [todos, setTodos] = useState(initialTodos);
  const [filter, setFilter] = useState('all');

  let filteredTodos;
  switch (filter) {
    case 'active':
      filteredTodos = todos.filter((todo) => !todo.isCompleted);
      break;
    case 'completed':
      filteredTodos = todos.filter((todo) => todo.isCompleted);
      break;
    case 'all':
    default:
      filteredTodos = todos.slice();
      break;
  }

  function addTodo(todoText) {
    const text = (todoText || '').trim();
    if (!text) return null;

    const newTodo = { id: Date.now(), text, isCompleted: false };
    setTodos((prev) => [...prev, newTodo]);
    return newTodo;
  }

  function toggleTodo(idToToggle) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === idToToggle ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  }

  function deleteTodo(idToDelete) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== idToDelete));
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Todo List</Text>

      <TodoForm onAdd={addTodo} />

      <View style={styles.filterRow}>
        <TouchableOpacity onPress={() => setFilter('all')}>
          <Text style={[styles.filterText, filter === 'all' && styles.filterActive]}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setFilter('active')}>
          <Text style={[styles.filterText, filter === 'active' && styles.filterActive]}>Active</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setFilter('completed')}>
          <Text style={[styles.filterText, filter === 'completed' && styles.filterActive]}>Completed</Text>
        </TouchableOpacity>
      </View>

      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  filterText: {
    marginRight: 12,
    color: '#333',
  },
  filterActive: {
    fontWeight: '700',
  },
});
