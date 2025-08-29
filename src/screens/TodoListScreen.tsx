import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, TextInput } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '@/utils/firebase';
import useTaskStore from '@/store/tasks';
import TaskItem from '@/components/TaskItem';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/AppNavigator';
import { Task } from '@/types/task';

type Props = NativeStackScreenProps<RootStackParamList, 'Todos'>;

export default function TodoListScreen({ navigation }: Props) {
  const uid = auth.currentUser?.uid ?? null;
  const { setUid, getTasks, deleteTask, toggleTask } = useTaskStore();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'open' | 'done'>('all');
  const [priority, setPriority] = useState<'all' | 'low' | 'medium' | 'high'>('all');

  useEffect(() => {
    setUid(uid);
  }, [uid, setUid]);

  const tasks = useMemo(() => {
    let t = getTasks();
    if (query) {
      const q = query.toLowerCase();
      t = t.filter(x => x.title.toLowerCase().includes(q) || x.description?.toLowerCase().includes(q));
    }
    if (filter !== 'all') {
      t = t.filter(x => (filter === 'done' ? x.completed : !x.completed));
    }
    if (priority !== 'all') {
      t = t.filter(x => x.priority === priority);
    }
    return t;
  }, [getTasks, query, filter, priority]);

  const renderItem = ({ item }: { item: Task }) => (
    <TaskItem
      task={item}
      onToggle={() => toggleTask(item.id)}
      onDelete={() => deleteTask(item.id)}
      onEdit={() => navigation.navigate('AddTask', { id: item.id })}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Tasks</Text>
        <Pressable onPress={() => signOut(auth)}><Text style={styles.link}>Logout</Text></Pressable>
      </View>

      <View style={styles.filters}>
        <TextInput placeholder="Search..." placeholderTextColor="#9ca3af" style={styles.input} value={query} onChangeText={setQuery} />
        <View style={styles.filterRow}>
          <Pressable onPress={() => setFilter(f => f === 'all' ? 'open' : f === 'open' ? 'done' : 'all')}>
            <Text style={styles.chip}>Filter: {filter}</Text>
          </Pressable>
          <Pressable onPress={() => setPriority(p => p === 'all' ? 'low' : p === 'low' ? 'medium' : p === 'medium' ? 'high' : 'all')}>
            <Text style={styles.chip}>Priority: {priority}</Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate('AddTask')}><Text style={styles.btn}>+ Add</Text></Pressable>
        </View>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={<Text style={{ color: '#9ca3af', textAlign: 'center', marginTop: 48 }}>No tasks yet. Tap + Add.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1220', padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  title: { color: 'white', fontSize: 22, fontWeight: '800' },
  link: { color: '#fca5a5', fontWeight: '700' },
  filters: { gap: 8, marginBottom: 6 },
  input: { backgroundColor: '#111827', color: 'white', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: '#1f2937' },
  filterRow: { flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  chip: { color: '#a5b4fc', backgroundColor: '#111827', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: '#1f2937' },
  btn: { color: 'white', backgroundColor: '#2563eb', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, overflow: 'hidden', fontWeight: '800' },
});
