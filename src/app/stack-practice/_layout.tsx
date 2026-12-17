import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2563eb',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerBackTitle: 'Kembali',
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'HomeScreen',
        }}
      />

      <Stack.Screen
        name="detail"
        options={{
          title: 'DetailScreen',
        }}
      />
    </Stack>
  );
}
