import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function InputNama() {
  const [nama, setNama] = useState('');
  const [namaTersimpan, setNamaTersimpan] = useState('');

  const handleSubmit = () => {
    if (nama.trim() === '') {
      setNamaTersimpan('');
      return;
    }

    setNamaTersimpan(nama.trim());
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Input Nama Mahasiswa</Text>
      <Text style={styles.subtitle}>
        Masukkan nama mahasiswa, kemudian tekan tombol Submit.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nama Mahasiswa</Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan nama mahasiswa..."
          value={nama}
          onChangeText={setNama}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Hasil State</Text>

        {namaTersimpan !== '' ? (
          <Text style={styles.resultName}>
            Nama: {namaTersimpan}
          </Text>
        ) : (
          <Text style={styles.emptyText}>
            Belum ada nama yang disubmit.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f1f5f9',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
  },
  resultTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  resultName: {
    fontSize: 16,
    color: '#2563eb',
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 14,
    color: '#94a3b8',
  },
});