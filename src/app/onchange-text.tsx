import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function OnChangeText() {
  const [teks, setTeks] = useState('');

  // Function untuk membaca perubahan teks
  const handleChangeText = (nilai: string) => {
    setTeks(nilai);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Latihan onChangeText</Text>
      <Text style={styles.subtitle}>
        Ketik sesuatu dan lihat perubahan state secara langsung.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Masukkan Teks</Text>

        <TextInput
          style={styles.input}
          placeholder="Ketik nama atau kalimat..."
          value={teks}
          onChangeText={handleChangeText}
        />

        <Text style={styles.counter}>
          Jumlah karakter: {teks.length}
        </Text>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Hasil State</Text>

        <Text style={styles.resultText}>
          {teks.length > 0 ? teks : 'Belum ada teks yang dimasukkan.'}
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Informasi</Text>
        <Text style={styles.infoText}>
          Nilai state akan berubah secara otomatis setiap kali
          teks pada TextInput mengalami perubahan.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f1f5f9',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 6,
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
  },
  counter: {
    color: '#64748b',
    fontSize: 13,
    marginTop: 12,
    textAlign: 'right',
  },
  resultCard: {
    backgroundColor: '#dbeafe',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  resultText: {
    fontSize: 16,
    color: '#1d4ed8',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 21,
  },
});