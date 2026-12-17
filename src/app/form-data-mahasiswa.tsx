import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function FormDataMahasiswa() {
  // State untuk setiap input
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [email, setEmail] = useState('');
  const [prodi, setProdi] = useState('');

  // State untuk menyimpan data setelah tombol Simpan ditekan
  const [dataMahasiswa, setDataMahasiswa] = useState({
    nama: '',
    nim: '',
    email: '',
    prodi: '',
  });

  const handleSimpan = () => {
    if (
      !nama.trim() ||
      !nim.trim() ||
      !email.trim() ||
      !prodi.trim()
    ) {
      return;
    }

    setDataMahasiswa({
      nama: nama.trim(),
      nim: nim.trim(),
      email: email.trim(),
      prodi: prodi.trim(),
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Form Data Mahasiswa</Text>
      <Text style={styles.subtitle}>
        Silakan lengkapi informasi mahasiswa di bawah ini.
      </Text>

      {/* Form Input */}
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

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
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
          onPress={handleSimpan}
        >
          <Text style={styles.buttonText}>Simpan Data</Text>
        </TouchableOpacity>
      </View>

      {/* Hasil Data */}
      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Data Mahasiswa</Text>

        {dataMahasiswa.nama !== '' ? (
          <>
            <View style={styles.dataItem}>
              <Text style={styles.dataLabel}>Nama</Text>
              <Text style={styles.dataValue}>
                {dataMahasiswa.nama}
              </Text>
            </View>

            <View style={styles.dataItem}>
              <Text style={styles.dataLabel}>NIM</Text>
              <Text style={styles.dataValue}>
                {dataMahasiswa.nim}
              </Text>
            </View>

            <View style={styles.dataItem}>
              <Text style={styles.dataLabel}>Email</Text>
              <Text style={styles.dataValue}>
                {dataMahasiswa.email}
              </Text>
            </View>

            <View style={styles.dataItem}>
              <Text style={styles.dataLabel}>Program Studi</Text>
              <Text style={styles.dataValue}>
                {dataMahasiswa.prodi}
              </Text>
            </View>
          </>
        ) : (
          <Text style={styles.emptyText}>
            Belum ada data yang disimpan.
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
    marginTop: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 6,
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
    color: '#1e293b',
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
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
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 18,
  },
  dataItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingVertical: 12,
  },
  dataLabel: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 5,
  },
  dataValue: {
    fontSize: 15,
    color: '#1e293b',
    fontWeight: '600',
  },
  emptyText: {
    color: '#94a3b8',
    fontSize: 14,
  },
});