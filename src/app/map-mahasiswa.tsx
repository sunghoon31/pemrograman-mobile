import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function MapMahasiswa() {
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
        Menampilkan data menggunakan JavaScript map()
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoNumber}>
          {mahasiswa.length}
        </Text>

        <View>
          <Text style={styles.infoTitle}>
            Data Mahasiswa
          </Text>
          <Text style={styles.infoText}>
            Data ditampilkan menggunakan map()
          </Text>
        </View>
      </View>

      {/* Menampilkan data menggunakan map() */}
      {mahasiswa.map((item, index) => (
        <View style={styles.card} key={item.nim}>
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
          </View>

          <View style={styles.divider} />

          <Text style={styles.label}>
            PROGRAM STUDI
          </Text>

          <Text style={styles.prodi}>
            {item.prodi}
          </Text>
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
    fontSize: 13,
    color: '#64748b',
    marginTop: 6,
    marginBottom: 20,
  },

  infoCard: {
    backgroundColor: '#2563eb',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  infoNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginRight: 15,
  },

  infoTitle: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },

  infoText: {
    color: '#dbeafe',
    fontSize: 11,
    marginTop: 4,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 18,
    marginBottom: 13,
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
    alignItems: 'center',
    justifyContent: 'center',
  },

  numberText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 'bold',
  },

  identity: {
    marginLeft: 12,
    flex: 1,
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