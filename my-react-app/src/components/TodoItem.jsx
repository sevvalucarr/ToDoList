import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <View style={styles.container}>
      <Switch
        value={!!todo.isCompleted}
        onValueChange={() => onToggle && onToggle(todo.id)}
      />

      <Text style={[styles.text, todo.isCompleted && styles.completed]}>{todo.text}</Text>

      <TouchableOpacity onPress={() => onDelete && onDelete(todo.id)} style={styles.delete}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 8,
  },
  text: {
    marginLeft: 8,
    fontSize: 16,
    flex: 1,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
  delete: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  deleteText: {
    color: '#d00',
  },
});

