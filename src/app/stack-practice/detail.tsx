
import { useLocalSearchParams } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function DetailScreen() {
  // Mengambil parameter dari HomeScreen
  const { id, nama, prodi, semester } = useLocalSearchParams<{
    id: string;
    nama: string;
    prodi: string;
    semester: string;
  }>();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>STUDENT INFORMATION</Text>
        <Text style={styles.headerTitle}>Detail Mahasiswa</Text>
        <Text style={styles.headerSubtitle}>
          Informasi mahasiswa yang diterima dari HomeScreen.
        </Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {nama ? nama.substring(0, 2).toUpperCase() : 'NK'}
          </Text>
        </View>

        <Text style={styles.name}>{nama || 'Nama tidak tersedia'}</Text>
        <Text style={styles.major}>
          {prodi || 'Program studi tidak tersedia'}
        </Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>Mahasiswa Aktif</Text>
        </View>
      </View>

      <View style={styles.statusCard}>
        <Text style={styles.statusLabel}>DATA BERHASIL DITERIMA</Text>
        <Text style={styles.statusText}>
          Parameter dari HomeScreen berhasil diterima di DetailScreen.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Identitas Mahasiswa</Text>

      <View style={styles.infoCard}>
        <InfoItem label="ID Mahasiswa" value={id} />
        <InfoItem label="Nama Lengkap" value={nama} />
        <InfoItem label="Program Studi" value={prodi} />
        <InfoItem label="Semester" value={semester} />
        <InfoItem label="Perguruan Tinggi" value="Universitas Ma'soem" />
      </View>

      <Text style={styles.sectionTitle}>Informasi Tambahan</Text>

      <View style={styles.infoCard}>
        <InfoItem label="Bidang Minat" value="Data Analyst" />
        <InfoItem label="Kemampuan" value="Adaptasi dan Memasak" />
        <InfoItem label="Bahasa" value="Indonesia, Sunda, Inggris" />
        <InfoItem label="Tujuan Karier" value="Data Analyst" />
      </View>

      <View style={styles.footerCard}>
        <Text style={styles.footerTitle}>Data Navigation Berhasil!</Text>
        <Text style={styles.footerText}>
          Halaman ini menampilkan data yang dikirimkan melalui
          parameter navigasi dari HomeScreen.
        </Text>
      </View>

      <Text style={styles.footer}>
        © 2026 My Personal Profile
      </Text>
    </ScrollView>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value?: string | string[];
}) {
  const displayValue = Array.isArray(value) ? value[0] : value;

  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>
        {displayValue || '-'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    backgroundColor: '#1e3a8a',
    padding: 25,
    paddingTop: 35,
    paddingBottom: 70,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerLabel: {
    color: '#bfdbfe',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 12,
  },
  headerSubtitle: {
    color: '#dbeafe',
    fontSize: 13,
    marginTop: 8,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: -42,
    padding: 22,
    borderRadius: 18,
    alignItems: 'center',
    elevation: 3,
  },
  avatar: {
    backgroundColor: '#dbeafe',
    width: 75,
    height: 75,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#1d4ed8',
  },
  name: {
    color: '#1e293b',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  major: {
    color: '#64748b',
    fontSize: 13,
    marginTop: 6,
  },
  badge: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 12,
  },
  badgeText: {
    color: '#15803d',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusCard: {
    backgroundColor: '#dcfce7',
    marginHorizontal: 20,
    marginTop: 22,
    padding: 17,
    borderRadius: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#16a34a',
  },
  statusLabel: {
    color: '#15803d',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  statusText: {
    color: '#166534',
    fontSize: 13,
    marginTop: 7,
    lineHeight: 20,
  },
  sectionTitle: {
    color: '#1e293b',
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 16,
  },
  infoItem: {
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  infoLabel: {
    color: '#94a3b8',
    fontSize: 12,
  },
  infoValue: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 5,
  },
  footerCard: {
    backgroundColor: '#dbeafe',
    marginHorizontal: 20,
    marginTop: 25,
    padding: 20,
    borderRadius: 16,
  },
  footerTitle: {
    color: '#1e40af',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerText: {
    color: '#334155',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  footer: {
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 25,
    marginBottom: 35,
  },
});
