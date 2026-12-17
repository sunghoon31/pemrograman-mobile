
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
};

export default function FetchAPI() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const ambilData = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );

      if (!response.ok) {
        throw new Error('Gagal mengambil data dari server');
      }

      const data: User[] = await response.json();

      // Menampilkan response pada console
      console.log('Response API:', response);
      console.log('Data JSON:', data);

      setUsers(data);
    } catch (err) {
      console.error('Terjadi kesalahan:', err);
      setError(
        err instanceof Error ? err.message : 'Terjadi kesalahan'
      );
    } finally {
      setLoading(false);
    }
  };

  // Mengambil data otomatis ketika halaman dibuka
  useEffect(() => {
    ambilData();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>API INTEGRATION</Text>
        <Text style={styles.headerTitle}>Fetch REST API</Text>
        <Text style={styles.headerSubtitle}>
          Belajar mengambil data dari server menggunakan fetch().
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Koneksi API</Text>
        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusDot,
              {
                backgroundColor: error
                  ? '#ef4444'
                  : loading
                  ? '#f59e0b'
                  : '#16a34a',
              },
            ]}
          />
          <Text style={styles.statusText}>
            {error
              ? 'Terjadi Kesalahan'
              : loading
              ? 'Mengambil Data...'
              : 'Data Berhasil Diterima'}
          </Text>
        </View>

        <Text style={styles.apiUrl}>
          jsonplaceholder.typicode.com/users
        </Text>

        <Pressable
          style={styles.button}
          onPress={ambilData}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Memuat Data...' : 'Ambil Data Ulang'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.resultHeader}>
        <Text style={styles.sectionTitle}>Data Pengguna</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{users.length} Users</Text>
        </View>
      </View>

      {loading && users.length === 0 ? (
        <ActivityIndicator
          size="large"
          color="#2563eb"
          style={{ marginTop: 30 }}
        />
      ) : error ? (
        <View style={styles.errorCard}>
          <Text style={styles.errorTitle}>Gagal Memuat Data</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        users.map((user) => (
          <View key={user.id} style={styles.userCard}>
            <View style={styles.userHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user.name.substring(0, 1)}
                </Text>
              </View>

              <View style={styles.userIdentity}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.username}>
                  @{user.username}
                </Text>
              </View>

              <Text style={styles.userId}>#{user.id}</Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.detail}>✉ {user.email}</Text>
            <Text style={styles.detail}>☎ {user.phone}</Text>
            <Text style={styles.detail}>🌐 {user.website}</Text>
          </View>
        ))
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Data bersumber dari JSONPlaceholder REST API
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
    paddingTop: 40,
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
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 12,
  },
  headerSubtitle: {
    color: '#dbeafe',
    fontSize: 14,
    marginTop: 8,
    lineHeight: 21,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: -38,
    padding: 20,
    borderRadius: 18,
    elevation: 3,
  },
  infoTitle: {
    color: '#1e293b',
    fontSize: 17,
    fontWeight: 'bold',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 10,
    marginRight: 9,
  },
  statusText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
  },
  apiUrl: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 12,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  resultHeader: {
    marginHorizontal: 20,
    marginTop: 27,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#1e293b',
    fontSize: 19,
    fontWeight: 'bold',
  },
  countBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  countText: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  userCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 13,
    padding: 17,
    borderRadius: 16,
    elevation: 2,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 43,
    height: 43,
    backgroundColor: '#dbeafe',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#1d4ed8',
    fontSize: 19,
    fontWeight: 'bold',
  },
  userIdentity: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    color: '#1e293b',
    fontSize: 14,
    fontWeight: 'bold',
  },
  username: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 4,
  },
  userId: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 13,
  },
  detail: {
    color: '#64748b',
    fontSize: 12,
    marginBottom: 8,
  },
  errorCard: {
    backgroundColor: '#fee2e2',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 14,
  },
  errorTitle: {
    color: '#b91c1c',
    fontWeight: 'bold',
    fontSize: 15,
  },
  errorText: {
    color: '#991b1b',
    marginTop: 6,
    fontSize: 13,
  },
  footer: {
    alignItems: 'center',
    padding: 25,
  },
  footerText: {
    color: '#94a3b8',
    fontSize: 11,
  },
});
