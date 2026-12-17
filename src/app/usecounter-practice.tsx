
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import useCounter from '../hooks/useCounter';

export default function UseCounterPractice() {
  // Menggunakan custom hook
  const { count, tambah, kurang, reset } = useCounter(0);

  const statusCounter =
    count > 0
      ? 'Nilai Positif'
      : count < 0
      ? 'Nilai Negatif'
      : 'Nilai Awal';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerLabel}>
              REACT NATIVE LEARNING
            </Text>
            <Text style={styles.headerTitle}>Custom Hook</Text>
            <Text style={styles.headerSubtitle}>
              Membuat dan menggunakan hook sendiri
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Text style={styles.headerEmoji}>🔢</Text>
          </View>
        </View>

        {/* STATUS CARD */}
        <View style={styles.statusCard}>
          <View style={styles.statusTop}>
            <View style={styles.statusIcon}>
              <Text style={{ fontSize: 23 }}>⚡</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.statusTitle}>useCounter Active</Text>
              <Text style={styles.statusSubtitle}>
                Custom hook berhasil digunakan
              </Text>
            </View>

            <View style={styles.activeBadge}>
              <Text style={styles.activeText}>ACTIVE</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.statusBottom}>
            <View>
              <Text style={styles.smallLabel}>NILAI COUNTER</Text>
              <Text style={styles.statusValue}>{count}</Text>
            </View>

            <View>
              <Text style={styles.smallLabel}>STATUS</Text>
              <Text style={styles.statusValue}>{statusCounter}</Text>
            </View>
          </View>
        </View>

        {/* COUNTER */}
        <Text style={styles.sectionTitle}>Counter Controller</Text>

        <View style={styles.counterCard}>
          <Text style={styles.counterLabel}>CURRENT VALUE</Text>

          <View style={styles.counterDisplay}>
            <Text style={styles.counterNumber}>{count}</Text>
          </View>

          <Text style={styles.counterDescription}>
            Gunakan tombol di bawah untuk mengubah nilai counter.
          </Text>

          {/* TOMBOL TAMBAH DAN KURANG */}
          <View style={styles.buttonRow}>
            <Pressable
              onPress={kurang}
              style={({ pressed }) => [
                styles.actionButton,
                styles.minusButton,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text style={styles.minusText}>−</Text>
              <Text style={styles.actionLabel}>Kurang</Text>
            </Pressable>

            <Pressable
              onPress={tambah}
              style={({ pressed }) => [
                styles.actionButton,
                styles.plusButton,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text style={styles.plusText}>+</Text>
              <Text style={styles.actionLabelWhite}>Tambah</Text>
            </Pressable>
          </View>

          {/* RESET */}
          <Pressable
            onPress={reset}
            style={({ pressed }) => [
              styles.resetButton,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={styles.resetText}>↻  Reset Counter</Text>
          </Pressable>
        </View>

        {/* INFORMATION */}
        <Text style={styles.sectionTitle}>Tentang Custom Hook</Text>

        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Text style={styles.infoEmoji}>🧠</Text>
            <Text style={styles.infoTitle}>Apa itu Custom Hook?</Text>
          </View>

          <Text style={styles.infoDescription}>
            Custom Hook adalah fungsi JavaScript yang dibuat sendiri
            untuk menggunakan dan mengelompokkan logika React Hooks
            agar dapat digunakan kembali oleh berbagai komponen.
          </Text>

          <View style={styles.featureBox}>
            <Text style={styles.featureTitle}>Fungsi useCounter</Text>

            <View style={styles.featureItem}>
              <Text style={styles.featureCheck}>✓</Text>
              <Text style={styles.featureText}>
                count — menyimpan nilai counter.
              </Text>
            </View>

            <View style={styles.featureItem}>
              <Text style={styles.featureCheck}>✓</Text>
              <Text style={styles.featureText}>
                tambah() — menambah nilai satu angka.
              </Text>
            </View>

            <View style={styles.featureItem}>
              <Text style={styles.featureCheck}>✓</Text>
              <Text style={styles.featureText}>
                kurang() — mengurangi nilai satu angka.
              </Text>
            </View>

            <View style={styles.featureItem}>
              <Text style={styles.featureCheck}>✓</Text>
              <Text style={styles.featureText}>
                reset() — mengembalikan nilai ke awal.
              </Text>
            </View>
          </View>
        </View>

        {/* CODE */}
        <Text style={styles.sectionTitle}>Struktur Custom Hook</Text>

        <View style={styles.codeCard}>
          <Text style={styles.codeLabel}>USECOUNTER.TS</Text>

          <Text style={styles.codeText}>
            {'const [count, setCount] = useState(0);'}
            {'\n\n'}
            {'const tambah = () => {'}
            {'\n  setCount(count + 1);'}
            {'\n};'}
            {'\n\n'}
            {'const kurang = () => {'}
            {'\n  setCount(count - 1);'}
            {'\n};'}
            {'\n\n'}
            {'const reset = () => {'}
            {'\n  setCount(0);'}
            {'\n};'}
          </Text>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            PRAKTIK PEMROGRAMAN MOBILE • CUSTOM HOOK
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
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
    paddingTop: 30,
    paddingBottom: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLabel: {
    color: '#93c5fd',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 10,
  },
  headerSubtitle: {
    color: '#bfdbfe',
    fontSize: 12,
    marginTop: 6,
  },
  headerIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#1e40af',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerEmoji: {
    fontSize: 29,
  },
  statusCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    marginTop: -20,
    borderRadius: 18,
    padding: 19,
    elevation: 3,
  },
  statusTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusIcon: {
    width: 45,
    height: 45,
    backgroundColor: '#dbeafe',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusTitle: {
    color: '#1e293b',
    fontSize: 15,
    fontWeight: '800',
  },
  statusSubtitle: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 4,
  },
  activeBadge: {
    backgroundColor: '#dcfce7',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  activeText: {
    color: '#15803d',
    fontSize: 9,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 17,
  },
  statusBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 1,
  },
  statusValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1e293b',
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1e293b',
    marginHorizontal: 20,
    marginTop: 27,
    marginBottom: 13,
  },
  counterCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    elevation: 3,
  },
  counterLabel: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  counterDisplay: {
    width: 155,
    height: 135,
    backgroundColor: '#eff6ff',
    borderRadius: 22,
    marginVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  counterNumber: {
    color: '#1d4ed8',
    fontSize: 58,
    fontWeight: '900',
  },
  counterDescription: {
    color: '#94a3b8',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginTop: 23,
  },
  actionButton: {
    flex: 1,
    height: 85,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  minusButton: {
    backgroundColor: '#fee2e2',
  },
  plusButton: {
    backgroundColor: '#2563eb',
  },
  minusText: {
    color: '#dc2626',
    fontSize: 30,
    fontWeight: '800',
  },
  plusText: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '800',
  },
  actionLabel: {
    color: '#b91c1c',
    fontSize: 12,
    fontWeight: '800',
  },
  actionLabelWhite: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
  },
  resetButton: {
    backgroundColor: '#f1f5f9',
    width: '100%',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 13,
  },
  resetText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '800',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    borderRadius: 18,
    padding: 19,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  infoEmoji: {
    fontSize: 25,
  },
  infoTitle: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: '800',
  },
  infoDescription: {
    color: '#64748b',
    fontSize: 12,
    lineHeight: 21,
  },
  featureBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 15,
    marginTop: 17,
  },
  featureTitle: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
    gap: 9,
  },
  featureCheck: {
    color: '#16a34a',
    fontWeight: '900',
    fontSize: 14,
  },
  featureText: {
    color: '#334155',
    fontSize: 11,
  },
  codeCard: {
    backgroundColor: '#172554',
    marginHorizontal: 18,
    borderRadius: 16,
    padding: 19,
  },
  codeLabel: {
    color: '#93c5fd',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 13,
  },
  codeText: {
    color: '#bfdbfe',
    fontSize: 12,
    lineHeight: 21,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  footerText: {
    color: '#94a3b8',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
