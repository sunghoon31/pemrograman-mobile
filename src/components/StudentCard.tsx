import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

type StudentCardProps = {
  nim: string;
  nama: string;
  prodi: string;
  index: number;
};

export default function StudentCard({
  nim,
  nama,
  prodi,
  index,
}: StudentCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.numberBox}>
          <Text style={styles.numberText}>
            {index + 1}
          </Text>
        </View>

        <View style={styles.identity}>
          <Text style={styles.nama}>{nama}</Text>
          <Text style={styles.nim}>NIM: {nim}</Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.label}>PROGRAM STUDI</Text>
      <Text style={styles.prodi}>{prodi}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  numberBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
  },

  numberText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 'bold',
  },

  identity: {
    flex: 1,
    marginLeft: 12,
  },

  nama: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1e293b',
  },

  nim: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },

  arrow: {
    fontSize: 25,
    color: '#94a3b8',
  },

  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 13,
  },

  label: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94a3b8',
    letterSpacing: 1,
    marginBottom: 5,
  },

  prodi: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
});