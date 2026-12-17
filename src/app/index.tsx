import { router } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const menuMateri = [
  {
    id: '0',
    title: 'Daftar Produk',
    description: 'Menampilkan daftar produk menggunakan komponen ProductCard.',
    icon: '🛍️',
    category: 'Dasar',
    route: '/produk',
  },
  {
    id: '1',
    title: 'Counter',
    description: 'Belajar state dan pengelolaan angka.',
    icon: '🔢',
    category: 'Dasar',
    route: '/counter',
  },
  {
    id: '2',
    title: 'Text State',
    description: 'Mengelola teks menggunakan useState.',
    icon: '✏️',
    category: 'State',
    route: '/text-state',
  },
  {
    id: '3',
    title: 'Style Practice',
    description: 'Belajar StyleSheet dan tampilan aplikasi.',
    icon: '🎨',
    category: 'UI Design',
    route: '/style-practice',
  },
  {
    id: '4',
    title: 'Flexbox',
    description: 'Mengatur layout menggunakan Flexbox.',
    icon: '📐',
    category: 'UI Design',
    route: '/flexbox-practice',
  },
  {
    id: '5',
    title: 'Card Practice',
    description: 'Membuat komponen kartu profil.',
    icon: '🃏',
    category: 'UI Design',
    route: '/card-practice',
  },
  {
    id: '6',
    title: 'Responsive',
    description: 'Membuat tampilan adaptif berbagai ukuran.',
    icon: '📱',
    category: 'UI Design',
    route: '/responsive-practice',
  },
  {
    id: '7',
    title: 'Profile Practice',
    description: 'Membuat halaman profil mahasiswa.',
    icon: '👨‍🎓',
    category: 'UI Design',
    route: '/profile-practice',
  },
  {
    id: '8',
    title: 'Nexus',
    description: 'Latihan membuat dashboard interaktif.',
    icon: '✨',
    category: 'UI Design',
    route: '/keren',
  },
  {
    id: '9',
    title: 'Input Nama',
    description: 'Menerima input nama menggunakan state.',
    icon: '✍️',
    category: 'Input',
    route: '/input-nama',
  },
  {
    id: '10',
    title: 'Form Mahasiswa',
    description: 'Membuat form nama, NIM, dan prodi.',
    icon: '📝',
    category: 'Input',
    route: '/form-mahasiswa',
  },
  {
    id: '11',
    title: 'Button & Pressable',
    description: 'Mempraktikkan event onPress.',
    icon: '🖱️',
    category: 'Event',
    route: '/button-pressable',
  },
  {
    id: '12',
    title: 'onChangeText',
    description: 'Membaca perubahan teks pada input.',
    icon: '⌨️',
    category: 'Event',
    route: '/onchange-text',
  },
  {
    id: '13',
    title: 'Data Mahasiswa',
    description: 'Membuat form dan menyimpan data input.',
    icon: '🎓',
    category: 'Input',
    route: '/form-data-mahasiswa',
  },
  {
    id: '14',
    title: 'Array Mahasiswa',
    description: 'Menyimpan dan menampilkan data array.',
    icon: '📚',
    category: 'Array',
    route: '/array-mahasiswa',
  },
  {
  id: '15',
  title: 'Map Mahasiswa',
  description: 'Menampilkan data mahasiswa menggunakan JavaScript map().',
  icon: '🔄',
  category: 'Array',
  route: '/map-mahasiswa',
},
{
  id: '16',
  title: 'FlatList Mahasiswa',
  description: 'Menampilkan minimal 10 data mahasiswa menggunakan FlatList.',
  icon: '📋',
  category: 'Array',
  route: '/flatlist-mahasiswa',
},
{
  id: '17',
  title: 'Student Card',
  description: 'Membuat component mahasiswa dan mengirimkan data menggunakan props.',
  icon: '🎓',
  category: 'UI Design',
  route: '/student-card',
},
{
  id: '18',
  title: 'Dynamic Mahasiswa',
  description: 'Menambahkan data mahasiswa secara dinamis menggunakan FlatList dan useState.',
  icon: '➕',
  category: 'State',
  route: '/dynamic-mahasiswa',
},
{
  id: '19',
  title: 'Stack Navigator',
  description: 'Membuat navigasi antarhalaman menggunakan HomeScreen dan DetailScreen.',
  icon: '🧭',
  category: 'UI Design',
  route: '/stack-practice',
},
{
  id: '20',
  title: 'Tab Navigator',
  description: 'Membuat navigasi tiga halaman menggunakan Home, Profile, dan Settings.',
  icon: '📱',
  category: 'Navigation',
  route: '/tab-practice',
},
{
  id: '21',
  title: 'Counter useState',
  description: 'Membuat counter interaktif dengan tombol tambah, kurang, dan reset menggunakan useState.',
  icon: '🔢',
  category: 'React Hooks',
  route: '/counter-usestate',
},
{
  id: '22',
  title: 'useEffect Practice',
  description: 'Menjalankan proses ketika komponen pertama kali ditampilkan.',
  icon: '⚡',
  category: 'React Hooks',
  route: '/useeffect-practice',
},
{
  id: '23',
  title: 'Object State',
  description: 'Mengelola data nama, email, dan program studi menggunakan useState berbentuk object.',
  icon: '👤',
  category: 'React Hooks',
  route: '/object-state',
},
{
  id: '24',
  title: 'Array State',
  description: 'Mengelola daftar mahasiswa dengan fitur tambah dan hapus menggunakan useState.',
  icon: '👨‍🎓',
  category: 'React Hooks',
  route: '/array-state',
},
{
  id: '25',
  title: 'Custom Hook useCounter',
  description: 'Membuat custom hook untuk mengelola counter dengan fungsi tambah, kurang, dan reset.',
  icon: '🔢',
  category: 'React Hooks',
  route: '/usecounter-practice',
},
{
  id: '26',
  title: 'Fetch REST API',
  description: 'Mengambil data dari REST API menggunakan fetch() dan menampilkan response.',
  icon: '🌐',
  category: 'API Integration',
  route: '/fetch-api',
},
{
  id: '27',
  title: 'Fetch useEffect & useState',
  description: 'Mengambil data API otomatis dan menyimpannya ke dalam state.',
  icon: '🔄',
  category: 'API Integration',
  route: '/fetch-effect',
},

{
  id: '28',
  title: 'Fetch Loading & Error',
  description: 'Menampilkan indikator loading dan pesan error saat fetching API.',
  icon: '⏳',
  category: 'API Integration',
  route: '/fetch-loading-error',
},
{
  id: '29',
  title: 'Fetch JSON REST API',
  description: 'Mengambil dan menampilkan data JSON dari REST API.',
  icon: '📡',
  category: 'API Integration',
  route: '/fetch-json',
},
{
  id: '30',
  title: 'Multiple Public REST API',
  description: 'Menggunakan beberapa REST API publik untuk mengambil data JSON.',
  icon: '🌐',
  category: 'API Integration',
  route: '/multiple-api',
},
{
  id: '31',
  title: 'REST API Users',
  description: 'Mengambil dan menampilkan data pengguna dari REST API menggunakan fetch, useEffect, useState, dan FlatList.',
  icon: '🌐',
  category: 'API Integration',
  route: '/rest-api-users',
},
{
  id: '32',
  title: 'REST API POST Form',
  description: 'Membuat dan mengirim data postingan menggunakan HTTP POST, fetch, validasi input, dan JSON response.',
  icon: '📝',
  category: 'API Integration',
  route: '/post-api',
},
{
  id: '33',
  title: 'REST API PUT & DELETE',
  description: 'Mengubah dan menghapus data menggunakan HTTP PUT dan DELETE, termasuk konfirmasi dan status operasi.',
  icon: '🔄',
  category: 'API Integration',
  route: '/post-crud',
},
{
  id: '34',
  title: 'Student Management App',
  description: 'Aplikasi CRUD data mahasiswa dengan REST API, pencarian, validasi, dan FlatList.',
  icon: '🎓',
  category: 'API Integration',
  route: '/student-management',
  },
  {
  id: '35',
  title: 'AsyncStorage',
  description: 'Menyimpan, membaca, dan menghapus data secara lokal menggunakan AsyncStorage.',
  icon: '💾',
  category: 'API & Storage',
  route: '/async-storage',

},
{
  id: '36',
  title: 'AsyncStorage Get Item',
  description: 'Mengambil data dari penyimpanan lokal menggunakan AsyncStorage.getItem() dan menampilkannya pada halaman.',
  icon: '📥',
  category: 'API & Storage',
  route: '/async-storage-get',
},
{
  id: '37',
  title: 'AsyncStorage Set Item',
  description: 'Menyimpan data nama, NIM, dan program studi ke penyimpanan lokal menggunakan AsyncStorage.setItem().',
  icon: '💾',
  category: 'API & Storage',
  route: '/async-storage-set',
},

];

