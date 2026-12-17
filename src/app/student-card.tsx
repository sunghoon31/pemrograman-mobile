import {
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import StudentCard from '../components/StudentCard';

export default function StudentCardPage() {
  const mahasiswa = [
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
    {
      nim: '202401004',
      nama: 'Dewi Anggraini',
      prodi: 'Sistem Informasi',
    },
    {
      nim: '202401005',
      nama: 'Fajar Maulana',
      prodi: 'Bisnis Digital',
    },
    {
      nim: '202401006',
      nama: 'Putri Amelia',
      prodi: 'Manajemen',
    },
    {
      nim: '202401007',
      nama: 'Muhammad Farhan',
      prodi: 'Teknik Informatika',
    },
    {
      nim: '202401008',
      nama: 'Nadia Safitri',
      prodi: 'Sistem Informasi',
    },
    {
      nim: '202401009',
      nama: 'Dimas Pratama',
      prodi: 'Bisnis Digital',
    },
    {
      nim: '202401010',
      nama: 'Aulia Rahmawati',
      prodi: 'Manajemen',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.title}>Student Card</Text>
        <Text style={styles.subtitle}>
          Praktik Component dan Props React Native
        </Text>
      </View>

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

      <Text style={styles.sectionTitle}>
        Daftar Mahasiswa
      </Text>

      <FlatList
        data={mahasiswa}
        keyExtractor={(item) => item.nim}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item, index }) => (
          <StudentCard
            nim={item.nim}
            nama={item.nama}
            prodi={item.prodi}
            index={index}
          />
        )}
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
    marginBottom: 20,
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
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },

  infoLabel: {
    color: '#dbeafe',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  infoNumber: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 5,
  },

  infoIcon: {
    fontSize: 38,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },

  listContent: {
    paddingBottom: 25,
  },
});