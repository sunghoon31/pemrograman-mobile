import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from 'react-native';

export default function SettingsScreen() {
  const [notifikasi, setNotifikasi] = useState(true);
  const [modeGelap, setModeGelap] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>PREFERENCES</Text>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>
          Atur preferensi aplikasi sesuai kebutuhan.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Pengaturan Umum</Text>

      <View style={styles.card}>
        <View style={styles.settingItem}>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Notifikasi</Text>
            <Text style={styles.settingDescription}>
              Aktifkan pemberitahuan aplikasi.
            </Text>
          </View>

          <Switch
            value={notifikasi}
            onValueChange={setNotifikasi}
            trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
            thumbColor={notifikasi ? '#2563eb' : '#f8fafc'}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingItem}>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Mode Gelap</Text>
            <Text style={styles.settingDescription}>
              Preferensi tampilan mode gelap.
            </Text>
          </View>

          <Switch
            value={modeGelap}
            onValueChange={setModeGelap}
            trackColor={{ false: '#cbd5e1', true: '#93c5fd' }}
            thumbColor={modeGelap ? '#2563eb' : '#f8fafc'}
          />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Informasi Aplikasi</Text>

      <View style={styles.card}>
        <InfoRow label="Nama Aplikasi" value="My Application" />
        <InfoRow label="Versi" value="1.0.0" />
        <InfoRow label="Platform" value="React Native Expo" />
        <InfoRow label="Navigasi" value="Bottom Tab Navigator" />
      </View>

      <View style={styles.footerCard}>
        <Text style={styles.footerTitle}>My Application</Text>
        <Text style={styles.footerText}>
          Aplikasi latihan navigasi tab menggunakan React Native
          dan Expo Router.
        </Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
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
    paddingTop: 35,
    paddingBottom: 45,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerLabel: {
    color: '#bfdbfe',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 12,
  },
  headerSubtitle: {
    color: '#dbeafe',
    fontSize: 14,
    marginTop: 8,
  },
  sectionTitle: {
    color: '#1e293b',
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    paddingHorizontal: 18,
    borderRadius: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
  },
  settingContent: {
    flex: 1,
    paddingRight: 12,
  },
  settingTitle: {
    color: '#1e293b',
    fontSize: 15,
    fontWeight: 'bold',
  },
  settingDescription: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  infoLabel: {
    color: '#64748b',
    fontSize: 13,
  },
  infoValue: {
    color: '#1e293b',
    fontSize: 13,
    fontWeight: '600',
  },
  footerCard: {
    backgroundColor: '#dbeafe',
    margin: 20,
    padding: 20,
    borderRadius: 16,
  },
  footerTitle: {
    color: '#1e40af',
    fontSize: 17,
    fontWeight: 'bold',
  },
  footerText: {
    color: '#334155',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
  version: {
    color: '#64748b',
    fontSize: 11,
    marginTop: 15,
  },
});