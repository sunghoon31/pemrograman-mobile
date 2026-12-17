import { useState } from 'react';
import {
    Alert,
    FlatList,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import StudentCard from '../components/StudentCard';

type Mahasiswa = {
  nim: string;
  nama: string;
  prodi: string;
};

export default function DynamicMahasiswa() {
  const [mahasiswa, setMahasiswa] = useState<Mahasiswa[]>([
    {
      nim: '202401001',
      nama: 'Andi Saputra',
      prodi: 'Sistem Informasi',
    },
    {
      nim: '202401002',
      nama: 'Siti Nurhaliza',
      prodi: 'Manajemen',
    },
    {
      nim: '202401003',
      nama: 'Rizky Ramadhan',
      prodi: 'Teknik Informatika',
    },
  ]);

  const [nim, setNim] = useState('');
  const [nama, setNama] = useState('');
  const [prodi, setProdi] = useState('');

  // Fungsi untuk menambahkan mahasiswa
  const tambahMahasiswa = () => {
    if (!nim.trim() || !nama.trim() || !prodi.trim()) {
      Alert.alert('Peringatan', 'Semua data harus diisi!');
      return;
    }

    const nimSudahAda = mahasiswa.some(
      (item) => item.nim === nim.trim()
    );

    if (nimSudahAda) {
      Alert.alert('Peringatan', 'NIM sudah terdaftar!');
      return;
    }

    const dataBaru: Mahasiswa = {
      nim: nim.trim(),
      nama: nama.trim(),
      prodi: prodi.trim(),
    };

    // Memperbarui state dengan data baru
    setMahasiswa((dataSebelumnya) => [
      ...dataSebelumnya,
      dataBaru,
    ]);

    // Mengosongkan form
    setNim('');
    setNama('');
    setProdi('');

    Alert.alert('Berhasil', 'Mahasiswa berhasil ditambahkan!');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.title}>Data Mahasiswa</Text>
        <Text style={styles.subtitle}>
          Praktik FlatList dan State
        </Text>
      </View>

      {/* Informasi jumlah mahasiswa */}
      <View style={styles.infoCard}>
        <View>
          <Text style={styles.infoLabel}>
            TOTAL MAHASISWA
          </Text>
          <Text style={styles.infoNumber}>
            {mahasiswa.length}
          </Text>
        </View>
        <Text style={styles.infoIcon}>🎓</Text>
      </View>

      {/* Form tambah mahasiswa */}
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>
          Tambah Mahasiswa
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Masukkan NIM"
          value={nim}
          onChangeText={setNim}
        />

        <TextInput
          style={styles.input}
          placeholder="Masukkan nama mahasiswa"
          value={nama}
          onChangeText={setNama}
        />

        <TextInput
          style={styles.input}
          placeholder="Masukkan program studi"
          value={prodi}
          onChangeText={setProdi}
        />

        <Pressable
          style={styles.button}
          onPress={tambahMahasiswa}
        >
          <Text style={styles.buttonText}>
            + Tambah Mahasiswa
          </Text>
        </Pressable>
      </View>

      {/* Daftar mahasiswa menggunakan FlatList */}
      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>
          Daftar Mahasiswa
        </Text>
        <Text style={styles.countText}>
          {mahasiswa.length} Data
        </Text>
      </View>

      <FlatList
        data={mahasiswa}
        keyExtractor={(item) => item.nim}
        renderItem={({ item, index }) => (
          <StudentCard
            nim={item.nim}
            nama={item.nama}
            prodi={item.prodi}
            index={index}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Belum ada data mahasiswa.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    marginTop: 15,
    marginBottom: 18,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1e293b',
  },

  subtitle: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 6,
  },

  infoCard: {
    backgroundColor: '#2563eb',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  infoLabel: {
    color: '#dbeafe',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  infoNumber: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 4,
  },

  infoIcon: {
    fontSize: 36,
  },

  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  formTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },

  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 11,
    fontSize: 13,
    color: '#1e293b',
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    padding: 13,
    alignItems: 'center',
    marginTop: 3,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },

  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
  },

  countText: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: '600',
  },

  listContent: {
    paddingBottom: 25,
  },

  emptyText: {
    color: '#64748b',
    textAlign: 'center',
    padding: 25,
  },
});