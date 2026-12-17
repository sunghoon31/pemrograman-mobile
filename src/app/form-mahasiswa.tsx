import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function FormMahasiswa() {
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [prodi, setProdi] = useState('');

  const [dataMahasiswa, setDataMahasiswa] = useState({
    nama: '',
    nim: '',
    prodi: '',
  });

  const handleSubmit = () => {
    if (!nama.trim() || !nim.trim() || !prodi.trim()) {
      return;
    }

    setDataMahasiswa({
      nama: nama.trim(),
      nim: nim.trim(),
      prodi: prodi.trim(),
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Form Data Mahasiswa</Text>
      <Text style={styles.subtitle}>
        Silakan isi data mahasiswa berikut.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nama Lengkap</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama lengkap"
          value={nama}
          onChangeText={setNama}
        />

        <Text style={styles.label}>NIM</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan NIM"
          value={nim}
          onChangeText={setNim}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Program Studi</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan program studi"
          value={prodi}
          onChangeText={setProdi}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>Submit Data</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Data Mahasiswa</Text>

        {dataMahasiswa.nama !== '' ? (
          <>
            <Text style={styles.resultText}>
              Nama: {dataMahasiswa.nama}
            </Text>
            <Text style={styles.resultText}>
              NIM: {dataMahasiswa.nim}
            </Text>
            <Text style={styles.resultText}>
              Program Studi: {dataMahasiswa.prodi}
            </Text>
          </>
        ) : (
          <Text style={styles.emptyText}>
            Belum ada data yang disubmit.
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
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 5,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 13,
    fontSize: 14,
    marginBottom: 18,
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  resultText: {
    fontSize: 15,
    color: '#334155',
    marginBottom: 10,
  },
  emptyText: {
    color: '#94a3b8',
    fontSize: 14,
  },
});