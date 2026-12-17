import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function FetchLoadingError() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://jsonplaceholde.typicode.com/users'
      );

      if (!response.ok) {
        throw new Error('Gagal mengambil data dari server.');
      }

      const data: User[] = await response.json();
      setUsers(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Terjadi kesalahan.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Fetch Loading & Error</Text>
        <Text style={styles.headerSubtitle}>
          Mengelola status ketika mengambil data API
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Status Fetching</Text>

          {loading ? (
            <View style={styles.statusBox}>
              <ActivityIndicator size="large" color="#2563eb" />
              <Text style={styles.loadingText}>
                Sedang mengambil data...
              </Text>
            </View>
          ) : error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorTitle}>Gagal Mengambil Data</Text>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : (
            <Text style={styles.successText}>
              Data berhasil dimuat!
            </Text>
          )}

          <Pressable
            style={styles.button}
            onPress={fetchUsers}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Memuat...' : 'Muat Ulang Data'}
            </Text>
          </Pressable>
        </View>

        {!loading && !error && (
          <>
            <Text style={styles.listTitle}>
              Daftar Pengguna ({users.length})
            </Text>

            {users.map((user) => (
              <View key={user.id} style={styles.userCard}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
              </View>
            ))}
          </>
        )}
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
    backgroundColor: '#0f172a',
    padding: 25,
    paddingTop: 45,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#cbd5e1',
    marginTop: 8,
    fontSize: 13,
  },
  content: {
    padding: 18,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 18,
  },
  statusBox: {
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    color: '#64748b',
    marginTop: 12,
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    padding: 15,
    borderRadius: 10,
  },
  errorTitle: {
    color: '#b91c1c',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  errorText: {
    color: '#991b1b',
  },
  successText: {
    color: '#15803d',
    fontWeight: '600',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 12,
  },
  userCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  userName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  userEmail: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 5,
  },
});