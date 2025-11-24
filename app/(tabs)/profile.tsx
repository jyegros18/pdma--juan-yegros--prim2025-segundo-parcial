import { StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Perfil - Juan Sebastian Yegros Berden</Text>

      <Text style={styles.info}>Email: juanyegros@uaa.edy.py</Text>
      <Text style={styles.info}>
        Carrera: Ingeniería Informática con Enfasis en Sistemas Informáticos
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  info: {
    fontSize: 16,
  },
});
