import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const STORAGE_KEY = '@naellapp:nama_mahasiswa';

export default function AsyncStorageGetScreen() {
  const [nama, setNama] = useState('');
  const [status, setStatus] = useState('Memeriksa penyimpanan...');
  const [loading, setLoading] = useState(false);

  const ambilData = async () => {
    try {
      setLoading(true);

      const dataTersimpan = await AsyncStorage.getItem(STORAGE_KEY);

      if (dataTersimpan !== null) {
        setNama(dataTersimpan);
        setStatus('Data berhasil ditemukan di penyimpanan lokal.');
      } else {
        setNama('');
        setStatus('Belum ada data yang tersimpan.');
      }
    } catch (error) {
      console.error('Gagal mengambil data:', error);
      setStatus('Terjadi kesalahan saat mengambil data.');
      Alert.alert('Error', 'Gagal mengambil data dari AsyncStorage.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ambilData();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerLabel}>NAELLAPP LEARNING HUB</Text>
          <Text style={styles.headerTitle}>AsyncStorage</Text>
          <Text style={styles.headerSubtitle}>
            Mengambil dan menampilkan data dari penyimpanan lokal.
          </Text>

          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>
              PRAKTIKUM 36 • GET ITEM
            </Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* INFORMASI */}
          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>📚 Tentang Get Item</Text>
            <Text style={styles.infoText}>
              AsyncStorage.getItem() digunakan untuk mengambil data yang
              sebelumnya disimpan menggunakan AsyncStorage.setItem().
            </Text>

            <View style={styles.codeBox}>
              <Text style={styles.codeText}>
                AsyncStorage.getItem('nama_key')
              </Text>
            </View>
          </View>

          {/* DATA TERSIMPAN */}
          <View style={styles.dataCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardEyebrow}>HASIL PENYIMPANAN</Text>
                <Text style={styles.sectionTitle}>Data Mahasiswa</Text>
              </View>

              <View style={styles.storageIcon}>
                <Text style={styles.storageIconText}>💾</Text>
              </View>
            </View>

            <Text style={styles.fieldLabel}>Nama yang tersimpan</Text>

            <View style={styles.resultBox}>
              <Text style={nama ? styles.resultText : styles.emptyText}>
                {nama || 'Belum ada data tersimpan'}
              </Text>
            </View>

            <View style={styles.statusBox}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: nama ? '#16a34a' : '#f59e0b' },
                ]}
              />
              <Text style={styles.statusText}>{status}</Text>
            </View>

            <TouchableOpacity
              style={[
                styles.primaryButton,
                loading && styles.disabledButton,
              ]}
              onPress={ambilData}
              disabled={loading}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>
                {loading ? 'Mengambil Data...' : '↻  Ambil Data Kembali'}
              </Text>
            </TouchableOpacity>

            {/* TOMBOL KEMBALI KE HALAMAN SIMPAN DATA */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.push('/async-storage')}
              activeOpacity={0.85}
            >
              <Text style={styles.backButtonText}>
                ✏️  Buka Halaman Simpan Data
              </Text>
            </TouchableOpacity>
          </View>

          {/* PENJELASAN */}
          <View style={styles.explanationCard}>
            <Text style={styles.sectionTitle}>⚙️ Cara Kerja Program</Text>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>01</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Membaca Penyimpanan</Text>
                <Text style={styles.stepDescription}>
                  Program menjalankan AsyncStorage.getItem() berdasarkan key
                  yang sudah ditentukan.
                </Text>
              </View>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>02</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Memeriksa Data</Text>
                <Text style={styles.stepDescription}>
                  Jika data ditemukan, hasilnya akan dikembalikan sebagai
                  string. Jika tidak ditemukan, hasilnya null.
                </Text>
              </View>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>03</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Menampilkan Hasil</Text>
                <Text style={styles.stepDescription}>
                  Data yang diperoleh dimasukkan ke state menggunakan
                  setNama(), kemudian ditampilkan pada halaman.
                </Text>
              </View>
            </View>
          </View>

          {/* KEY STORAGE */}
          <View style={styles.keyCard}>
            <Text style={styles.fieldLabel}>Storage Key yang digunakan</Text>
            <Text style={styles.keyText}>{STORAGE_KEY}</Text>
            <Text style={styles.keyDescription}>
              Key ini harus sama dengan key yang digunakan pada halaman
              penyimpanan data.
            </Text>
          </View>

          <Text style={styles.footer}>
            NAELLAPP • React Native AsyncStorage Practice
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },

  header: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 24,
    paddingTop: 35,
    paddingBottom: 32,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  headerLabel: {
    color: '#93c5fd',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
  },

  headerTitle: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '900',
    marginTop: 13,
  },

  headerSubtitle: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 8,
  },

  headerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1e3a8a',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 18,
  },

  headerBadgeText: {
    color: '#dbeafe',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  content: {
    padding: 18,
  },

  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 19,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  sectionTitle: {
    color: '#0f172a',
    fontSize: 17,
    fontWeight: '800',
  },

  infoText: {
    color: '#64748b',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },

  codeBox: {
    backgroundColor: '#0f172a',
    borderRadius: 11,
    padding: 13,
    marginTop: 15,
  },

  codeText: {
    color: '#93c5fd',
    fontSize: 12,
    fontWeight: '700',
  },

  dataCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 23,
  },

  cardEyebrow: {
    color: '#2563eb',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 6,
  },

  storageIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#eff6ff',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  storageIconText: {
    fontSize: 23,
  },

  fieldLabel: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 9,
  },

  resultBox: {
    minHeight: 58,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 16,
    justifyContent: 'center',
  },

  resultText: {
    color: '#0f172a',
    fontSize: 17,
    fontWeight: '800',
  },

  emptyText: {
    color: '#94a3b8',
    fontSize: 14,
    fontStyle: 'italic',
  },

  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 18,
  },

  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 10,
    marginRight: 9,
  },

  statusText: {
    color: '#64748b',
    fontSize: 12,
    flex: 1,
  },

  primaryButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 13,
    alignItems: 'center',
  },

  primaryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },

  disabledButton: {
    opacity: 0.6,
  },

  backButton: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    padding: 15,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 12,
  },

  backButtonText: {
    color: '#1d4ed8',
    fontSize: 14,
    fontWeight: '800',
  },

  explanationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  step: {
    flexDirection: 'row',
    marginTop: 20,
  },

  stepNumber: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '900',
    width: 38,
  },

  stepContent: {
    flex: 1,
  },

  stepTitle: {
    color: '#1e293b',
    fontSize: 13,
    fontWeight: '800',
  },

  stepDescription: {
    color: '#64748b',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },

  keyCard: {
    backgroundColor: '#e0f2fe',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#bae6fd',
  },

  keyText: {
    color: '#075985',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 4,
  },

  keyDescription: {
    color: '#0369a1',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 8,
  },

  footer: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 25,
    letterSpacing: 1,
  },
});