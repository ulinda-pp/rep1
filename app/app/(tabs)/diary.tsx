import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useDiaryStore } from '../../src/store/diary';
import { useUserStore } from '../../src/store/user';

const MEALS = [
  { key: 'breakfast', label: 'Завтрак', icon: '🌅' },
  { key: 'lunch', label: 'Обед', icon: '☀️' },
  { key: 'dinner', label: 'Ужин', icon: '🌙' },
  { key: 'snack', label: 'Перекус', icon: '🍎' },
];

export default function DiaryScreen() {
  const { entries, removeEntry, todayCalories, todayProteinG, todayFatG, todayCarbsG } = useDiaryStore();
  const { profile } = useUserStore();
  const router = useRouter();

  const calorieTarget = profile?.calorieTarget ?? 2500;
  const proteinTarget = profile?.proteinTargetG ?? 180;

  const today = new Date().toDateString();
  const todayEntries = entries.filter(e => new Date(e.loggedAt).toDateString() === today);

  const grouped = MEALS.map(m => ({
    ...m,
    items: todayEntries.filter(e => e.mealType === m.key),
  }));

  function confirmRemove(id: string, name: string) {
    Alert.alert('Удалить?', name, [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Удалить', style: 'destructive', onPress: () => removeEntry(id) },
    ]);
  }

  const calPct = Math.min(Math.round((todayCalories / (calorieTarget || 1)) * 100), 100);
  const protPct = Math.min(Math.round((todayProteinG / (proteinTarget || 1)) * 100), 100);

  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={s.title}>Дневник</Text>
      <Text style={s.date}>{new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}</Text>

      {/* Итог дня */}
      <View style={s.summary}>
        <StatCol value={todayCalories} target={calorieTarget} label="ккал" color="#FF4500" pct={calPct} />
        <View style={s.divider} />
        <StatCol value={todayProteinG} target={proteinTarget} label="г белка" color="#22C55E" pct={protPct} />
        <View style={s.divider} />
        <View style={s.summaryItem}>
          <Text style={[s.summaryVal, { color: '#F59E0B', fontSize: 20 }]}>{todayFatG}г</Text>
          <Text style={s.summaryLabel}>жиры</Text>
        </View>
        <View style={s.divider} />
        <View style={s.summaryItem}>
          <Text style={[s.summaryVal, { color: '#3B82F6', fontSize: 20 }]}>{todayCarbsG}г</Text>
          <Text style={s.summaryLabel}>углев.</Text>
        </View>
      </View>

      {/* Приёмы пищи */}
      {grouped.map(meal => (
        <View key={meal.key} style={s.mealSection}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <Text style={s.mealHeader}>{meal.icon} {meal.label}</Text>
            {meal.items.length > 0 && (
              <Text style={{ color: '#444', fontSize: 12 }}>
                {meal.items.reduce((s, e) => s + e.calories, 0)} ккал
              </Text>
            )}
          </View>
          {meal.items.length === 0 ? (
            <TouchableOpacity style={s.emptyMeal} onPress={() => router.push('/(tabs)/scan')}>
              <Text style={s.emptyText}>+ Добавить блюдо</Text>
            </TouchableOpacity>
          ) : (
            meal.items.map(entry => (
              <TouchableOpacity
                key={entry.id}
                style={s.entryCard}
                onLongPress={() => confirmRemove(entry.id, entry.foodName)}
                activeOpacity={0.7}
              >
                <View style={{ flex: 1 }}>
                  <Text style={s.entryName}>{entry.foodName}</Text>
                  <Text style={s.entrySub}>
                    {entry.amountG}г · {entry.proteinG}г белка · {entry.fatG}г жиров · {entry.carbsG}г углев.
                  </Text>
                </View>
                <Text style={s.entryCalories}>{entry.calories} ккал</Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      ))}

      {todayEntries.length === 0 && (
        <View style={{ alignItems: 'center', marginTop: 20 }}>
          <Text style={{ color: '#333', fontSize: 13 }}>Удерживай запись для удаления</Text>
        </View>
      )}
    </ScrollView>
  );
}

function StatCol({ value, target, label, color, pct }: { value: number; target: number; label: string; color: string; pct: number }) {
  return (
    <View style={s.summaryItem}>
      <Text style={[s.summaryVal, { color }]}>{value}</Text>
      <Text style={[s.summaryLabel, { color: '#444' }]}>из {target}</Text>
      <Text style={s.summaryLabel}>{label}</Text>
      <View style={{ height: 3, width: 48, backgroundColor: '#1E1E1E', borderRadius: 2, marginTop: 6 }}>
        <View style={{ height: 3, width: `${pct}%` as any, backgroundColor: color, borderRadius: 2 }} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A', paddingHorizontal: 20, paddingTop: 64 },
  title: { color: '#fff', fontSize: 26, fontWeight: '900' },
  date: { color: '#555', fontSize: 13, marginTop: 4, marginBottom: 20, textTransform: 'capitalize' },
  summary: {
    backgroundColor: '#141414', borderRadius: 20,
    padding: 20, flexDirection: 'row',
    borderWidth: 1, borderColor: '#1E1E1E', marginBottom: 24,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryVal: { fontSize: 22, fontWeight: '900' },
  summaryLabel: { color: '#555', fontSize: 11, marginTop: 1 },
  divider: { width: 1, backgroundColor: '#1E1E1E', marginHorizontal: 6 },
  mealSection: { marginBottom: 20 },
  mealHeader: { color: '#888', fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  emptyMeal: {
    backgroundColor: '#141414', borderRadius: 16,
    padding: 16, borderWidth: 1, borderColor: '#1E1E1E',
    borderStyle: 'dashed', alignItems: 'center',
  },
  emptyText: { color: '#444', fontSize: 13 },
  entryCard: {
    backgroundColor: '#141414', borderRadius: 16,
    padding: 16, flexDirection: 'row',
    alignItems: 'center', borderWidth: 1,
    borderColor: '#1E1E1E', marginBottom: 8,
  },
  entryName: { color: '#fff', fontSize: 14, fontWeight: '700' },
  entrySub: { color: '#555', fontSize: 11, marginTop: 3 },
  entryCalories: { color: '#FF4500', fontSize: 15, fontWeight: '800' },
});
