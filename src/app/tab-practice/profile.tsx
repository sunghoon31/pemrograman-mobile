import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>MY ACCOUNT</Text>
        <Text style={styles.headerTitle}>My Profile</Text>
        <Text style={styles.headerSubtitle}>
          Informasi pribadi pengguna aplikasi.
        </Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>NK</Text>
        </View>

        <Text style={styles.name}>Naelul Kirom Indalloh</Text>
        <Text style={styles.role}>Mahasiswa Sistem Informasi</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>Semester 3</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Informasi Pengguna</Text>

      <View style={styles.infoCard}>
        <InfoItem label="Nama" value="Naelul Kirom Indalloh" />
        <InfoItem label="Universitas" value="Universitas Ma'soem" />
        <InfoItem label="Program Studi" value="Sistem Informasi" />
        <InfoItem label="Semester" value="3 (Tiga)" />
        <InfoItem label="Minat Karier" value="Data Analyst" />
      </View>

      <View style={styles.aboutCard}>
        <Text style={styles.aboutTitle}>Tentang Saya</Text>
        <Text style={styles.aboutText}>
          Saya merupakan mahasiswa Sistem Informasi yang tertarik
          pada teknologi, pengolahan data, dan pengembangan aplikasi.
        </Text>
      </View>
    </ScrollView>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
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
    paddingBottom: 55,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerLabel: {
    color: '#bfdbfe',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 27,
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
    marginTop: -30,
    padding: 23,
    borderRadius: 18,
    alignItems: 'center',
    elevation: 3,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },
  avatarText: {
    color: '#1d4ed8',
    fontSize: 29,
    fontWeight: 'bold',
  },
  name: {
    color: '#1e293b',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  role: {
    color: '#64748b',
    fontSize: 13,
    marginTop: 6,
  },
  badge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 12,
  },
  badgeText: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: 'bold',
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
  label: {
    color: '#94a3b8',
    fontSize: 12,
  },
  value: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 5,
  },
  aboutCard: {
    backgroundColor: '#ffffff',
    margin: 20,
    padding: 18,
    borderRadius: 16,
  },
  aboutTitle: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: 'bold',
  },
  aboutText: {
    color: '#64748b',
    fontSize: 13,
    lineHeight: 22,
    marginTop: 8,
  },
});