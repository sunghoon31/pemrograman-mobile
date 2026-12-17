
import { useEffect, useState } from 'react';
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function UseEffectPractice() {
  const [jumlahRender, setJumlahRender] = useState(0);
  const [waktuAktivitas, setWaktuAktivitas] = useState('');

  // Dijalankan ketika komponen pertama kali ditampilkan
  useEffect(() => {
    console.log('================================');
    console.log('COMPONENT BERHASIL DITAMPILKAN');
    console.log('useEffect dijalankan pertama kali');
    console.log('================================');

    setWaktuAktivitas(new Date().toLocaleTimeString('id-ID'));
  }, []);

  const simulasiRender = () => {
    setJumlahRender((nilai) => nilai + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerLabel}>REACT NATIVE LEARNING</Text>
            <Text style={styles.headerTitle}>useEffect Practice</Text>
            <Text style={styles.headerSubtitle}>
              Memahami component lifecycle
            </Text>
          </View>
          <View style={styles.headerIcon}>
            <Text style={styles.headerEmoji}>⚡</Text>
          </View>
        </View>

        {/* STATUS */}
        <View style={styles.statusCard}>
          <View style={styles.statusTop}>
            <View style={styles.statusIcon}>
              <Text style={{ fontSize: 24 }}>✓</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.statusTitle}>Component Active</Text>
              <Text style={styles.statusSubtitle}>
                Komponen berhasil dimuat
              </Text>
            </View>
            <View style={styles.activeBadge}>
              <Text style={styles.activeText}>ACTIVE</Text>
            </View>
          </View>

          <View style={styles.statusDivider} />

          <View style={styles.statusBottom}>
            <View>
              <Text style={styles.smallLabel}>WAKTU DIMUAT</Text>
              <Text style={styles.statusValue}>
                {waktuAktivitas || 'Memuat...'}
              </Text>
            </View>
            <View>
              <Text style={styles.smallLabel}>RENDER ULANG</Text>
              <Text style={styles.statusValue}>{jumlahRender} kali</Text>
            </View>
          </View>
        </View>

        {/* USEEFFECT INFO */}
        <Text style={styles.sectionTitle}>Konsep Pembelajaran</Text>

        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Text style={styles.infoEmoji}>🧠</Text>
            <Text style={styles.infoTitle}>Apa itu useEffect?</Text>
          </View>
          <Text style={styles.infoDescription}>
            useEffect adalah React Hook yang digunakan untuk menjalankan
            efek samping, seperti mengambil data, mengatur timer, atau
            menampilkan pesan ketika komponen ditampilkan.
          </Text>

          <View style={styles.codeBox}>
            <Text style={styles.codeText}>
              useEffect(() ={'> {'}
              {'\n'}  console.log('Component ditampilkan!');
              {'\n'}{'}'}, []);
            </Text>
          </View>

          <View style={styles.dependencyInfo}>
            <Text style={styles.dependencyIcon}>ⓘ</Text>
            <Text style={styles.dependencyText}>
              Array kosong [] membuat efek dijalankan saat komponen
              di-mount, bukan setiap kali state berubah.
            </Text>
          </View>
        </View>

        {/* ACTIVITY */}
        <Text style={styles.sectionTitle}>Aktivitas Komponen</Text>

        <View style={styles.activityCard}>
          <View style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View style={{ flex: 1 }}>
              <Text style={styles.activityTitle}>Component Mounted</Text>
              <Text style={styles.activityDescription}>
                Halaman pertama kali ditampilkan.
              </Text>
            </View>
            <Text style={styles.activityTime}>✓</Text>
          </View>

          <View style={styles.activityLine} />

          <View style={styles.activityItem}>
            <View style={styles.activityDotBlue} />
            <View style={{ flex: 1 }}>
              <Text style={styles.activityTitle}>useEffect Executed</Text>
              <Text style={styles.activityDescription}>
                Pesan berhasil dikirim ke console.
              </Text>
            </View>
            <Text style={styles.activityTime}>✓</Text>
          </View>

          <View style={styles.activityLine} />

          <View style={styles.activityItem}>
            <View style={styles.activityDotGray} />
            <View style={{ flex: 1 }}>
              <Text style={styles.activityTitle}>Component Updated</Text>
              <Text style={styles.activityDescription}>
                {jumlahRender === 0
                  ? 'Belum ada simulasi render ulang.'
                  : `State telah diperbarui ${jumlahRender} kali.`}
              </Text>
            </View>
            <Text style={styles.activityTime}>•</Text>
          </View>
        </View>

        {/* SIMULATION */}
        <View style={styles.simulationCard}>
          <Text style={styles.simulationTitle}>Simulasi Re-render</Text>
          <Text style={styles.simulationDescription}>
            Tekan tombol berikut untuk mengubah state. Perhatikan bahwa
            useEffect dengan dependency kosong tidak dijalankan kembali.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && { opacity: 0.8 },
            ]}
            onPress={simulasiRender}
          >
            <Text style={styles.buttonText}>↻  Simulasikan Re-render</Text>
          </Pressable>

          <Text style={styles.counterText}>
            Jumlah perubahan state: {jumlahRender}
          </Text>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            PRAKTIK PEMROGRAMAN MOBILE • REACT HOOKS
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
    paddingBottom: 35,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLabel: {
    color: '#93c5fd',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: '800',
    marginTop: 10,
  },
  headerSubtitle: {
    color: '#bfdbfe',
    fontSize: 13,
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
    marginTop: -18,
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
    backgroundColor: '#dcfce7',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusTitle: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '800',
  },
  statusSubtitle: {
    color: '#64748b',
    fontSize: 12,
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
    fontSize: 10,
    fontWeight: '800',
  },
  statusDivider: {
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
    fontSize: 16,
    fontWeight: '800',
    color: '#1e293b',
  },
  infoDescription: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 21,
  },
  codeBox: {
    backgroundColor: '#172554',
    borderRadius: 12,
    padding: 15,
    marginTop: 17,
  },
  codeText: {
    color: '#bfdbfe',
    fontSize: 12,
    lineHeight: 22,
    fontWeight: '600',
  },
  dependencyInfo: {
    flexDirection: 'row',
    backgroundColor: '#eff6ff',
    padding: 12,
    borderRadius: 10,
    marginTop: 14,
    gap: 8,
  },
  dependencyIcon: {
    color: '#2563eb',
    fontSize: 15,
  },
  dependencyText: {
    flex: 1,
    color: '#1d4ed8',
    fontSize: 11,
    lineHeight: 18,
  },
  activityCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    borderRadius: 18,
    padding: 19,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  activityDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#22c55e',
  },
  activityDotBlue: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#3b82f6',
  },
  activityDotGray: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#94a3b8',
  },
  activityLine: {
    height: 23,
    width: 2,
    backgroundColor: '#e2e8f0',
    marginLeft: 4,
    marginVertical: 3,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1e293b',
  },
  activityDescription: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 4,
  },
  activityTime: {
    color: '#16a34a',
    fontSize: 16,
    fontWeight: '800',
  },
  simulationCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 18,
    marginTop: 25,
    padding: 20,
    borderRadius: 18,
  },
  simulationTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1e293b',
  },
  simulationDescription: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 20,
    marginTop: 8,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
  },
  counterText: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 11,
    marginTop: 12,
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
