import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import useTaskStore from '@/store/tasks';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { Task } from '@/types/task';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTask'>;

export default function AddEditTaskScreen({ route, navigation }: Props) {
  const id = route.params?.id;
  const { getTasks, addTask, updateTask } = useTaskStore();

  const existing = useMemo(() => getTasks().find(t => t.id === id), [getTasks, id]);

  const [title, setTitle] = useState(existing?.title || '');
  const [description, setDescription] = useState(existing?.description || '');
  const [priority, setPriority] = useState<Task['priority']>(existing?.priority || 'medium');
  const [dueAt, setDueAt] = useState(existing?.dueAt ? new Date(existing.dueAt).toISOString() : '');
  const [deadline, setDeadline] = useState(existing?.deadline ? new Date(existing.deadline).toISOString() : '');
  const [category, setCategory] = useState(existing?.category || '');

  const onSave = () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Title is required');
      return;
    }
    const payload = {
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      dueAt: dueAt ? new Date(dueAt).getTime() : undefined,
      deadline: deadline ? new Date(deadline).getTime() : undefined,
      category: category || undefined,
      completed: existing?.completed ?? false,
    } as Omit<Task, 'id' | 'createdAt'>;

    if (existing) {
      updateTask(existing.id, payload);
    } else {
      addTask(payload);
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{existing ? 'Edit Task' : 'Add Task'}</Text>
      <TextInput placeholder="Title" placeholderTextColor="#9ca3af" style={styles.input} value={title} onChangeText={setTitle} />
      <TextInput placeholder="Description" placeholderTextColor="#9ca3af" style={[styles.input, { height: 90 }]} multiline value={description} onChangeText={setDescription} />
      <TextInput placeholder="Priority: low | medium | high" placeholderTextColor="#9ca3af" style={styles.input} value={priority} onChangeText={(t) => setPriority((t as any) || 'medium')} />
      <TextInput placeholder="Due (ISO, e.g. 2025-08-29T15:30:00)" placeholderTextColor="#9ca3af" style={styles.input} value={dueAt} onChangeText={setDueAt} />
      <TextInput placeholder="Deadline (ISO)" placeholderTextColor="#9ca3af" style={styles.input} value={deadline} onChangeText={setDeadline} />
      <TextInput placeholder="Category (optional)" placeholderTextColor="#9ca3af" style={styles.input} value={category} onChangeText={setCategory} />
      <Pressable onPress={onSave} style={styles.btn}><Text style={styles.btnText}>Save</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#0b1220', gap: 10 },
  title: { color: 'white', fontSize: 22, fontWeight: '800', marginBottom: 4 },
  input: { backgroundColor: '#111827', color: 'white', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: '#1f2937' },
  btn: { backgroundColor: '#10b981', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnText: { color: 'white', fontWeight: '700' },
});
