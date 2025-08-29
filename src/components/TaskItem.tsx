import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Task } from '@/types/task';

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  onEdit,
}: {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;
}) {
  return (
    <Pressable onPress={onToggle} style={[styles.card, task.completed && styles.completed]}>
      <View style={styles.row}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.badge}>{task.priority.toUpperCase()}</Text>
      </View>
      {task.description ? <Text style={styles.desc}>{task.description}</Text> : null}
      <View style={styles.row}>
        {task.dueAt ? <Text style={styles.meta}>Due: {new Date(task.dueAt).toLocaleString()}</Text> : null}
        {task.deadline ? <Text style={styles.meta}>• Deadline: {new Date(task.deadline).toLocaleString()}</Text> : null}
      </View>
      <View style={styles.actions}>
        <Pressable onPress={onEdit}><Text style={styles.link}>Edit</Text></Pressable>
        <Pressable onPress={onDelete}><Text style={[styles.link, {color: '#c00'}]}>Delete</Text></Pressable>
        <Pressable onPress={onToggle}><Text style={styles.link}>{task.completed ? 'Mark Incomplete' : 'Mark Done'}</Text></Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  completed: { opacity: 0.55 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: 'white', fontSize: 18, fontWeight: '700' },
  badge: { color: '#60a5fa', fontWeight: '700' },
  desc: { color: '#e5e7eb', marginTop: 6 },
  meta: { color: '#9ca3af', marginTop: 4 },
  actions: { marginTop: 12, flexDirection: 'row', gap: 24 },
  link: { color: '#93c5fd', fontWeight: '600' },
});
