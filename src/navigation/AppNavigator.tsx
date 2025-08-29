import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '@/screens/LoginScreen';
import RegisterScreen from '@/screens/RegisterScreen';
import TodoListScreen from '@/screens/TodoListScreen';
import AddEditTaskScreen from '@/screens/AddEditTaskScreen';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/utils/firebase';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Todos: undefined;
  AddTask: { id?: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (loading) return null;

  return (
    <Stack.Navigator>
      {user ? (
        <>
          <Stack.Screen name="Todos" component={TodoListScreen} options={{ title: 'My Tasks' }} />
          <Stack.Screen name="AddTask" component={AddEditTaskScreen} options={{ title: 'Add / Edit Task' }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Create Account' }} />
        </>
      )}
    </Stack.Navigator>
  );
}
