import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarStyle: {
          height: 65,
          paddingTop: 7,
          paddingBottom: 7,
          backgroundColor: '#ffffff',
          borderTopColor: '#e2e8f0',
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      {/* MENU NAVIGASI UTAMA */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 21 }}>🏠</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 21 }}>👤</Text>
          ),
        }}
      />

      {/* HALAMAN LATIHAN */}
      <Tabs.Screen name="produk" options={{ href: null }} />
      <Tabs.Screen name="counter" options={{ href: null }} />
      <Tabs.Screen name="text-state" options={{ href: null }} />
      <Tabs.Screen name="style-practice" options={{ href: null }} />
      <Tabs.Screen name="flexbox-practice" options={{ href: null }} />
      <Tabs.Screen name="card-practice" options={{ href: null }} />
      <Tabs.Screen name="responsive-practice" options={{ href: null }} />
      <Tabs.Screen name="profile-practice" options={{ href: null }} />
      <Tabs.Screen name="keren" options={{ href: null }} />
      <Tabs.Screen name="input-nama" options={{ href: null }} />
      <Tabs.Screen name="form-mahasiswa" options={{ href: null }} />
      <Tabs.Screen name="button-pressable" options={{ href: null }} />
      <Tabs.Screen name="onchange-text" options={{ href: null }} />
      <Tabs.Screen name="form-data-mahasiswa" options={{ href: null }} />
      <Tabs.Screen name="array-mahasiswa" options={{ href: null }} />
      <Tabs.Screen name="map-mahasiswa" options={{ href: null }} />
      <Tabs.Screen name="flatlist-mahasiswa" options={{ href: null }} />
      <Tabs.Screen name="student-card" options={{ href: null }} />
      <Tabs.Screen name="dynamic-mahasiswa" options={{ href: null }} />
      <Tabs.Screen name="stack-practice" options={{ href: null }} />
      <Tabs.Screen name="tab-practice" options={{ href: null }} />
      <Tabs.Screen name="counter-usestate" options={{ href: null }} />
      <Tabs.Screen name="useeffect-practice" options={{ href: null }} />
      <Tabs.Screen name="object-state" options={{ href: null }} />
      <Tabs.Screen name="array-state" options={{ href: null }} />
      <Tabs.Screen name="usecounter-practice" options={{ href: null }} />
      <Tabs.Screen name="fetch-api" options={{ href: null }} />
      <Tabs.Screen name="fetch-effect" options={{ href: null }} />
      <Tabs.Screen name="fetch-loading-error" options={{ href: null }} />
      <Tabs.Screen name="fetch-json" options={{ href: null }} />
      <Tabs.Screen name="multiple-api" options={{ href: null }} />
      <Tabs.Screen name="rest-api-users" options={{ href: null }} />
      <Tabs.Screen name="post-api" options={{ href: null }} />
      <Tabs.Screen name="post-crud" options={{ href: null }} />
      <Tabs.Screen name="student-management" options={{ href: null }} />
      <Tabs.Screen name="async-storage" options={{ href: null }} />
      <Tabs.Screen name="async-storage-get" options={{ href: null }} />
      <Tabs.Screen name="async-storage-set" options={{ href: null }} />
    </Tabs>
  );
}