import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useDiaryStore } from '../../src/store/diary';
import { useUserStore } from '../../src/store/user';

function Ring({ value, max, label, color, unit }: { value: number; max: number; label: string; color: string; unit: string }) {
  const pct = Math.min(Math.round((value / (max || 1)) * 100), 100);
  return (
    <View style={{ alignItems: 'center', flex: 1 }}>
      <View style={{
        width: 110, height: 110, borderRadius: 55,
        borderWidth: 8, borderColor: color,
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#141414',
        shadowColor: color, shadowOpacity: 0.4, shadowRadius: 12,
      }}>
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: '900' }}>{pct}%</Text>
        <Text style={{ color, fontSize: 10, fontWeight: '700', marginTop: 2 }}>{unit}</Text>
      </View>
      <Text style={{ color: '#888', fontSize: 11, marginTop: 10 }}>{label}</Text>
      <Text style={{ color: '#fff', fontSize: 13, fontWeight: '700', marginTop: 2 }}>{value} / {max}</Text>
    </View>
  );
}

function MacroBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min((value / (max || 1)) * 100, 100);
  return (
    <View style={{ marginBottom: 14 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
        <Text style={{ color: '#aaa', fontSize: 13 }}>{label}</Text>
        <Text style={{ color: '#fff', fontSize: 13, fontWeight: '700' }}>{value} г</Text>
      </View>
      <View style={{ height: 6, backgroundColor: '#1E1E1E', borderRadius: 3 }}>
        <View style={{ height: 6, width: `${pct}%` as any, backgroundColor: color, borderRadius: 3 }} />
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const { todayCalories, todayProteinG, todayFatG, todayCarbsG } = useDiaryStore();
  const { profile } = useUserStore();
  const router = useRouter();

  const calorieTarget = profile?.calorieTarget ?? 2500;
  const proteinTarget = profile?.proteinTargetG ?? 180;
  const fatTarget = Math.round((calorieTarget * 0.28) / 9);
  const carbsTarget = Math.round((calorieTarget * 0.42) / 4);

  const dateStr = new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0A0A0A' }} contentContainerStyle={{ paddingBottom: 40 }}>

      {/* Header */}
      <View style={{ paddingHorizontal: 24, paddingTop: 60, paddingBottom: 24 }}>
        <Text style={{ color: '#FF4500', fontSize: 28, fontWeight: '900', letterSpacing: -0.5 }}>🔥 FuelLog</Text>
        <Text style={{ color: '#555', fontSize: 13, marginTop: 4, textTransform: 'capitalize' }}>{dateStr}</Text>
      </View>

      {/* Кольца */}
      <View style={{
        marginHorizontal: 20, backgroundColor: '#141414',
        borderRadius: 24, padding: 28,
        borderWidth: 1, borderColor: '#1E1E1E',
        flexDirection: 'row',
      }}>
        <Ring value={todayCalories} max={calorieTarget} label="Калории" color="#FF4500" unit="ккал" />
        <Ring value={todayProteinG} max={proteinTarget} label="Белок" color="#22C55E" unit="г" />
      </View>

      {/* Макронутриенты */}
      <View style={{
        marginHorizontal: 20, marginTop: 16,
        backgroundColor: '#141414', borderRadius: 24,
        padding: 24, borderWidth: 1, borderColor: '#1E1E1E',
      }}>
        <Text style={{ color: '#fff', fontSize: 15, fontWeight: '800', marginBottom: 18 }}>Макронутриенты</Text>
        <MacroBar label="Белки" value={todayProteinG} max={proteinTarget} color="#22C55E" />
        <MacroBar label="Жиры" value={todayFatG} max={fatTarget} color="#F59E0B" />
        <MacroBar label="Углеводы" value={todayCarbsG} max={carbsTarget} color="#3B82F6" />
      </View>

      {/* CTA */}
      {todayCalories === 0 && (
        <View style={{
          marginHorizontal: 20, marginTop: 16,
          backgroundColor: '#141414', borderRadius: 24,
          padding: 28, alignItems: 'center',
          borderWidth: 1, borderColor: '#FF450033',
        }}>
          <Text style={{ fontSize: 44, marginBottom: 12 }}>📸</Text>
          <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800', marginBottom: 8 }}>Добавь первый приём</Text>
          <Text style={{ color: '#666', fontSize: 13, textAlign: 'center', lineHeight: 20 }}>
            Сфотографируй еду — AI определит КБЖУ за 3 секунды
          </Text>
          <TouchableOpacity
            style={{ marginTop: 20, backgroundColor: '#FF4500', paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14 }}
            onPress={() => router.push('/(tabs)/scan')}
          >
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15 }}>Добавить еду</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Инфо */}
      <View style={{ marginHorizontal: 20, marginTop: 16, flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1, backgroundColor: '#141414', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#1E1E1E' }}>
          <Text style={{ fontSize: 24 }}>💪</Text>
          <Text style={{ color: '#fff', fontSize: 13, fontWeight: '700', marginTop: 8 }}>Норма белка</Text>
          <Text style={{ color: '#22C55E', fontSize: 20, fontWeight: '900', marginTop: 4 }}>{proteinTarget}г</Text>
          <Text style={{ color: '#555', fontSize: 11, marginTop: 2 }}>2.0г/кг тела</Text>
        </View>
        <View style={{ flex: 1, backgroundColor: '#141414', borderRadius: 20, padding: 18, borderWidth: 1, borderColor: '#1E1E1E' }}>
          <Text style={{ fontSize: 24 }}>🔥</Text>
          <Text style={{ color: '#fff', fontSize: 13, fontWeight: '700', marginTop: 8 }}>Калории</Text>
          <Text style={{ color: '#FF4500', fontSize: 20, fontWeight: '900', marginTop: 4 }}>{calorieTarget}</Text>
          <Text style={{ color: '#555', fontSize: 11, marginTop: 2 }}>цель на день</Text>
        </View>
      </View>

    </ScrollView>
  );
}
