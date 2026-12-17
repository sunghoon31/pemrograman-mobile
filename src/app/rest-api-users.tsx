
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  company: {
    name: string;
  };
};

export default function RestApiUsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Mengambil data pengguna dari REST API
  useEffect(() => {
    let isMounted = true;

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );

        if (!response.ok) {
          throw new Error('Gagal mengambil data dari server.');
        }

        const data: User[] = await response.json();

        if (isMounted) {
          setUsers(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Terjadi kesalahan saat mengambil data.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  // Proses pencarian berdasarkan nama pengguna
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(keyword.trim().toLowerCase())
  );

  // Tampilan setiap pengguna
  const renderUser = ({ item, index }: { item: User; index: number }) => (
    <View style={styles.userCard}>
      <View style={styles.cardHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.name.substring(0, 1).toUpperCase()}
          </Text>
        </View>

        <View style={styles.userHeading}>
          <Text style={styles.userName}>{item.name}</Text>
          <Text style={styles.username}>@{item.username}</Text>
        </View>

        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>#{item.id}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>EMAIL</Text>
        <Text style={styles.detailValue}>{item.email}</Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>PERUSAHAAN</Text>
        <Text style={styles.companyName}>{item.company.name}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#172554" />

      <View style={styles.header}>
        <Text style={styles.headerLabel}>API INTEGRATION</Text>
        <Text style={styles.headerTitle}>Users Directory</Text>
        <Text style={styles.headerSubtitle}>
          Pencarian data pengguna dari REST API
        </Text>

        <View style={styles.apiBadge}>
          <View style={styles.onlineDot} />
          <Text style={styles.apiBadgeText}>REST API Connection</Text>
        </View>
      </View>

      <View style={styles.content}>
        {/* Ringkasan data */}
        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryLabel}>TOTAL PENGGUNA</Text>
            <Text style={styles.summaryNumber}>
              {loading ? '...' : users.length}
            </Text>
            <Text style={styles.summaryCaption}>
              Data dari JSONPlaceholder API
            </Text>
          </View>

          <View style={styles.summaryIcon}>
            <Text style={styles.summaryIconText}>👥</Text>
          </View>
        </View>

        {/* Kolom pencarian */}
        <Text style={styles.searchTitle}>Cari Pengguna</Text>

        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Masukkan nama pengguna..."
            placeholderTextColor="#94a3b8"
            value={keyword}
            onChangeText={setKeyword}
            autoCapitalize="none"
            autoCorrect={false}
          />

          {keyword.length > 0 && (
            <Pressable
              onPress={() => setKeyword('')}
              style={styles.clearButton}
            >
              <Text style={styles.clearText}>×</Text>
            </Pressable>
          )}
        </View>

        {/* Informasi hasil pencarian */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              {keyword.trim() ? 'Hasil Pencarian' : 'Daftar Pengguna'}
            </Text>
            <Text style={styles.sectionSubtitle}>
              {loading
                ? 'Sedang memuat data...'
                : `${filteredUsers.length} dari ${users.length} pengguna ditemukan`}
            </Text>
          </View>

          {!loading && !error && (
            <View style={styles.countBadge}>
              <Text style={styles.countText}>
                {filteredUsers.length} Users
              </Text>
            </View>
          )}
        </View>

        {/* Loading */}
        {loading ? (
          <View style={styles.centerState}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={styles.stateTitle}>Mengambil Data...</Text>
            <Text style={styles.stateDescription}>
              Menghubungkan aplikasi ke JSONPlaceholder API.
            </Text>
          </View>
        ) : error ? (
          /* Error */
          <View style={styles.centerState}>
            <Text style={styles.errorIcon}>!</Text>
            <Text style={styles.stateTitle}>Gagal Memuat Data</Text>
            <Text style={styles.stateDescription}>{error}</Text>
          </View>
        ) : (
          /* Daftar hasil pencarian */
          <FlatList
            data={filteredUsers}
            renderItem={renderUser}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>🔍</Text>
                <Text style={styles.emptyTitle}>
                  Data Tidak Ditemukan
                </Text>
                <Text style={styles.emptyDescription}>
                  Tidak ada pengguna dengan nama "{keyword}".
                  {'\n'}Coba gunakan kata kunci lainnya.
                </Text>

                <Pressable
                  style={styles.resetButton}
                  onPress={() => setKeyword('')}
                >
                  <Text style={styles.resetButtonText}>
                    Tampilkan Semua Pengguna
                  </Text>
                </Pressable>
              </View>
            }
            ListFooterComponent={
              filteredUsers.length > 0 ? (
                <Text style={styles.footer}>
                  Menampilkan {filteredUsers.length} data pengguna.
                </Text>
              ) : null
            }
          />
        )}
      </View>
    </View>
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
    paddingTop: 35,
    paddingBottom: 65,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerLabel: {
    color: '#93c5fd',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 10,
  },
  headerSubtitle: {
    color: '#cbd5e1',
    fontSize: 13,
    marginTop: 7,
  },
  apiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#1e3a8a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 18,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#4ade80',
    marginRight: 8,
  },
  apiBadgeText: {
    color: '#dbeafe',
    fontSize: 11,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    marginTop: -38,
    paddingHorizontal: 18,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 19,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
  },
  summaryLabel: {
    color: '#64748b',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  summaryNumber: {
    color: '#1e3a8a',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 5,
  },
  summaryCaption: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 3,
  },
  summaryIcon: {
    backgroundColor: '#dbeafe',
    width: 55,
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryIconText: {
    fontSize: 25,
  },
  searchTitle: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 22,
    marginBottom: 10,
  },
  searchContainer: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 13,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  searchIcon: {
    color: '#64748b',
    fontSize: 25,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#1e293b',
    fontSize: 13,
    height: '100%',
  },
  clearButton: {
    width: 28,
    height: 28,
    backgroundColor: '#e2e8f0',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearText: {
    color: '#475569',
    fontSize: 22,
    lineHeight: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 13,
  },
  sectionTitle: {
    color: '#1e293b',
    fontSize: 18,
    fontWeight: 'bold',
  },
  sectionSubtitle: {
    color: '#64748b',
    fontSize: 11,
    marginTop: 4,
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
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 25,
    flexGrow: 1,
  },
  userCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 17,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#1d4ed8',
    fontSize: 21,
    fontWeight: 'bold',
  },
  userHeading: {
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
    fontSize: 11,
    marginTop: 4,
  },
  numberBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
  },
  numberText: {
    color: '#64748b',
    fontSize: 11,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 14,
  },
  detailRow: {
    marginBottom: 10,
  },
  detailLabel: {
    color: '#94a3b8',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 4,
  },
  detailValue: {
    color: '#334155',
    fontSize: 12,
  },
  companyName: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: '600',
  },
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  stateTitle: {
    color: '#1e293b',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 14,
  },
  stateDescription: {
    color: '#64748b',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 7,
  },
  errorIcon: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
    width: 45,
    height: 45,
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 25,
    fontSize: 25,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
    paddingVertical: 40,
    backgroundColor: '#ffffff',
    borderRadius: 16,
  },
  emptyIcon: {
    fontSize: 35,
  },
  emptyTitle: {
    color: '#1e293b',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 12,
  },
  emptyDescription: {
    color: '#64748b',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 7,
  },
  resetButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 18,
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  footer: {
    color: '#94a3b8',
    textAlign: 'center',
    fontSize: 11,
    marginTop: 8,
    marginBottom: 12,
  },
});
