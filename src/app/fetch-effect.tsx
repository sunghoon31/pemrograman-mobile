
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
  company: {
    name: string;
  };
};

export default function FetchEffect() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );

      if (!response.ok) {
        throw new Error('Gagal mengambil data dari API');
      }

      const data: User[] = await response.json();

      // Simpan hasil response ke state
      setUsers(data);

      console.log('Data berhasil diterima:', data);
    } catch (err) {
      console.error('Fetch Error:', err);

      setError(
        err instanceof Error ? err.message : 'Terjadi kesalahan'
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch dijalankan ketika component pertama kali ditampilkan
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>REACT HOOKS</Text>
        <Text style={styles.title}>Fetch with useEffect</Text>
        <Text style={styles.subtitle}>
          Mengambil data API secara otomatis dan menyimpannya
          menggunakan useState.
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>API Connection</Text>

        <View style={styles.statusRow}>
          <View
            style={[
              styles.dot,
              {
                backgroundColor: loading
                  ? '#f59e0b'
                  : error
                  ? '#ef4444'
                  : '#16a34a',
              },
            ]}
          />
          <Text style={styles.statusText}>
            {loading
              ? 'Mengambil data...'
              : error
              ? 'Koneksi gagal'
              : 'Berhasil terhubung'}
          </Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {loading ? '-' : users.length}
          </Text>
          <Text style={styles.statLabel}>Total Data Pengguna</Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={fetchUsers}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Memuat...' : 'Refresh Data'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Daftar Pengguna</Text>
        <Text style={styles.count}>{users.length} Users</Text>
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
                  {user.name.charAt(0)}
                </Text>
              </View>

              <View style={styles.userInfo}>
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
            <Text style={styles.detail}>
              🏢 {user.company.name}
            </Text>
          </View>
        ))
      )}

      <Text style={styles.footer}>
        Data dikelola dengan useEffect dan useState
      </Text>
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
  label: {
    color: '#bfdbfe',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 12,
  },
  subtitle: {
    color: '#dbeafe',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginTop: -38,
    padding: 20,
    borderRadius: 18,
    elevation: 3,
  },
  summaryTitle: {
    color: '#1e293b',
    fontSize: 17,
    fontWeight: 'bold',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
    marginRight: 9,
  },
  statusText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
  },
  statBox: {
    backgroundColor: '#eff6ff',
    padding: 15,
    borderRadius: 12,
    marginTop: 18,
  },
  statNumber: {
    color: '#2563eb',
    fontSize: 26,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 4,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  sectionHeader: {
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
  count: {
    color: '#2563eb',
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
  userInfo: {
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
  },
  errorText: {
    color: '#991b1b',
    fontSize: 13,
    marginTop: 6,
  },
  footer: {
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 12,
    padding: 25,
  },
});
