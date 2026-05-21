import { View, Text, StyleSheet, Button } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTaskStore } from '../../src/store/useTaskStore';

export default function TaskDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const task = useTaskStore((state) => state.tasks.find((item) => item._id === id));

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Tarefa não encontrada</Text>
        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.text}</Text>
      <Text style={styles.label}>Status</Text>
      <Text style={styles.value}>{task.completed ? 'Concluída' : 'Pendente'}</Text>
      {task.dueDate ? (
        <>
          <Text style={styles.label}>Data limite</Text>
          <Text style={styles.value}>{new Date(task.dueDate).toLocaleDateString()}</Text>
        </>
      ) : null}
      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
  },
  value: {
    fontSize: 16,
    color: '#333',
    marginTop: 8,
  },
});
