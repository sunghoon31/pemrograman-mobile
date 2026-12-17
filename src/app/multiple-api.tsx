import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

interface ApiOption {
  id: string;
  name: string;
  description: string;
  url: string;
}

const API_OPTIONS: ApiOption[] = [
  {
    id: 'jsonplaceholder',
    name: 'JSONPlaceholder',
    description: 'Data postingan pengguna',
    url: 'https://api.jsonplaceholder.dev/posts?userId=1',
  },
  {
    id: 'dummyjson',
    name: 'DummyJSON',
    description: 'Data produk',
    url: 'https://dummyjson.com/products?limit=5',
  },
  {
    id: 'pokeapi',
    name: 'PokéAPI',
    description: 'Data Pokémon Pikachu',
    url: 'https://pokeapi.co/api/v2/pokemon/pikachu',
  },
];

export default function MultipleAPI() {
  const [selectedApi, setSelectedApi] = useState<ApiOption>(
    API_OPTIONS[0]
  );
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = async (api: ApiOption) => {
    try {
      setLoading(true);
      setError('');
      setData(null);

      const response = await fetch(api.url);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const result = await response.json();

      setData(result);
      console.log('Data API:', result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Terjadi kesalahan.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(API_OPTIONS[0]);
  }, []);

  const handleSelectApi = (api: ApiOption) => {
    setSelectedApi(api);
    fetchData(api);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Multiple REST API</Text>
        <Text style={styles.headerSubtitle}>
          Belajar mengambil data dari berbagai sumber API publik
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Pilih REST API</Text>

        {API_OPTIONS.map((api) => (
          <Pressable
            key={api.id}
            onPress={() => handleSelectApi(api)}
            style={[
              styles.apiCard,
              selectedApi.id === api.id && styles.apiSelected,
            ]}
          >
            <View style={styles.apiInfo}>
              <Text style={styles.apiName}>{api.name}</Text>
              <Text style={styles.apiDescription}>
                {api.description}
              </Text>
            </View>

            <Text style={styles.apiArrow}>
              {selectedApi.id === api.id ? '✓' : '→'}
            </Text>
          </Pressable>
        ))}

        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Informasi Request</Text>

          <Text style={styles.label}>API Terpilih</Text>
          <Text style={styles.value}>{selectedApi.name}</Text>

          <Text style={styles.label}>Endpoint</Text>
          <Text style={styles.url}>{selectedApi.url}</Text>
        </View>

        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Hasil Response JSON</Text>

          {loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="large" color="#2563eb" />
              <Text style={styles.loadingText}>
                Sedang mengambil data...
              </Text>
            </View>
          ) : error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorTitle}>Request Gagal</Text>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : data !== null ? (
            <ScrollView horizontal>
              <Text selectable style={styles.jsonText}>
                {JSON.stringify(data, null, 2)}
              </Text>
            </ScrollView>
          ) : (
            <Text style={styles.emptyText}>
              Belum ada data yang ditampilkan.
            </Text>
          )}

          <Pressable
            style={styles.refreshButton}
            onPress={() => fetchData(selectedApi)}
            disabled={loading}
          >
            <Text style={styles.refreshText}>
              {loading ? 'Memuat...' : 'Ambil Ulang Data'}
            </Text>
          </Pressable>
        </View>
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    color: '#cbd5e1',
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
  },
  content: {
    padding: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 12,
  },
  apiCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 13,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  apiSelected: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  apiInfo: {
    flex: 1,
  },
  apiName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  apiDescription: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 5,
  },
  apiArrow: {
    color: '#2563eb',
    fontSize: 20,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#ffffff',
    padding: 17,
    borderRadius: 15,
    marginTop: 15,
    elevation: 2,
  },
  resultTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#64748b',
    marginTop: 8,
  },
  value: {
    color: '#2563eb',
    fontWeight: 'bold',
    marginTop: 4,
  },
  url: {
    fontSize: 11,
    color: '#475569',
    marginTop: 5,
    lineHeight: 18,
  },
  loadingBox: {
    alignItems: 'center',
    padding: 25,
  },
  loadingText: {
    color: '#64748b',
    marginTop: 10,
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    padding: 15,
    borderRadius: 10,
  },
  errorTitle: {
    color: '#b91c1c',
    fontWeight: 'bold',
  },
  errorText: {
    color: '#991b1b',
    marginTop: 5,
  },
  jsonText: {
    color: '#334155',
    fontSize: 11,
    lineHeight: 18,
    fontFamily: 'monospace',
  },
  emptyText: {
    color: '#64748b',
  },
  refreshButton: {
    backgroundColor: '#2563eb',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  refreshText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});