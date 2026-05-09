import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useUserStore } from '../../src/store/user';

export default function ProfileScreen() {
  const { profile, clear } = useUserStore();
  const router = useRouter();
  const proteinPerKg = profile ? (profile.proteinTargetG / profile.weightKg).toFixed(1) : null;

  function handleReset() {
    Alert.alert(
      'Сбросить профиль?',
      'Данные профиля будут удалены. Дневник питания сохранится.',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Сбросить',
          style: 'destructive',
          onPress: () => { clear(); router.replace('/onboarding'); },
        },
      ]
    );
  }

  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={s.title}>Профиль</Text>

      <View style={s.avatar}>
        <Text style={{ fontSize: 40 }}>👤</Text>
        <Text style={s.avatarName}>Атлет FuelLog</Text>
        <View style={s.badge}>
          <Text style={s.badgeText}>Pro</Text>
        </View>
      </View>

      {profile ? (
        <>
          <View style={s.card}>
            <Row label="Вес" value={`${profile.weightKg} кг`} />
            <Row label="Рост" value={`${profile.heightCm} см`} />
            <Row label="Возраст" value={`${profile.age} лет`} />
            <Row
              label="Цель"
              value={profile.goal === 'bulk' ? '📈 Набор' : profile.goal === 'cut' ? '📉 Сушка' : '⚖️ Поддержание'}
              last
            />
          </View>
          <View style={s.card}>
            <Row label="Калории/день" value={`${profile.calorieTarget} ккал`} color="#FF4500" />
            <Row label="Белок/день" value={`${profile.proteinTargetG} г`} color="#22C55E" />
            <Row label="Белок/кг тела" value={`${proteinPerKg} г/кг`} color="#22C55E" last />
          </View>
          <TouchableOpacity style={s.editBtn} onPress={() => router.push('/onboarding')}>
            <Text style={s.editBtnText}>✏️ Изменить профиль</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.resetBtn} onPress={handleReset}>
            <Text style={s.resetBtnText}>Сбросить профиль</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={s.emptyCard}>
          <Text style={{ fontSize: 36, marginBottom: 12 }}>⚙️</Text>
          <Text style={s.emptyTitle}>Настрой профиль</Text>
          <Text style={s.emptyText}>Укажи вес, рост и цель — рассчитаем нормы КБЖУ для тебя</Text>
          <TouchableOpacity style={s.btn} onPress={() => router.push('/onboarding')}>
            <Text style={s.btnText}>Заполнить профиль</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

function Row({ label, value, color, last }: { label: string; value: string; color?: string; last?: boolean }) {
  return (
    <View style={[s.row, !last && { borderBottomWidth: 1, borderBottomColor: '#1E1E1E' }]}>
      <Text style={s.rowLabel}>{label}</Text>
      <Text style={[s.rowValue, color ? { color } : {}]}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A', paddingHorizontal: 20, paddingTop: 64 },
  title: { color: '#fff', fontSize: 26, fontWeight: '900', marginBottom: 24 },
  avatar: {
    backgroundColor: '#141414', borderRadius: 24,
    padding: 28, alignItems: 'center',
    borderWidth: 1, borderColor: '#1E1E1E', marginBottom: 16,
  },
  avatarName: { color: '#fff', fontSize: 17, fontWeight: '700', marginTop: 12 },
  badge: { marginTop: 8, backgroundColor: '#FF4500', paddingHorizontal: 14, paddingVertical: 4, borderRadius: 20 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  card: {
    backgroundColor: '#141414', borderRadius: 20,
    borderWidth: 1, borderColor: '#1E1E1E', marginBottom: 12, overflow: 'hidden',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: 16 },
  rowLabel: { color: '#666', fontSize: 14 },
  rowValue: { color: '#fff', fontSize: 14, fontWeight: '700' },
  editBtn: {
    backgroundColor: '#1E1E1E', borderRadius: 14,
    padding: 16, alignItems: 'center', marginBottom: 10,
    borderWidth: 1, borderColor: '#333',
  },
  editBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  resetBtn: { padding: 16, alignItems: 'center' },
  resetBtnText: { color: '#555', fontSize: 13 },
  emptyCard: {
    backgroundColor: '#141414', borderRadius: 24,
    padding: 32, alignItems: 'center',
    borderWidth: 1, borderColor: '#FF450033',
  },
  emptyTitle: { color: '#fff', fontSize: 18, fontWeight: '800', marginBottom: 8 },
  emptyText: { color: '#555', fontSize: 14, textAlign: 'center', lineHeight: 20 },
  btn: {
    marginTop: 20, backgroundColor: '#FF4500',
    paddingHorizontal: 28, paddingVertical: 14, borderRadius: 14,
  },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