const kategori = [
  'Semua',
  'Dasar',
  'State',
  'Input',
  'Event',
  'Array',
  'UI Design',
];

export default function Home() {
  const [pencarian, setPencarian] = useState('');
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const menuTampil = menuMateri.filter((item) => {
    const cocokNama = item.title
      .toLowerCase()
      .includes(pencarian.toLowerCase());

    const cocokKategori =
      kategoriAktif === 'Semua' ||
      item.category === kategoriAktif;

    return cocokNama && cocokKategori;
  });

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.greeting}>LEARNING SPACE</Text>
            <Text style={styles.title}>React Native Hub</Text>
            <Text style={styles.subtitle}>
              Pusat latihan dan pembelajaran aplikasi mobile.
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Text style={styles.headerEmoji}>⚡</Text>
          </View>
        </View>

        {/* HERO CARD */}
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>MY LEARNING JOURNEY</Text>

          <Text style={styles.heroTitle}>
            Belajar sedikit,
            {'\n'}berkembang setiap hari.
          </Text>

          <Text style={styles.heroDescription}>
            Kumpulan materi praktik React Native yang bisa
            kamu pelajari dan kembangkan setiap hari.
          </Text>

          <View style={styles.heroFooter}>
            <Text style={styles.heroCount}>
              {menuMateri.length} Materi tersedia
            </Text>
            <Text style={styles.heroIcon}>🚀</Text>
          </View>
        </View>

        {/* STATISTIK */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {menuMateri.length}
            </Text>
            <Text style={styles.statLabel}>Total Materi</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {kategori.length - 1}
            </Text>
            <Text style={styles.statLabel}>Kategori</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>01</Text>
            <Text style={styles.statLabel}>Daily Target</Text>
          </View>
        </View>

        {/* JELAJAHI MATERI */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Jelajahi Materi</Text>
          <Text style={styles.sectionCount}>
            {menuTampil.length} materi
          </Text>
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Cari materi pembelajaran..."
            placeholderTextColor="#94a3b8"
            value={pencarian}
            onChangeText={setPencarian}
          />

          {pencarian.length > 0 && (
            <Pressable onPress={() => setPencarian('')}>
              <Text style={styles.clearSearch}>✕</Text>
            </Pressable>
          )}
        </View>

        {/* FILTER KATEGORI */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryContainer}
        >
          {kategori.map((item) => (
            <Pressable
              key={item}
              onPress={() => setKategoriAktif(item)}
              style={[
                styles.categoryButton,
                kategoriAktif === item && styles.categoryActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  kategoriAktif === item && styles.categoryTextActive,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* DAFTAR MENU */}
        <View style={styles.menuGrid}>
          {menuTampil.map((item, index) => (
            <Pressable
              key={item.id}
              onPress={() => router.push(item.route as any)}
              style={({ pressed }) => [
                styles.menuCard,
                pressed && styles.menuCardPressed,
              ]}
            >
              <View style={styles.menuCardTop}>
                <View style={styles.menuIcon}>
                  <Text style={styles.menuEmoji}>{item.icon}</Text>
                </View>

                <Text style={styles.menuNumber}>
                  {String(index + 1).padStart(2, '0')}
                </Text>
              </View>

              <Text style={styles.menuTitle}>
                {item.title}
              </Text>

              <Text style={styles.menuDescription}>
                {item.description}
              </Text>

              <View style={styles.menuCardFooter}>
                <Text style={styles.menuCategory}>
                  {item.category}
                </Text>

                <Text style={styles.menuArrow}>→</Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* EMPTY STATE */}
        {menuTampil.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔎</Text>
            <Text style={styles.emptyTitle}>
              Materi tidak ditemukan
            </Text>
            <Text style={styles.emptyDescription}>
              Coba gunakan kata kunci atau kategori lain.
            </Text>
          </View>
        )}

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>
            KEEP LEARNING. KEEP BUILDING.
          </Text>

          <Text style={styles.footerDescription}>
            React Native Learning Hub · Personal Practice
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  container: {
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 22,
  },
  headerContent: {
    flex: 1,
  },
  greeting: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2563eb',
    letterSpacing: 2,
    marginBottom: 7,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 6,
  },
  headerIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#dbeafe',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  headerEmoji: {
    fontSize: 24,
  },
  heroCard: {
    backgroundColor: '#1e3a8a',
    padding: 22,
    borderRadius: 20,
    marginBottom: 18,
  },
  heroLabel: {
    color: '#bfdbfe',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: 'bold',
    lineHeight: 33,
    marginTop: 13,
  },
  heroDescription: {
    color: '#dbeafe',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
    maxWidth: 280,
  },
  heroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#3b5998',
  },
  heroCount: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 12,
  },
  heroIcon: {
    fontSize: 23,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  statNumber: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statLabel: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  sectionCount: {
    fontSize: 11,
    color: '#64748b',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 15,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchInput: {
    flex: 1,
    height: 48,
    paddingHorizontal: 10,
    color: '#1e293b',
    fontSize: 13,
  },
  clearSearch: {
    fontSize: 16,
    color: '#64748b',
    padding: 5,
  },
  categoryScroll: {
    marginBottom: 17,
    marginHorizontal: -20,
  },
  categoryContainer: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryButton: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 20,
  },
  categoryActive: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  categoryText: {
    color: '#64748b',
    fontSize: 11,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#ffffff',
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  menuCard: {
    width: '48.5%',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    minHeight: 175,
  },
  menuCardPressed: {
    backgroundColor: '#eff6ff',
    borderColor: '#93c5fd',
    opacity: 0.85,
  },
  menuCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  menuIcon: {
    width: 39,
    height: 39,
    backgroundColor: '#eff6ff',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuEmoji: {
    fontSize: 20,
  },
  menuNumber: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: 'bold',
  },
  menuTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 6,
  },
  menuDescription: {
    fontSize: 10,
    color: '#64748b',
    lineHeight: 16,
    flex: 1,
  },
  menuCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 13,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  menuCategory: {
    fontSize: 9,
    color: '#2563eb',
    fontWeight: 'bold',
  },
  menuArrow: {
    fontSize: 17,
    color: '#2563eb',
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    padding: 35,
    backgroundColor: '#ffffff',
    borderRadius: 15,
  },
  emptyEmoji: {
    fontSize: 35,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#334155',
  },
  emptyDescription: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 7,
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  footerTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#64748b',
    letterSpacing: 1.5,
  },
  footerDescription: {
    fontSize: 10,
    color: '#94a3b8',
    marginTop: 7,
  },
});