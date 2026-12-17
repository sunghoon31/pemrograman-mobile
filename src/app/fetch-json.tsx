import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function FetchJSON() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts?_limit=10'
      );

      const data: Post[] = await response.json();

      setPosts(data);
    } catch (error) {
      console.log('Gagal mengambil data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Fetch JSON API</Text>
        <Text style={styles.headerSubtitle}>
          Menampilkan data JSON dari REST API
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Hasil Pengambilan Data</Text>
          <Text style={styles.infoText}>
            Data diambil dari JSONPlaceholder REST API.
          </Text>
          <Text style={styles.totalText}>
            Total Data: {posts.length} Post
          </Text>
        </View>

        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={styles.loadingText}>Mengambil data...</Text>
          </View>
        ) : (
          posts.map((post) => (
            <View key={post.id} style={styles.postCard}>
              <View style={styles.postHeader}>
                <Text style={styles.postNumber}>
                  POST #{post.id}
                </Text>
              </View>

              <Text style={styles.postTitle}>{post.title}</Text>
              <Text style={styles.postBody}>{post.body}</Text>
            </View>
          ))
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    color: '#cbd5e1',
    fontSize: 13,
    marginTop: 8,
  },
  content: {
    padding: 18,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  infoText: {
    color: '#64748b',
    marginTop: 8,
    fontSize: 13,
  },
  totalText: {
    color: '#2563eb',
    fontWeight: 'bold',
    marginTop: 12,
  },
  loadingBox: {
    alignItems: 'center',
    padding: 30,
  },
  loadingText: {
    color: '#64748b',
    marginTop: 10,
  },
  postCard: {
    backgroundColor: '#ffffff',
    padding: 17,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
  },
  postHeader: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 7,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  postNumber: {
    color: '#1d4ed8',
    fontSize: 11,
    fontWeight: 'bold',
  },
  postTitle: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  postBody: {
    color: '#64748b',
    fontSize: 13,
    lineHeight: 21,
  },
});