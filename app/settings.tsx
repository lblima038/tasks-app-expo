import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { globalStyles } from '../src/styles/global';

export default function SettingsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Configurações</Text>
      <Text style={styles.paragraph}>
        Esta tela faz parte da estrutura de navegação com Expo Router. Aqui você pode adicionar futuras opções de configuração do app, como temas, notificações e sincronização.
      </Text>
      <Text style={styles.subtitle}>Estado Global</Text>
      <Text style={styles.paragraph}>
        As tarefas agora são gerenciadas pela store do Zustand. Todos os componentes que exibem ou manipulam tarefas acessam o mesmo estado centralizado.
      </Text>
      <Text style={styles.subtitle}>Persistência Local</Text>
      <Text style={styles.paragraph}>
        O Zustand está configurado para persistir a lista de tarefas no AsyncStorage do aparelho. Isso garante que as tarefas continuem disponíveis mesmo após reiniciar o app.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#fff',
    minHeight: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: globalStyles.primaryColor,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 12,
  },
});
