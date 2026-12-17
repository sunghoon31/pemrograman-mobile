
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

type Student = {
  id: number;
  nim: string;
  nama: string;
  prodi: string;
  email: string;
};

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function StudentManagementScreen() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [error, setError] = useState('');

  const [nim, setNim] = useState('');
  const [nama, setNama] = useState('');
  const [prodi, setProdi] = useState('');
  const [email, setEmail] = useState('');

  const loadStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Gagal mengambil data mahasiswa.');

      const result = await response.json();

      const mappedStudents: Student[] = result.map((user: any) => ({
        id: user.id,
        nim: `2026${String(user.id).padStart(4, '0')}`,
        nama: user.name,
        prodi: 'Sistem Informasi',
        email: user.email.toLowerCase(),
      }));

      setStudents(mappedStudents);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  const filteredStudents = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return students.filter(
      (student) =>
        student.nama.toLowerCase().includes(keyword) ||
        student.nim.toLowerCase().includes(keyword)
    );
  }, [students, search]);

  const resetForm = () => {
    setNim('');
    setNama('');
    setProdi('');
    setEmail('');
    setEditingStudent(null);
  };

  const openAddForm = () => {
    resetForm();
    setModalVisible(true);
  };

  const openEditForm = (student: Student) => {
    setEditingStudent(student);
    setNim(student.nim);
    setNama(student.nama);
    setProdi(student.prodi);
    setEmail(student.email);
    setModalVisible(true);
  };

  const validateForm = () => {
    if (!nim.trim() || !nama.trim() || !prodi.trim() || !email.trim()) {
      Alert.alert('Validasi', 'Semua field wajib diisi.');
      return false;
    }

    if (!/^\d+$/.test(nim.trim())) {
      Alert.alert('Validasi', 'NIM harus berupa angka.');
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Validasi', 'Format email tidak valid.');
      return false;
    }

    const duplicateNim = students.some(
      (student) =>
        student.nim === nim.trim() &&
        student.id !== editingStudent?.id
    );

    if (duplicateNim) {
      Alert.alert('Validasi', 'NIM sudah digunakan.');
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    const studentData = {
      nim: nim.trim(),
      nama: nama.trim(),
      prodi: prodi.trim(),
      email: email.trim().toLowerCase(),
    };

    try {
      setSaving(true);

      if (editingStudent) {
        // PUT: mengubah data mahasiswa
        const response = await fetch(`${API_URL}/${editingStudent.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(studentData),
        });

        if (!response.ok) throw new Error('Gagal mengubah data mahasiswa.');

        const updatedStudent: Student = {
          ...editingStudent,
          ...studentData,
        };

        setStudents((current) =>
          current.map((item) =>
            item.id === editingStudent.id ? updatedStudent : item
          )
        );

        Alert.alert('Berhasil', 'Data mahasiswa berhasil diperbarui.');
      } else {
        // POST: menambahkan data mahasiswa
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(studentData),
        });

        if (!response.ok) throw new Error('Gagal menambahkan mahasiswa.');

        const result = await response.json();

        const newStudent: Student = {
          id: result.id ?? Date.now(),
          ...studentData,
        };

        setStudents((current) => [newStudent, ...current]);

        Alert.alert('Berhasil', 'Mahasiswa berhasil ditambahkan.');
      }

      setModalVisible(false);
      resetForm();
    } catch (err) {
      Alert.alert(
        'Kesalahan',
        err instanceof Error ? err.message : 'Terjadi kesalahan.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (student: Student) => {
    Alert.alert(
      'Konfirmasi Hapus',
      `Apakah Anda yakin ingin menghapus ${student.nama}?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await fetch(`${API_URL}/${student.id}`, {
                method: 'DELETE',
              });

              if (!response.ok) {
                throw new Error('Gagal menghapus data mahasiswa.');
              }

              setStudents((current) =>
                current.filter((item) => item.id !== student.id)
              );

              Alert.alert('Berhasil', 'Data mahasiswa berhasil dihapus.');
            } catch (err) {
              Alert.alert(
                'Kesalahan',
                err instanceof Error ? err.message : 'Terjadi kesalahan.'
              );
            }
          },
        },
      ]
    );
  };

  const renderStudent = ({ item }: { item: Student }) => (
    <View style={styles.studentCard}>
      <View style={styles.studentTop}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.nama.charAt(0).toUpperCase()}
          </Text>
        </View>

        <View style={styles.studentInfo}>
          <Text style={styles.studentName}>{item.nama}</Text>
          <Text style={styles.studentNim}>NIM: {item.nim}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Mahasiswa</Text>
        </View>
      </View>

      <View style={styles.studentDetails}>
        <Text style={styles.detailText}>🎓 {item.prodi}</Text>
        <Text style={styles.detailText}>✉ {item.email}</Text>
      </View>

      <View style={styles.actionRow}>
        <Pressable
          style={styles.editButton}
          onPress={() => openEditForm(item)}
        >
          <Text style={styles.editButtonText}>✎ Edit</Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={() => handleDelete(item)}
        >
          <Text style={styles.deleteButtonText}>⌫ Hapus</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>STUDENT MANAGEMENT</Text>
        <Text style={styles.headerTitle}>Data Mahasiswa</Text>
        <Text style={styles.headerSubtitle}>
          Kelola informasi mahasiswa dengan mudah.
        </Text>

        <View style={styles.statBox}>
          <View>
            <Text style={styles.statNumber}>{students.length}</Text>
            <Text style={styles.statLabel}>Total Mahasiswa</Text>
          </View>
          <Text style={styles.statIcon}>🎓</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Daftar Mahasiswa</Text>
            <Text style={styles.sectionSubtitle}>
              Cari, tambah, edit, dan hapus data
            </Text>
          </View>

          <Pressable style={styles.addButton} onPress={openAddForm}>
            <Text style={styles.addButtonText}>+ Tambah</Text>
          </Pressable>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Cari nama atau NIM mahasiswa..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />

        {loading ? (
          <View style={styles.centerState}>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={styles.stateText}>Memuat data mahasiswa...</Text>
          </View>
        ) : error ? (
          <View style={styles.centerState}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable style={styles.retryButton} onPress={loadStudents}>
              <Text style={styles.retryText}>Coba Lagi</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={filteredStudents}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderStudent}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>📂</Text>
                <Text style={styles.emptyTitle}>Data tidak ditemukan</Text>
                <Text style={styles.emptySubtitle}>
                  Coba kata kunci lain atau tambahkan mahasiswa baru.
                </Text>
              </View>
            }
          />
        )}
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => {
          if (!saving) {
            setModalVisible(false);
            resetForm();
          }
        }}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalCard}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeading}>
                <View>
                  <Text style={styles.modalTitle}>
                    {editingStudent ? 'Edit Mahasiswa' : 'Tambah Mahasiswa'}
                  </Text>
                  <Text style={styles.modalSubtitle}>
                    Lengkapi informasi mahasiswa berikut.
                  </Text>
                </View>

                <Pressable
                  disabled={saving}
                  onPress={() => {
                    setModalVisible(false);
                    resetForm();
                  }}
                >
                  <Text style={styles.closeButton}>✕</Text>
                </Pressable>
              </View>

              <Text style={styles.inputLabel}>NIM</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 20260001"
                placeholderTextColor="#94A3B8"
                value={nim}
                onChangeText={setNim}
                keyboardType="numeric"
              />

              <Text style={styles.inputLabel}>Nama Lengkap</Text>
              <TextInput
                style={styles.input}
                placeholder="Masukkan nama mahasiswa"
                placeholderTextColor="#94A3B8"
                value={nama}
                onChangeText={setNama}
              />

              <Text style={styles.inputLabel}>Program Studi</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: Sistem Informasi"
                placeholderTextColor="#94A3B8"
                value={prodi}
                onChangeText={setProdi}
              />

              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="nama@email.com"
                placeholderTextColor="#94A3B8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Pressable
                style={[styles.saveButton, saving && styles.disabledButton]}
                onPress={handleSave}
                disabled={saving}
              >
                {saving ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.saveButtonText}>
                    {editingStudent ? 'Simpan Perubahan' : 'Simpan Mahasiswa'}
                  </Text>
                )}
              </Pressable>

              <Pressable
                style={styles.cancelButton}
                disabled={saving}
                onPress={() => {
                  setModalVisible(false);
                  resetForm();
                }}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  header: {
    backgroundColor: '#102A56',
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerLabel: {
    color: '#93C5FD',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 8,
  },
  headerSubtitle: { color: '#CBD5E1', fontSize: 12, marginTop: 5 },
  statBox: {
    marginTop: 20,
    backgroundColor: '#1E4074',
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statNumber: { color: '#FFFFFF', fontSize: 27, fontWeight: '800' },
  statLabel: { color: '#BFDBFE', fontSize: 11, marginTop: 2 },
  statIcon: { fontSize: 30 },
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 20 },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A' },
  sectionSubtitle: { color: '#64748B', fontSize: 11, marginTop: 4 },
  addButton: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  addButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 13,
    color: '#0F172A',
    marginBottom: 14,
  },
  listContent: { paddingBottom: 30 },
  studentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  studentTop: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#1D4ED8', fontWeight: '800', fontSize: 18 },
  studentInfo: { flex: 1, marginLeft: 11 },
  studentName: { color: '#0F172A', fontWeight: '800', fontSize: 14 },
  studentNim: { color: '#64748B', fontSize: 11, marginTop: 3 },
  badge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: { color: '#2563EB', fontSize: 9, fontWeight: '700' },
  studentDetails: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    marginTop: 13,
    paddingTop: 11,
    gap: 7,
  },
  detailText: { color: '#475569', fontSize: 11 },
  actionRow: { flexDirection: 'row', gap: 9, marginTop: 14 },
  editButton: {
    flex: 1,
    backgroundColor: '#EFF6FF',
    borderRadius: 9,
    alignItems: 'center',
    paddingVertical: 10,
  },
  editButtonText: { color: '#1D4ED8', fontSize: 12, fontWeight: '700' },
  deleteButton: {
    flex: 1,
    backgroundColor: '#FEF2F2',
    borderRadius: 9,
    alignItems: 'center',
    paddingVertical: 10,
  },
  deleteButtonText: { color: '#DC2626', fontSize: 12, fontWeight: '700' },
  centerState: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  stateText: { color: '#64748B', fontSize: 12, marginTop: 12 },
  errorText: { color: '#DC2626', textAlign: 'center', fontSize: 13 },
  retryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 9,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginTop: 12,
  },
  retryText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
  emptyState: { alignItems: 'center', paddingTop: 45, paddingHorizontal: 20 },
  emptyIcon: { fontSize: 35 },
  emptyTitle: {
    color: '#0F172A',
    fontWeight: '800',
    fontSize: 15,
    marginTop: 12,
  },
  emptySubtitle: {
    color: '#64748B',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.55)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 22,
    maxHeight: '90%',
  },
  modalHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  modalTitle: { color: '#0F172A', fontSize: 19, fontWeight: '800' },
  modalSubtitle: { color: '#64748B', fontSize: 11, marginTop: 5 },
  closeButton: { color: '#64748B', fontSize: 20, paddingHorizontal: 5 },
  inputLabel: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 13,
    color: '#0F172A',
  },
  saveButton: {
    backgroundColor: '#2563EB',
    borderRadius: 11,
    alignItems: 'center',
    paddingVertical: 14,
    marginTop: 23,
  },
  saveButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  disabledButton: { opacity: 0.6 },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 13,
    marginBottom: 10,
  },
  cancelButtonText: { color: '#64748B', fontSize: 12, fontWeight: '700' },
});
