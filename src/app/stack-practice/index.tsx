import { useNavigation } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  // Data yang akan dikirim ke DetailScreen
  const mahasiswa = {
    id: 'SI2026001',
    nama: 'Naelul Kirom Indalloh',
    prodi: 'Sistem Informasi',
    semester: '3',
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>STUDENT PROFILE</Text>
        <Text style={styles.headerTitle}>My Personal Profile</Text>
        <Text style={styles.headerSubtitle}>
          Mengenal lebih dekat tentang diri saya.
        </Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>NK</Text>
        </View>

        <Text style={styles.name}>{mahasiswa.nama}</Text>
        <Text style={styles.major}>Mahasiswa {mahasiswa.prodi}</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            Semester {mahasiswa.semester}
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Informasi Singkat</Text>

      <View style={styles.infoCard}>
        <InfoItem label="ID Mahasiswa" value={mahasiswa.id} />
        <InfoItem label="Universitas" value="Universitas Ma'soem" />
        <InfoItem label="Program Studi" value={mahasiswa.prodi} />
        <InfoItem label="Semester" value={mahasiswa.semester} />
        <InfoItem label="Minat Karier" value="Data Analyst" />
      </View>

      <Text style={styles.sectionTitle}>Tentang Saya</Text>

      <View style={styles.aboutCard}>
        <Text style={styles.aboutText}>
          Saya merupakan mahasiswa Sistem Informasi yang tertarik
          pada bidang teknologi, pengolahan data, dan pengembangan
          aplikasi. Saya senang mempelajari hal baru serta
          mengembangkan kemampuan di bidang teknologi informasi.
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() =>
          navigation.navigate('detail', {
            id: mahasiswa.id,
            nama: mahasiswa.nama,
            prodi: mahasiswa.prodi,
            semester: mahasiswa.semester,
          })
        }
      >
        <Text style={styles.buttonText}>
          Lihat Biodata Lengkap →
        </Text>
      </Pressable>

      <Text style={styles.footer}>
        © 2026 My Personal Profile
      </Text>
    </ScrollView>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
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
    padding: 28,
    paddingTop: 45,
    paddingBottom: 65,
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
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 12,
  },
  headerSubtitle: {
    color: '#dbeafe',
    fontSize: 14,
    marginTop: 8,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: -40,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    elevation: 4,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1d4ed8',
  },
  name: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
  },
  major: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 6,
  },
  badge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 14,
  },
  badgeText: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginHorizontal: 20,
    marginTop: 27,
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
  aboutCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 16,
  },
  aboutText: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 23,
    textAlign: 'justify',
  },
  button: {
    backgroundColor: '#2563eb',
    marginHorizontal: 20,
    marginTop: 25,
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  footer: {
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 25,
    marginBottom: 30,
  },
});
