import { useState } from 'react';
import {
    Button,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function ButtonPressable() {
  const [input, setInput] = useState('');
  const [pesan, setPesan] = useState('');
  const [jumlah, setJumlah] = useState(0);

  // Function Button
  const handleButton = () => {
    if (input.trim() === '') {
      setPesan('Silakan isi input terlebih dahulu!');
      return;
    }

    setPesan(`Button ditekan! Input kamu: ${input}`);
  };

  // Function Pressable
  const handlePressable = () => {
    if (input.trim() === '') {
      setPesan('Silakan isi input terlebih dahulu!');
      return;
    }

    setJumlah((prev) => prev + 1);
    setPesan(`Pressable berhasil! Halo, ${input}!`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Event Button & Pressable</Text>
      <Text style={styles.subtitle}>
        Masukkan nama, lalu tekan salah satu tombol.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Masukkan Nama</Text>

        <TextInput
          style={styles.input}
          placeholder="Ketik nama kamu..."
          value={input}
          onChangeText={setInput}
        />

        <View style={styles.buttonContainer}>
          <Button
            title="Submit Button"
            onPress={handleButton}
          />
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.pressable,
            pressed && styles.pressed,
          ]}
          onPress={handlePressable}
        >
          <Text style={styles.pressableText}>
            Submit Pressable
          </Text>
        </Pressable>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Hasil Interaksi</Text>

        <Text style={styles.message}>
          {pesan || 'Belum ada tombol yang ditekan.'}
        </Text>

        <Text style={styles.counter}>
          Jumlah klik Pressable: {jumlah}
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
    marginBottom: 20,
  },
  buttonContainer: {
    marginBottom: 15,
  },
  pressable: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  pressed: {
    backgroundColor: '#1e40af',
    opacity: 0.8,
  },
  pressableText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#dbeafe',
    padding: 20,
    borderRadius: 15,
  },
  resultTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  message: {
    color: '#1d4ed8',
    fontSize: 15,
    fontWeight: '600',
  },
  counter: {
    color: '#334155',
    marginTop: 15,
    fontWeight: '600',
  },
});