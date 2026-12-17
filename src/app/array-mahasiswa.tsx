import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function ArrayMahasiswa() {
  // Array berisi 5 data mahasiswa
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
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Data Mahasiswa</Text>
      <Text style={styles.subtitle}>
        Contoh array yang berisi 5 data mahasiswa.
      </Text>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>TOTAL MAHASISWA</Text>
        <Text style={styles.summaryNumber}>
          {mahasiswa.length}
        </Text>
        <Text style={styles.summaryDescription}>
          Data tersimpan dalam sebuah array
        </Text>
      </View>

      {mahasiswa.map((item, index) => (
        <View style={styles.card} key={item.nim}>
          <View style={styles.cardHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.nama.charAt(0)}
              </Text>
            </View>

            <View style={styles.profile}>
              <Text style={styles.name}>{item.nama}</Text>
              <Text style={styles.nim}>NIM: {item.nim}</Text>
            </View>

            <Text style={styles.number}>
              0{index + 1}
            </Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.label}>PROGRAM STUDI</Text>
          <Text style={styles.prodi}>{item.prodi}</Text>
        </View>
      ))}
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
    fontSize: 25,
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
  summaryCard: {
    backgroundColor: '#2563eb',
    padding: 22,
    borderRadius: 16,
    marginBottom: 20,
  },
  summaryLabel: {
    color: '#dbeafe',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  summaryNumber: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  summaryDescription: {
    color: '#dbeafe',
    fontSize: 13,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  profile: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  nim: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  number: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#94a3b8',
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 15,
  },
  label: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94a3b8',
    letterSpacing: 1,
    marginBottom: 6,
  },
  prodi: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
});