import {
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function FlatListMahasiswa() {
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

  // Komponen untuk menampilkan setiap data mahasiswa
  const renderItem = ({ item, index }: any) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.numberBox}>
          <Text style={styles.numberText}>
            {index + 1}
          </Text>
        </View>

        <View style={styles.identity}>
          <Text style={styles.nama}>
            {item.nama}
          </Text>

          <Text style={styles.nim}>
            NIM: {item.nim}
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.label}>PROGRAM STUDI</Text>
      <Text style={styles.prodi}>{item.prodi}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.title}>Data Mahasiswa</Text>
        <Text style={styles.subtitle}>
          Daftar mahasiswa menggunakan FlatList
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

      {/* Menampilkan data menggunakan FlatList */}
      <FlatList
        data={mahasiswa}
        renderItem={renderItem}
        keyExtractor={(item) => item.nim}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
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

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  numberBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
  },

  numberText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 'bold',
  },

  identity: {
    flex: 1,
    marginLeft: 12,
  },

  nama: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1e293b',
  },

  nim: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },

  arrow: {
    fontSize: 25,
    color: '#94a3b8',
  },

  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 13,
  },

  label: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94a3b8',
    letterSpacing: 1,
    marginBottom: 5,
  },

  prodi: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
});