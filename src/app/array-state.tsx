
import { useState } from 'react';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

type Mahasiswa = {
  id: string;
  nama: string;
  nim: string;
  prodi: string;
};

export default function ArrayState() {
  const [mahasiswa, setMahasiswa] = useState<Mahasiswa[]>([
    {
      id: '1',
      nama: 'Naelul Kirom Indalloh',
      nim: '2026001',
      prodi: 'Sistem Informasi',
    },
    {
      id: '2',
      nama: 'Muhammad Rizky',
      nim: '2026002',
      prodi: 'Informatika',
    },
    {
      id: '3',
      nama: 'Siti Nurhaliza',
      nim: '2026003',
      prodi: 'Sistem Informasi',
    },
  ]);

  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [prodi, setProdi] = useState('');
  const [pesan, setPesan] = useState('');

  // Menambahkan mahasiswa ke dalam array
  const tambahMahasiswa = () => {
    if (!nama.trim() || !nim.trim() || !prodi.trim()) {
      setPesan('Semua kolom harus diisi terlebih dahulu.');
      return;
    }

    const nimSudahAda = mahasiswa.some(
      (item) => item.nim === nim.trim()
    );

    if (nimSudahAda) {
      setPesan('NIM tersebut sudah terdaftar.');
      return;
    }

    const dataBaru: Mahasiswa = {
      id: Date.now().toString(),
      nama: nama.trim(),
      nim: nim.trim(),
      prodi: prodi.trim(),
    };

    setMahasiswa((dataSebelumnya) => [
      ...dataSebelumnya,
      dataBaru,
    ]);

    setNama('');
    setNim('');
    setProdi('');
    setPesan('Mahasiswa berhasil ditambahkan!');
  };

  // Menghapus mahasiswa berdasarkan ID
  const hapusMahasiswa = (id: string) => {
    setMahasiswa((dataSebelumnya) =>
      dataSebelumnya.filter((item) => item.id !== id)
    );

    setPesan('Data mahasiswa berhasil dihapus.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerLabel}>
              REACT NATIVE LEARNING
            </Text>
            <Text style={styles.headerTitle}>Array State</Text>
            <Text style={styles.headerSubtitle}>
              Manajemen data mahasiswa menggunakan useState
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Text style={styles.headerEmoji}>👨‍🎓</Text>
          </View>
        </View>

        {/* STATISTIC */}
        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <Text style={{ fontSize: 25 }}>📚</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.statLabel}>TOTAL MAHASISWA</Text>
            <Text style={styles.statNumber}>
              {mahasiswa.length}
            </Text>
            <Text style={styles.statDescription}>
              Data tersimpan dalam array state
            </Text>
          </View>

          <View style={styles.statBadge}>
            <Text style={styles.statBadgeText}>ACTIVE</Text>
          </View>
        </View>

        {/* FORM */}
        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Tambah Mahasiswa</Text>
          <Text style={styles.sectionSubtitle}>
            Masukkan informasi mahasiswa baru.
          </Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Nama Lengkap</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                style={styles.input}
                value={nama}
                onChangeText={setNama}
                placeholder="Masukkan nama mahasiswa"
                placeholderTextColor="#94a3b8"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>NIM</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>🪪</Text>
              <TextInput
                style={styles.input}
                value={nim}
                onChangeText={setNim}
                placeholder="Masukkan NIM"
                placeholderTextColor="#94a3b8"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Program Studi</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>🎓</Text>
              <TextInput
                style={styles.input}
                value={prodi}
                onChangeText={setProdi}
                placeholder="Masukkan program studi"
                placeholderTextColor="#94a3b8"
              />
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              pressed && { opacity: 0.8 },
            ]}
            onPress={tambahMahasiswa}
          >
            <Text style={styles.addButtonText}>
              +  Tambahkan Mahasiswa
            </Text>
          </Pressable>

          {pesan !== '' && (
            <View style={styles.messageBox}>
              <Text style={styles.messageText}>{pesan}</Text>
            </View>
          )}
        </View>

        {/* STUDENT LIST */}
        <View style={styles.listHeading}>
          <View>
            <Text style={styles.sectionTitle}>
              Daftar Mahasiswa
            </Text>
            <Text style={styles.sectionSubtitle}>
              Seluruh data dalam array state.
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>
              {mahasiswa.length} Data
            </Text>
          </View>
        </View>

        {mahasiswa.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📂</Text>
            <Text style={styles.emptyTitle}>
              Belum Ada Data
            </Text>
            <Text style={styles.emptyDescription}>
              Silakan tambahkan mahasiswa melalui form di atas.
            </Text>
          </View>
        ) : (
          mahasiswa.map((item, index) => (
            <View key={item.id} style={styles.studentCard}>
              <View style={styles.studentTop}>
                <View style={styles.studentAvatar}>
                  <Text style={styles.studentAvatarText}>
                    {item.nama.charAt(0).toUpperCase()}
                  </Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.studentNumber}>
                    MAHASISWA #{index + 1}
                  </Text>
                  <Text style={styles.studentName}>
                    {item.nama}
                  </Text>
                </View>

                <Pressable
                  style={({ pressed }) => [
                    styles.deleteButton,
                    pressed && { opacity: 0.6 },
                  ]}
                  onPress={() => hapusMahasiswa(item.id)}
                >
                  <Text style={styles.deleteButtonText}>✕</Text>
                </Pressable>
              </View>

              <View style={styles.studentDivider} />

              <View style={styles.studentInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>NIM</Text>
                  <Text style={styles.infoValue}>{item.nim}</Text>
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Program Studi</Text>
                  <Text style={styles.infoValue}>{item.prodi}</Text>
                </View>
              </View>
            </View>
          ))
        )}

        {/* CONCEPT */}
        <View style={styles.conceptCard}>
          <Text style={styles.conceptTitle}>
            💡 Konsep Array State
          </Text>

          <Text style={styles.conceptDescription}>
            Data mahasiswa disimpan dalam sebuah array. Setiap kali
            pengguna menambahkan atau menghapus data, React akan
            memperbarui state dan menampilkan daftar terbaru.
          </Text>

          <View style={styles.codeBox}>
            <Text style={styles.codeLabel}>TAMBAH DATA</Text>
            <Text style={styles.codeText}>
              {'setMahasiswa((data) => [\n'}
              {'  ...data,\n'}
              {'  dataBaru\n'}
              {']);'}
            </Text>

            <View style={styles.codeDivider} />

            <Text style={styles.codeLabel}>HAPUS DATA</Text>
            <Text style={styles.codeText}>
              {'setMahasiswa((data) =>\n'}
              {'  data.filter((item) => item.id !== id)\n'}
              {');'}
            </Text>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            PRAKTIK PEMROGRAMAN MOBILE • ARRAY STATE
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
    backgroundColor: '#172554',
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLabel: {
    color: '#93c5fd',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 10,
  },
  headerSubtitle: {
    color: '#bfdbfe',
    fontSize: 12,
    marginTop: 6,
  },
  headerIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#1e40af',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerEmoji: {
    fontSize: 28,
  },
  statCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    marginTop: -20,
    borderRadius: 18,
    padding: 19,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    elevation: 3,
  },
  statIcon: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    fontSize: 9,
    color: '#94a3b8',
    fontWeight: '800',
    letterSpacing: 1,
  },
  statNumber: {
    color: '#1e293b',
    fontSize: 27,
    fontWeight: '900',
    marginTop: 2,
  },
  statDescription: {
    fontSize: 10,
    color: '#94a3b8',
    marginTop: 2,
  },
  statBadge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statBadgeText: {
    color: '#15803d',
    fontSize: 9,
    fontWeight: '800',
  },
  sectionHeading: {
    marginHorizontal: 20,
    marginTop: 27,
    marginBottom: 13,
  },
  sectionTitle: {
    color: '#1e293b',
    fontSize: 17,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 5,
  },
  formCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    padding: 20,
    borderRadius: 18,
    elevation: 2,
  },
  inputGroup: {
    marginBottom: 17,
  },
  inputLabel: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 9,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 11,
    paddingHorizontal: 13,
  },
  inputIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 49,
    color: '#1e293b',
    fontSize: 13,
  },
  addButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginTop: 3,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
  },
  messageBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 10,
    padding: 12,
    marginTop: 13,
  },
  messageText: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  listHeading: {
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },
  countText: {
    color: '#1d4ed8',
    fontSize: 11,
    fontWeight: '800',
  },
  studentCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    marginBottom: 12,
    borderRadius: 16,
    padding: 17,
    elevation: 2,
  },
  studentTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  studentAvatar: {
    width: 45,
    height: 45,
    backgroundColor: '#dbeafe',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  studentAvatarText: {
    color: '#2563eb',
    fontSize: 20,
    fontWeight: '900',
  },
  studentNumber: {
    color: '#94a3b8',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  studentName: {
    color: '#1e293b',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 5,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#fee2e2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: '#dc2626',
    fontSize: 14,
    fontWeight: '900',
  },
  studentDivider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 14,
  },
  studentInfo: {
    gap: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  infoLabel: {
    color: '#94a3b8',
    fontSize: 11,
  },
  infoValue: {
    color: '#334155',
    fontSize: 11,
    fontWeight: '700',
    flexShrink: 1,
    textAlign: 'right',
  },
  emptyCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    padding: 30,
    borderRadius: 18,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyTitle: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: '800',
  },
  emptyDescription: {
    color: '#94a3b8',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 19,
  },
  conceptCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    marginTop: 15,
    padding: 19,
    borderRadius: 18,
  },
  conceptTitle: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: '800',
  },
  conceptDescription: {
    color: '#64748b',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 10,
  },
  codeBox: {
    backgroundColor: '#172554',
    borderRadius: 12,
    padding: 15,
    marginTop: 16,
  },
  codeLabel: {
    color: '#93c5fd',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 9,
  },
  codeText: {
    color: '#bfdbfe',
    fontSize: 11,
    lineHeight: 20,
  },
  codeDivider: {
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 15,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  footerText: {
    color: '#94a3b8',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
