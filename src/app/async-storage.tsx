
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const STORAGE_PREFIX = '@naellapp:mahasiswa:';

type Mahasiswa = {
  key: string;
  nama: string;
  prodi: string;
};

export default function AsyncStorageScreen() {
  const [nama, setNama] = useState('');
  const [prodi, setProdi] = useState('');
  const [daftarData, setDaftarData] = useState<Mahasiswa[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingKey, setEditingKey] = useState<string | null>(null);

  // MEMBACA DATA DARI ASYNCSTORAGE
  const ambilData = async () => {
    try {
      setLoading(true);

      const keys = await AsyncStorage.getAllKeys();

      const keysMahasiswa = keys.filter((key) =>
        key.startsWith(STORAGE_PREFIX)
      );

      if (keysMahasiswa.length === 0) {
        setDaftarData([]);
        return;
      }

      const hasil = await AsyncStorage.multiGet(keysMahasiswa);

      const dataMahasiswa: Mahasiswa[] = hasil
        .filter(([key, value]) => key !== null && value !== null)
        .map(([key, value]) => {
          let data: { nama?: string; prodi?: string };

          try {
            // Membaca format JSON terbaru
            data = JSON.parse(value as string);
          } catch {
            // Mendukung data lama yang hanya menyimpan nama
            data = { nama: value as string, prodi: '' };
          }

          return {
            key: key as string,
            nama: data.nama || '',
            prodi: data.prodi || '',
          };
        });

      setDaftarData(dataMahasiswa);
    } catch (error) {
      console.error('Gagal mengambil data:', error);
      window.alert('Gagal mengambil data dari penyimpanan.');
    } finally {
      setLoading(false);
    }
  };

  // MENYIMPAN DATA BARU
  const simpanData = async () => {
    const namaBersih = nama.trim();
    const prodiBersih = prodi.trim();

    if (!namaBersih || !prodiBersih) {
      window.alert('Nama dan program studi wajib diisi.');
      return;
    }

    try {
      setLoading(true);

      const id = `${Date.now()}_${Math.floor(Math.random() * 100000)}`;
      const key = `${STORAGE_PREFIX}${id}`;

      const dataBaru = {
        nama: namaBersih,
        prodi: prodiBersih,
      };

      await AsyncStorage.setItem(key, JSON.stringify(dataBaru));

      setNama('');
      setProdi('');

      await ambilData();

      window.alert('Data mahasiswa berhasil disimpan.');
    } catch (error) {
      console.error('Gagal menyimpan data:', error);
      window.alert('Data gagal disimpan.');
    } finally {
      setLoading(false);
    }
  };

  // MEMBUKA FORM EDIT
  const mulaiEdit = (item: Mahasiswa) => {
    setEditingKey(item.key);
    setNama(item.nama);
    setProdi(item.prodi);
  };

  // MEMPERBARUI DATA YANG TERSIMPAN
  const perbaruiData = async () => {
    const namaBersih = nama.trim();
    const prodiBersih = prodi.trim();

    if (!namaBersih || !prodiBersih) {
      window.alert('Nama dan program studi wajib diisi.');
      return;
    }

    if (!editingKey) {
      return;
    }

    try {
      setLoading(true);

      const dataTerbaru = {
        nama: namaBersih,
        prodi: prodiBersih,
      };

      // Menggunakan key yang sama untuk memperbarui data
      await AsyncStorage.setItem(
        editingKey,
        JSON.stringify(dataTerbaru)
      );

      // Membaca kembali nilai terbaru dari penyimpanan
      const hasilUpdate = await AsyncStorage.getItem(editingKey);

      if (hasilUpdate !== null) {
        const dataTerverifikasi = JSON.parse(hasilUpdate);

        setDaftarData((dataSebelumnya) =>
          dataSebelumnya.map((item) =>
            item.key === editingKey
              ? {
                  ...item,
                  nama: dataTerverifikasi.nama,
                  prodi: dataTerverifikasi.prodi,
                }
              : item
          )
        );

        window.alert('Data mahasiswa berhasil diperbarui.');

        setNama('');
        setProdi('');
        setEditingKey(null);
      } else {
        window.alert('Data tidak ditemukan setelah diperbarui.');
      }
    } catch (error) {
      console.error('Gagal memperbarui data:', error);
      window.alert('Data gagal diperbarui.');
    } finally {
      setLoading(false);
    }
  };

  // MEMBATALKAN EDIT
  const batalEdit = () => {
    setEditingKey(null);
    setNama('');
    setProdi('');
  };

  // MENGHAPUS DATA TERTENTU
  const hapusData = async (item: Mahasiswa) => {
    const konfirmasi = window.confirm(
      `Yakin ingin menghapus data ${item.nama}?`
    );

    if (!konfirmasi) return;

    try {
      setLoading(true);

      await AsyncStorage.removeItem(item.key);

      const hasil = await AsyncStorage.getItem(item.key);

      if (hasil === null) {
        setDaftarData((dataSebelumnya) =>
          dataSebelumnya.filter((data) => data.key !== item.key)
        );

        if (editingKey === item.key) {
          batalEdit();
        }

        window.alert(`Data ${item.nama} berhasil dihapus.`);
      } else {
        window.alert('Data belum berhasil dihapus.');
      }
    } catch (error) {
      console.error('Gagal menghapus data:', error);
      window.alert('Terjadi kesalahan saat menghapus data.');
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
            Pengelolaan data mahasiswa menggunakan penyimpanan lokal.
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              PRAKTIKUM 36 • STORAGE MANAGEMENT
            </Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* INFORMASI */}
          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>
              📚 Tentang AsyncStorage
            </Text>
            <Text style={styles.description}>
              AsyncStorage digunakan untuk menyimpan data secara lokal.
              Aplikasi ini menerapkan operasi Create, Read, Update, dan
              Delete (CRUD) untuk mengelola data mahasiswa.
            </Text>
          </View>

          {/* FORM DATA */}
          <View style={styles.card}>
            <View style={styles.formHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>
                  {editingKey ? 'MODE EDIT DATA' : 'INPUT DATA'}
                </Text>
                <Text style={styles.sectionTitle}>
                  {editingKey
                    ? 'Perbarui Mahasiswa'
                    : 'Tambah Mahasiswa'}
                </Text>
              </View>

              <Text style={styles.formIcon}>
                {editingKey ? '📝' : '✏️'}
              </Text>
            </View>

            {editingKey && (
              <View style={styles.editNotice}>
                <Text style={styles.editNoticeText}>
                  Anda sedang mengubah data mahasiswa. Isi formulir
                  kemudian tekan tombol Perbarui Data.
                </Text>
              </View>
            )}

            <Text style={styles.label}>Nama Mahasiswa</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan nama mahasiswa..."
              placeholderTextColor="#94a3b8"
              value={nama}
              onChangeText={setNama}
              editable={!loading}
            />

            <Text style={styles.label}>Program Studi</Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh: Sistem Informasi"
              placeholderTextColor="#94a3b8"
              value={prodi}
              onChangeText={setProdi}
              editable={!loading}
            />

            <TouchableOpacity
              style={[
                styles.saveButton,
                loading && styles.disabledButton,
                editingKey && styles.updateButton,
              ]}
              onPress={editingKey ? perbaruiData : simpanData}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.saveButtonText}>
                  {editingKey ? '✓ Perbarui Data' : '+ Simpan Data'}
                </Text>
              )}
            </TouchableOpacity>

            {editingKey && (
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={batalEdit}
                disabled={loading}
              >
                <Text style={styles.cancelButtonText}>
                  Batal Edit
                </Text>
              </TouchableOpacity>
            )}

            <Text style={styles.helper}>
              {editingKey
                ? 'Perubahan akan menggantikan data lama.'
                : 'Anda dapat menambahkan beberapa mahasiswa.'}
            </Text>
          </View>

          {/* DAFTAR DATA */}
          <View style={styles.card}>
            <View style={styles.listHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>LOCAL STORAGE</Text>
                <Text style={styles.sectionTitle}>
                  Daftar Mahasiswa
                </Text>
              </View>

              <View style={styles.counter}>
                <Text style={styles.counterText}>
                  {daftarData.length}
                </Text>
              </View>
            </View>

            {loading && daftarData.length === 0 ? (
              <View style={styles.emptyBox}>
                <ActivityIndicator size="large" color="#2563eb" />
                <Text style={styles.emptyText}>Memuat data...</Text>
              </View>
            ) : daftarData.length === 0 ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyIcon}>📭</Text>
                <Text style={styles.emptyTitle}>
                  Data Tidak Tersedia
                </Text>
                <Text style={styles.emptyText}>
                  Belum ada data mahasiswa yang tersimpan.
                  Silakan tambahkan data melalui formulir di atas.
                </Text>
              </View>
            ) : (
              daftarData.map((item, index) => (
                <View style={styles.dataItem} key={item.key}>
                  <View style={styles.numberBox}>
                    <Text style={styles.numberText}>
                      {index + 1}
                    </Text>
                  </View>

                  <View style={styles.dataInfo}>
                    <Text style={styles.dataName}>
                      {item.nama}
                    </Text>
                    <Text style={styles.dataProdi}>
                      {item.prodi || 'Program studi belum diisi'}
                    </Text>
                    <Text style={styles.dataStatus}>
                      ● Data tersimpan
                    </Text>
                  </View>

                  <View style={styles.actionButtons}>
                    <TouchableOpacity
                      style={styles.editButton}
                      onPress={() => mulaiEdit(item)}
                      disabled={loading}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.editButtonText}>✏️</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => hapusData(item)}
                      disabled={loading}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.deleteText}>🗑</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}

            <TouchableOpacity
              style={styles.refreshButton}
              onPress={ambilData}
              disabled={loading}
              activeOpacity={0.8}
            >
              <Text style={styles.refreshText}>
                ↻ Perbarui Daftar Data
              </Text>
            </TouchableOpacity>
          </View>

          {/* PENJELASAN */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>
              ⚙️ Cara Kerja Program
            </Text>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>01</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Create - Menyimpan</Text>
                <Text style={styles.stepDescription}>
                  AsyncStorage.setItem() menyimpan nama dan program
                  studi dalam format JSON.
                </Text>
              </View>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>02</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Read - Membaca</Text>
                <Text style={styles.stepDescription}>
                  getAllKeys() dan multiGet() mengambil data yang
                  tersimpan pada AsyncStorage.
                </Text>
              </View>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>03</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Update - Memperbarui</Text>
                <Text style={styles.stepDescription}>
                  setItem() menggunakan key yang sama untuk
                  mengganti nilai lama dengan data terbaru.
                </Text>
              </View>
            </View>

            <View style={styles.step}>
              <Text style={styles.stepNumber}>04</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Delete - Menghapus</Text>
                <Text style={styles.stepDescription}>
                  removeItem() menghapus data tertentu berdasarkan
                  key yang dipilih.
                </Text>
              </View>
            </View>
          </View>

          {/* CONTOH KODE */}
          <View style={styles.codeCard}>
            <Text style={styles.codeTitle}>
              Contoh Update AsyncStorage
            </Text>

            <Text style={styles.code}>
              {'await AsyncStorage.setItem(\n'}
              {'  editingKey,\n'}
              {'  JSON.stringify(dataTerbaru)\n'}
              {');'}
            </Text>

            <Text style={styles.codeDescription}>
              Key tetap sama. Nilai yang disimpan diperbarui sehingga
              data terbaru dapat dibaca dan ditampilkan kembali.
            </Text>
          </View>

          <Text style={styles.footer}>
            NAELLAPP • REACT NATIVE PRACTICE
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
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1e3a8a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 18,
  },
  badgeText: {
    color: '#dbeafe',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  content: {
    padding: 18,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 19,
    padding: 19,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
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
  description: {
    color: '#64748b',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  formIcon: {
    fontSize: 25,
    backgroundColor: '#eff6ff',
    padding: 10,
    borderRadius: 13,
  },
  eyebrow: {
    color: '#2563eb',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.4,
    marginBottom: 6,
  },
  label: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 9,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    color: '#0f172a',
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 18,
  },
  updateButton: {
    backgroundColor: '#0f766e',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  cancelButton: {
    backgroundColor: '#f1f5f9',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  cancelButtonText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '800',
  },
  helper: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 11,
  },
  editNotice: {
    backgroundColor: '#ccfbf1',
    borderRadius: 11,
    padding: 12,
    marginBottom: 10,
  },
  editNoticeText: {
    color: '#115e59',
    fontSize: 11,
    lineHeight: 18,
  },
  disabledButton: {
    opacity: 0.6,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  counter: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterText: {
    color: '#1d4ed8',
    fontSize: 16,
    fontWeight: '900',
  },
  emptyBox: {
    backgroundColor: '#f8fafc',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
    alignItems: 'center',
    padding: 28,
  },
  emptyIcon: {
    fontSize: 38,
    marginBottom: 10,
  },
  emptyTitle: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '800',
  },
  emptyText: {
    color: '#94a3b8',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 9,
  },
  dataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 13,
    padding: 12,
    marginBottom: 10,
  },
  numberBox: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  numberText: {
    color: '#1d4ed8',
    fontWeight: '900',
  },
  dataInfo: {
    flex: 1,
  },
  dataName: {
    color: '#0f172a',
    fontSize: 13,
    fontWeight: '800',
  },
  dataProdi: {
    color: '#64748b',
    fontSize: 11,
    marginTop: 4,
  },
  dataStatus: {
    color: '#16a34a',
    fontSize: 10,
    marginTop: 5,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginLeft: 5,
  },
  editButton: {
    backgroundColor: '#dbeafe',
    width: 35,
    height: 35,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButtonText: {
    fontSize: 15,
  },
  deleteButton: {
    backgroundColor: '#fee2e2',
    width: 35,
    height: 35,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteText: {
    fontSize: 15,
  },
  refreshButton: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  refreshText: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: '800',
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
  codeCard: {
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
  },
  codeTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  code: {
    color: '#93c5fd',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 20,
    marginTop: 13,
  },
  codeDescription: {
    color: '#cbd5e1',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 10,
  },
  footer: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1,
  },
});
