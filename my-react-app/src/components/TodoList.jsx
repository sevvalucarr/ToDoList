import React from 'react';
import { View } from 'react-native';
import TodoItem from './TodoItem';

export default function TodoList({ todos = [], onToggle, onDelete }) {
  return (
    <View>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </View>
  );
}