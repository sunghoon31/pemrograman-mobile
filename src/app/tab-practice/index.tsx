import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>WELCOME BACK 👋</Text>
        <Text style={styles.title}>My Application</Text>
        <Text style={styles.subtitle}>
          Selamat datang di halaman utama aplikasi.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Halo, Naelul!</Text>
        <Text style={styles.cardDescription}>
          Ini adalah halaman Home. Gunakan menu navigasi
          di bagian bawah untuk membuka halaman lainnya.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Menu Navigasi</Text>

      <View style={styles.menuCard}>
        <Text style={styles.menuEmoji}>👤</Text>
        <View style={styles.menuContent}>
          <Text style={styles.menuTitle}>Profile</Text>
          <Text style={styles.menuDescription}>
            Lihat informasi profil mahasiswa.
          </Text>
        </View>
      </View>

      <View style={styles.menuCard}>
        <Text style={styles.menuEmoji}>⚙️</Text>
        <View style={styles.menuContent}>
          <Text style={styles.menuTitle}>Settings</Text>
          <Text style={styles.menuDescription}>
            Lihat pengaturan aplikasi.
          </Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Bottom Tab Navigation</Text>
        <Text style={styles.infoText}>
          Navigasi tab memungkinkan pengguna berpindah
          antarhalaman dengan mudah melalui menu di bagian bawah.
        </Text>
      </View>
    </ScrollView>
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
    paddingBottom: 45,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  greeting: {
    color: '#bfdbfe',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 12,
  },
  subtitle: {
    color: '#dbeafe',
    fontSize: 14,
    marginTop: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    margin: 20,
    marginTop: -20,
    padding: 22,
    borderRadius: 17,
    elevation: 3,
  },
  cardTitle: {
    color: '#1e293b',
    fontSize: 20,
    fontWeight: 'bold',
  },
  cardDescription: {
    color: '#64748b',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 9,
  },
  sectionTitle: {
    color: '#1e293b',
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginBottom: 12,
  },
  menuCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 17,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuEmoji: {
    fontSize: 28,
    marginRight: 15,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    color: '#1e293b',
    fontWeight: 'bold',
    fontSize: 15,
  },
  menuDescription: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 5,
  },
  infoBox: {
    backgroundColor: '#dbeafe',
    margin: 20,
    padding: 18,
    borderRadius: 15,
  },
  infoTitle: {
    color: '#1e40af',
    fontWeight: 'bold',
    fontSize: 15,
  },
  infoText: {
    color: '#334155',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 7,
  },
});