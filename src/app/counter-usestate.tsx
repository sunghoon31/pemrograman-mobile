
import { useState } from 'react';
import {
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function CounterUseState() {
  // State untuk menyimpan nilai counter
  const [count, setCount] = useState(0);

  // Fungsi menambah nilai
  const tambah = () => {
    setCount((nilaiSebelumnya) => nilaiSebelumnya + 1);
  };

  // Fungsi mengurangi nilai
  const kurang = () => {
    setCount((nilaiSebelumnya) => nilaiSebelumnya - 1);
  };

  // Fungsi mereset nilai
  const reset = () => {
    setCount(0);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1f5f9" />

      <View style={styles.header}>
        <Text style={styles.headerLabel}>REACT NATIVE PRACTICE</Text>
        <Text style={styles.title}>Counter App</Text>
        <Text style={styles.subtitle}>
          Belajar mengelola state menggunakan useState.
        </Text>
      </View>

      <View style={styles.counterCard}>
        <Text style={styles.counterLabel}>NILAI COUNTER</Text>

        <Text style={styles.counterValue}>{count}</Text>

        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            {count > 0
              ? 'Nilai bertambah'
              : count < 0
              ? 'Nilai berkurang'
              : 'Nilai awal'}
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Pressable
            style={[styles.actionButton, styles.minusButton]}
            onPress={kurang}
          >
            <Text style={styles.buttonSymbol}>−</Text>
            <Text style={styles.buttonLabel}>Kurangi</Text>
          </Pressable>

          <Pressable
            style={[styles.actionButton, styles.plusButton]}
            onPress={tambah}
          >
            <Text style={styles.buttonSymbol}>+</Text>
            <Text style={styles.buttonLabel}>Tambah</Text>
          </Pressable>
        </View>

        <Pressable style={styles.resetButton} onPress={reset}>
          <Text style={styles.resetText}>↻  Reset Counter</Text>
        </Pressable>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Cara Kerja useState</Text>

        <Text style={styles.infoText}>
          useState digunakan untuk menyimpan nilai counter.
          Ketika tombol ditekan, nilai state diperbarui dan
          tampilan aplikasi akan berubah secara otomatis.
        </Text>

        <View style={styles.codeBox}>
          <Text style={styles.codeText}>
            const [count, setCount] = useState(0);
          </Text>
        </View>
      </View>

      <Text style={styles.footer}>
        React Native • State Management
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 20,
  },
  header: {
    marginTop: 25,
    marginBottom: 25,
  },
  headerLabel: {
    color: '#2563eb',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    color: '#1e293b',
    fontSize: 29,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitle: {
    color: '#64748b',
    fontSize: 14,
    marginTop: 7,
    lineHeight: 21,
  },
  counterCard: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
    elevation: 4,
  },
  counterLabel: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  counterValue: {
    color: '#1e3a8a',
    fontSize: 85,
    fontWeight: 'bold',
    marginVertical: 15,
  },
  statusBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 25,
  },
  statusText: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 17,
    borderRadius: 14,
    alignItems: 'center',
  },
  minusButton: {
    backgroundColor: '#fee2e2',
  },
  plusButton: {
    backgroundColor: '#2563eb',
  },
  buttonSymbol: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  buttonLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 3,
  },
  resetButton: {
    backgroundColor: '#f1f5f9',
    width: '100%',
    padding: 15,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 15,
  },
  resetText: {
    color: '#475569',
    fontSize: 14,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 17,
    marginTop: 22,
  },
  infoTitle: {
    color: '#1e293b',
    fontSize: 17,
    fontWeight: 'bold',
  },
  infoText: {
    color: '#64748b',
    fontSize: 13,
    lineHeight: 22,
    marginTop: 10,
  },
  codeBox: {
    backgroundColor: '#0f172a',
    padding: 14,
    borderRadius: 10,
    marginTop: 15,
  },
  codeText: {
    color: '#93c5fd',
    fontSize: 12,
  },
  footer: {
    color: '#94a3b8',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 15,
  },
});
