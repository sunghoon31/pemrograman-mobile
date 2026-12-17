
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

const STORAGE_KEY = '@naellapp:mahasiswa_crud';

type Mahasiswa = {
  id: string;
  nama: string;
  nim: string;
  prodi: string;
};

export default function AsyncStorageSetScreen() {
  const [dataMahasiswa, setDataMahasiswa] = useState<Mahasiswa[]>([]);
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [prodi, setProdi] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [memuatAwal, setMemuatAwal] = useState(true);
  const [pesan, setPesan] = useState('');

  // READ: Mengambil data dari AsyncStorage
  const ambilData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);

      if (jsonValue !== null) {
        const parsed = JSON.parse(jsonValue);

        if (Array.isArray(parsed)) {
          setDataMahasiswa(parsed);
        } else {
          setDataMahasiswa([]);
        }
      } else {
        setDataMahasiswa([]);
      }
    } catch (error) {
      console.error('Gagal mengambil data:', error);
      setPesan('Gagal membaca data dari penyimpanan.');
    } finally {
      setMemuatAwal(false);
    }
  };

  useEffect(() => {
    ambilData();
  }, []);

  // CREATE: Menambahkan mahasiswa baru
  const tambahData = async () => {
    if (!nama.trim() || !nim.trim() || !prodi.trim()) {
      window.alert('Semua kolom harus diisi!');
      return;
    }

    try {
      setLoading(true);

      const mahasiswaBaru: Mahasiswa = {
        id: Date.now().toString(),
        nama: nama.trim(),
        nim: nim.trim(),
        prodi: prodi.trim(),
      };

      const dataBaru = [...dataMahasiswa, mahasiswaBaru];

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(dataBaru)
      );

      setDataMahasiswa(dataBaru);
      resetForm();
      setPesan('Data mahasiswa berhasil ditambahkan.');
      window.alert('Data mahasiswa berhasil disimpan!');
    } catch (error) {
      console.error('Gagal menambahkan data:', error);
      window.alert('Gagal menyimpan data mahasiswa.');
    } finally {
      setLoading(false);
    }
  };

  // Mengisi form dengan data yang akan diedit
  const mulaiEdit = (item: Mahasiswa) => {
    setEditingId(item.id);
    setNama(item.nama);
    setNim(item.nim);
    setProdi(item.prodi);
    setPesan('Mode edit aktif. Silakan ubah data mahasiswa.');
  };

  // UPDATE: Memperbarui data mahasiswa
  const perbaruiData = async () => {
    if (!nama.trim() || !nim.trim() || !prodi.trim()) {
      window.alert('Semua kolom harus diisi!');
      return;
    }

    try {
      setLoading(true);

      const dataTerbaru = dataMahasiswa.map((item) =>
        item.id === editingId
          ? {
              ...item,
              nama: nama.trim(),
              nim: nim.trim(),
              prodi: prodi.trim(),
            }
          : item
      );

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(dataTerbaru)
      );

      setDataMahasiswa(dataTerbaru);
      resetForm();
      setPesan('Data mahasiswa berhasil diperbarui.');
      window.alert('Data berhasil diperbarui!');
    } catch (error) {
      console.error('Gagal memperbarui data:', error);
      window.alert('Gagal memperbarui data mahasiswa.');
    } finally {
      setLoading(false);
    }
  };

  // DELETE: Menghapus satu data mahasiswa
  const hapusData = async (id: string) => {
    const konfirmasi = window.confirm(
      'Apakah Anda yakin ingin menghapus data mahasiswa ini?'
    );

    if (!konfirmasi) return;

    try {
      setLoading(true);

      const dataTerbaru = dataMahasiswa.filter(
        (item) => item.id !== id
      );

      if (dataTerbaru.length === 0) {
        // Jika data terakhir dihapus, hapus key dari AsyncStorage
        await AsyncStorage.removeItem(STORAGE_KEY);
      } else {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(dataTerbaru)
        );
      }

      setDataMahasiswa(dataTerbaru);

      if (editingId === id) {
        resetForm();
      }

      setPesan('Data mahasiswa berhasil dihapus.');
      window.alert('Data berhasil dihapus!');
    } catch (error) {
      console.error('Gagal menghapus data:', error);
      window.alert('Gagal menghapus data mahasiswa.');
    } finally {
      setLoading(false);
    }
  };

  // Membatalkan atau mengosongkan form
  const resetForm = () => {
    setNama('');
    setNim('');
    setProdi('');
    setEditingId(null);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#102A56" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerIconBox}>
              <Text style={styles.headerIcon}>💾</Text>
            </View>
            <Text style={styles.headerLabel}>PRAKTIKUM REACT NATIVE</Text>
          </View>

          <Text style={styles.headerTitle}>AsyncStorage CRUD</Text>
          <Text style={styles.headerSubtitle}>
            Kelola data mahasiswa secara lokal menggunakan
            AsyncStorage tanpa membutuhkan database server.
          </Text>

          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>
              MATERI 37 • LOCAL STORAGE
            </Text>
          </View>
        </View>

        {/* RINGKASAN */}
        <View style={styles.statsCard}>
          <View style={styles.statsIcon}>
            <Text style={{ fontSize: 23 }}>👨‍🎓</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statsLabel}>Total Mahasiswa</Text>
            <Text style={styles.statsNumber}>
              {dataMahasiswa.length} Data
            </Text>
          </View>
          <View style={styles.statsStatus}>
            <Text style={styles.statsStatusText}>LOCAL</Text>
          </View>
        </View>

        {/* FORM */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>
                {editingId ? 'Edit Mahasiswa' : 'Tambah Mahasiswa'}
              </Text>
              <Text style={styles.sectionSubtitle}>
                {editingId
                  ? 'Ubah informasi mahasiswa yang dipilih.'
                  : 'Masukkan informasi mahasiswa baru.'}
              </Text>
            </View>
            <Text style={styles.sectionEmoji}>
              {editingId ? '✏️' : '📝'}
            </Text>
          </View>

          {editingId !== null && (
            <View style={styles.editNotice}>
              <Text style={styles.editNoticeText}>
                ✏️ Anda sedang mengedit data mahasiswa.
              </Text>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nama Lengkap</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan nama lengkap"
              placeholderTextColor="#94A3B8"
              value={nama}
              onChangeText={setNama}
              editable={!loading}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>NIM</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan NIM"
              placeholderTextColor="#94A3B8"
              value={nim}
              onChangeText={setNim}
              editable={!loading}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Program Studi</Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh: Sistem Informasi"
              placeholderTextColor="#94A3B8"
              value={prodi}
              onChangeText={setProdi}
              editable={!loading}
            />
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.pressed,
              loading && styles.disabled,
            ]}
            onPress={editingId ? perbaruiData : tambahData}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.primaryButtonIcon}>
                  {editingId ? '✓' : '+'}
                </Text>
                <Text style={styles.primaryButtonText}>
                  {editingId ? 'Simpan Perubahan' : 'Tambah Data'}
                </Text>
              </>
            )}
          </Pressable>

          {editingId !== null && (
            <Pressable
              style={styles.cancelButton}
              onPress={resetForm}
              disabled={loading}
            >
              <Text style={styles.cancelButtonText}>
                Batal Edit
              </Text>
            </Pressable>
          )}

          {editingId === null && (
            <Pressable
              style={styles.resetButton}
              onPress={resetForm}
              disabled={loading}
            >
              <Text style={styles.resetButtonText}>Reset Form</Text>
            </Pressable>
          )}
        </View>

        {/* DAFTAR DATA */}
        <View style={styles.listSection}>
          <View style={styles.listHeader}>
            <View>
              <Text style={styles.sectionTitle}>Data Mahasiswa</Text>
              <Text style={styles.sectionSubtitle}>
                Daftar data yang tersimpan di perangkat.
              </Text>
            </View>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>
                {dataMahasiswa.length}
              </Text>
            </View>
          </View>

          {memuatAwal ? (
            <View style={styles.emptyCard}>
              <ActivityIndicator color="#2563EB" size="large" />
              <Text style={styles.emptyTitle}>Memuat Data...</Text>
            </View>
          ) : dataMahasiswa.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>📭</Text>
              <Text style={styles.emptyTitle}>
                Data Tidak Tersedia
              </Text>
              <Text style={styles.emptyDescription}>
                Belum ada data mahasiswa yang tersimpan.
                Silakan tambahkan data melalui form di atas.
              </Text>
            </View>
          ) : (
            dataMahasiswa.map((item, index) => (
              <View key={item.id} style={styles.studentCard}>
                <View style={styles.studentTop}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {item.nama.charAt(0).toUpperCase()}
                    </Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.studentName}>
                      {item.nama}
                    </Text>
                    <Text style={styles.studentNumber}>
                      Mahasiswa #{index + 1}
                    </Text>
                  </View>

                  <View style={styles.studentBadge}>
                    <Text style={styles.studentBadgeText}>TERSIMPAN</Text>
                  </View>
                </View>

                <View style={styles.studentDivider} />

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>NIM</Text>
                  <Text style={styles.detailValue}>{item.nim}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Program Studi</Text>
                  <Text style={styles.detailValue}>{item.prodi}</Text>
                </View>

                <View style={styles.actionRow}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.editButton,
                      pressed && styles.pressed,
                    ]}
                    onPress={() => mulaiEdit(item)}
                    disabled={loading}
                  >
                    <Text style={styles.editButtonText}>✏️ Edit</Text>
                  </Pressable>

                  <Pressable
                    style={({ pressed }) => [
                      styles.deleteButton,
                      pressed && styles.pressed,
                    ]}
                    onPress={() => hapusData(item.id)}
                    disabled={loading}
                  >
                    <Text style={styles.deleteButtonText}>🗑 Hapus</Text>
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </View>

        {/* INFORMASI CRUD */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>📚 Operasi AsyncStorage</Text>

          <View style={styles.infoItem}>
            <Text style={styles.infoMethod}>CREATE</Text>
            <Text style={styles.infoDescription}>
              setItem() menyimpan data mahasiswa baru.
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoMethod}>READ</Text>
            <Text style={styles.infoDescription}>
              getItem() mengambil data dari penyimpanan lokal.
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoMethod}>UPDATE</Text>
            <Text style={styles.infoDescription}>
              setItem() menyimpan kembali data yang telah diperbarui.
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoMethod}>DELETE</Text>
            <Text style={styles.infoDescription}>
              removeItem() menghapus key ketika seluruh data sudah kosong.
            </Text>
          </View>
        </View>

        {/* PESAN STATUS */}
        {pesan !== '' && (
          <View style={styles.messageBox}>
            <Text style={styles.messageText}>{pesan}</Text>
          </View>
        )}

        <Text style={styles.footer}>
          Naellapp • Learning by Doing
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  scrollContent: {
    paddingBottom: 35,
  },
  header: {
    backgroundColor: '#102A56',
    paddingHorizontal: 24,
    paddingTop: 35,
    paddingBottom: 32,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerIconBox: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerIcon: {
    fontSize: 22,
  },
  headerLabel: {
    color: '#BFDBFE',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 9,
  },
  headerSubtitle: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 21,
  },
  headerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(96,165,250,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 19,
  },
  headerBadgeText: {
    color: '#BFDBFE',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginTop: 20,
    padding: 17,
    borderRadius: 17,
    elevation: 2,
    gap: 13,
  },
  statsIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsLabel: {
    color: '#64748B',
    fontSize: 12,
  },
  statsNumber: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 3,
  },
  statsStatus: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statsStatusText: {
    color: '#15803D',
    fontSize: 10,
    fontWeight: '800',
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginTop: 18,
    padding: 20,
    borderRadius: 20,
    elevation: 3,
    shadowColor: '#0F172A',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  sectionTitle: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
  },
  sectionEmoji: {
    fontSize: 27,
  },
  editNotice: {
    backgroundColor: '#FEF3C7',
    padding: 11,
    borderRadius: 10,
    marginBottom: 17,
  },
  editNoticeText: {
    color: '#92400E',
    fontSize: 12,
    fontWeight: '600',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: '#0F172A',
    fontSize: 14,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
    gap: 9,
  },
  primaryButtonIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.6,
  },
  resetButton: {
    alignItems: 'center',
    paddingVertical: 13,
    marginTop: 4,
  },
  resetButtonText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '700',
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 13,
    marginTop: 4,
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
  },
  cancelButtonText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '700',
  },
  listSection: {
    marginHorizontal: 18,
    marginTop: 25,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  countBadge: {
    backgroundColor: '#DBEAFE',
    width: 34,
    height: 34,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countText: {
    color: '#1D4ED8',
    fontSize: 14,
    fontWeight: '800',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 18,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 39,
    marginBottom: 12,
  },
  emptyTitle: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 12,
  },
  emptyDescription: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 8,
  },
  studentCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 17,
    marginBottom: 13,
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
  },
  studentTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#1D4ED8',
    fontSize: 18,
    fontWeight: '800',
  },
  studentName: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '800',
  },
  studentNumber: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 4,
  },
  studentBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 10,
  },
  studentBadgeText: {
    color: '#15803D',
    fontSize: 8,
    fontWeight: '800',
  },
  studentDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 10,
  },
  detailLabel: {
    color: '#64748B',
    fontSize: 12,
  },
  detailValue: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '700',
    flexShrink: 1,
    textAlign: 'right',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#DBEAFE',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: '800',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#FEE2E2',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '800',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginTop: 10,
    padding: 19,
    borderRadius: 18,
  },
  infoTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 17,
  },
  infoItem: {
    marginBottom: 13,
  },
  infoMethod: {
    color: '#2563EB',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 4,
  },
  infoDescription: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 18,
  },
  messageBox: {
    backgroundColor: '#DBEAFE',
    marginHorizontal: 18,
    marginTop: 17,
    padding: 13,
    borderRadius: 11,
  },
  messageText: {
    color: '#1E40AF',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 25,
  },
});
