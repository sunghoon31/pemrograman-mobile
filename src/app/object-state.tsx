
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

type DataMahasiswa = {
  nama: string;
  email: string;
  programStudi: string;
};

export default function ObjectState() {
  const [mahasiswa, setMahasiswa] = useState<DataMahasiswa>({
    nama: 'Naelul Kirom Indalloh',
    email: 'naelul@email.com',
    programStudi: 'Sistem Informasi',
  });

  const [form, setForm] = useState<DataMahasiswa>(mahasiswa);
  const [berhasil, setBerhasil] = useState(false);

  // Mengubah satu properti tanpa menghapus properti lainnya
  const ubahData = (field: keyof DataMahasiswa, value: string) => {
    setForm((dataSebelumnya) => ({
      ...dataSebelumnya,
      [field]: value,
    }));
    setBerhasil(false);
  };

  // Menyimpan perubahan form ke object utama
  const simpanData = () => {
    setMahasiswa({ ...form });
    setBerhasil(true);
  };

  // Mengembalikan form ke data yang tersimpan
  const resetForm = () => {
    setForm({ ...mahasiswa });
    setBerhasil(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerLabel}>REACT NATIVE LEARNING</Text>
            <Text style={styles.headerTitle}>Object State</Text>
            <Text style={styles.headerSubtitle}>
              Mengelola data menggunakan useState
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Text style={styles.headerEmoji}>👤</Text>
          </View>
        </View>

        {/* PROFILE PREVIEW */}
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {mahasiswa.nama.charAt(0).toUpperCase() || '?'}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.profileLabel}>PROFIL MAHASISWA</Text>
              <Text style={styles.profileName}>
                {mahasiswa.nama || 'Belum ada nama'}
              </Text>
              <Text style={styles.profileProdi}>
                {mahasiswa.programStudi || 'Belum ada program studi'}
              </Text>
            </View>

            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>✓</Text>
            </View>
          </View>

          <View style={styles.profileDivider} />

          <Text style={styles.emailLabel}>ALAMAT EMAIL</Text>
          <Text style={styles.emailValue}>
            {mahasiswa.email || 'Belum ada email'}
          </Text>
        </View>

        {/* FORM */}
        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Edit Data Mahasiswa</Text>
          <Text style={styles.sectionSubtitle}>
            Ubah informasi melalui form berikut.
          </Text>
        </View>

        <View style={styles.formCard}>

          {/* NAMA */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Nama Lengkap</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                style={styles.input}
                value={form.nama}
                onChangeText={(text) => ubahData('nama', text)}
                placeholder="Masukkan nama lengkap"
                placeholderTextColor="#94a3b8"
              />
            </View>
          </View>

          {/* EMAIL */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>✉️</Text>
              <TextInput
                style={styles.input}
                value={form.email}
                onChangeText={(text) => ubahData('email', text)}
                placeholder="Masukkan alamat email"
                placeholderTextColor="#94a3b8"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* PROGRAM STUDI */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Program Studi</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>🎓</Text>
              <TextInput
                style={styles.input}
                value={form.programStudi}
                onChangeText={(text) =>
                  ubahData('programStudi', text)
                }
                placeholder="Masukkan program studi"
                placeholderTextColor="#94a3b8"
              />
            </View>
          </View>

          {/* BUTTON */}
          <Pressable
            style={({ pressed }) => [
              styles.saveButton,
              pressed && { opacity: 0.8 },
            ]}
            onPress={simpanData}
          >
            <Text style={styles.saveButtonText}>
              ✓  Simpan Perubahan
            </Text>
          </Pressable>

          <Pressable
            style={styles.resetButton}
            onPress={resetForm}
          >
            <Text style={styles.resetButtonText}>
              ↺  Batalkan Perubahan
            </Text>
          </Pressable>

          {berhasil && (
            <View style={styles.successBox}>
              <Text style={styles.successText}>
                ✓ Data mahasiswa berhasil diperbarui!
              </Text>
            </View>
          )}
        </View>

        {/* OBJECT DATA */}
        <Text style={styles.sectionTitleStandalone}>
          Struktur Object State
        </Text>

        <View style={styles.codeCard}>
          <Text style={styles.codeLabel}>DATA MAHASISWA</Text>

          <Text style={styles.codeText}>
            {'{\n'}
            {'  '}nama: "{mahasiswa.nama}",{' \n'}
            {'  '}email: "{mahasiswa.email}",{' \n'}
            {'  '}programStudi: "{mahasiswa.programStudi}"{' \n'}
            {'}'}
          </Text>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            PRAKTIK PEMROGRAMAN MOBILE • OBJECT STATE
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
    fontSize: 13,
    marginTop: 6,
  },
  headerIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#1e40af',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerEmoji: {
    fontSize: 29,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    marginTop: -20,
    borderRadius: 18,
    padding: 20,
    elevation: 3,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 25,
    fontWeight: '800',
    color: '#2563eb',
  },
  profileLabel: {
    color: '#94a3b8',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  profileName: {
    color: '#1e293b',
    fontSize: 15,
    fontWeight: '800',
    marginTop: 5,
  },
  profileProdi: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 4,
  },
  verifiedBadge: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: '#dcfce7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedText: {
    color: '#16a34a',
    fontWeight: '900',
  },
  profileDivider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 17,
  },
  emailLabel: {
    color: '#94a3b8',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  emailValue: {
    color: '#334155',
    fontSize: 13,
    marginTop: 6,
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
    marginBottom: 19,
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
  saveButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginTop: 3,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
  },
  resetButton: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  resetButtonText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '700',
  },
  successBox: {
    backgroundColor: '#dcfce7',
    borderRadius: 10,
    padding: 12,
    marginTop: 14,
  },
  successText: {
    color: '#15803d',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  sectionTitleStandalone: {
    color: '#1e293b',
    fontSize: 17,
    fontWeight: '800',
    marginHorizontal: 20,
    marginTop: 27,
    marginBottom: 13,
  },
  codeCard: {
    backgroundColor: '#172554',
    marginHorizontal: 18,
    borderRadius: 16,
    padding: 19,
  },
  codeLabel: {
    color: '#93c5fd',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 13,
  },
  codeText: {
    color: '#bfdbfe',
    fontSize: 12,
    lineHeight: 23,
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
