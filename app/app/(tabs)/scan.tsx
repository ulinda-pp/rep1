import { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList, StyleSheet, ActivityIndicator, Alert, Modal, Pressable } from 'react-native';
import { searchFoods, analyzePhoto, Food } from '../../src/shared/api/backend';
import { useDiaryStore, DiaryEntry } from '../../src/store/diary';

type Mode = 'menu' | 'search' | 'photo';
type MealType = DiaryEntry['mealType'];

const MEALS: { key: MealType; label: string; icon: string }[] = [
  { key: 'breakfast', label: 'Завтрак', icon: '🌅' },
  { key: 'lunch', label: 'Обед', icon: '☀️' },
  { key: 'dinner', label: 'Ужин', icon: '🌙' },
  { key: 'snack', label: 'Перекус', icon: '🍎' },
];

function MealPicker({ selected, onChange }: { selected: MealType; onChange: (m: MealType) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
      {MEALS.map(m => (
        <TouchableOpacity
          key={m.key}
          onPress={() => onChange(m.key)}
          style={[pick.btn, selected === m.key && pick.btnActive]}
        >
          <Text style={{ fontSize: 14 }}>{m.icon}</Text>
          <Text style={[pick.label, selected === m.key && pick.labelActive]}>{m.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const pick = StyleSheet.create({
  btn: {
    flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 12,
    backgroundColor: '#141414', borderWidth: 1, borderColor: '#1E1E1E',
  },
  btnActive: { borderColor: '#FF4500', backgroundColor: '#FF450015' },
  label: { color: '#555', fontSize: 10, marginTop: 2 },
  labelActive: { color: '#FF4500' },
});

export default function ScanScreen() {
  const [mode, setMode] = useState<Mode>('menu');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Food[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [mealType, setMealType] = useState<MealType>('lunch');
  const { addEntry } = useDiaryStore();

  async function doSearch(q: string) {
    setQuery(q);
    if (q.length < 2) { setResults([]); return; }
    setLoading(true);
    try {
      const data = await searchFoods(q);
      setResults(data);
    } catch {
      setResults([]);
    } finally { setLoading(false); }
  }

  function addFood(food: Food, amount = 100) {
    addEntry({
      id: Date.now().toString(),
      foodName: food.name_ru,
      amountG: amount,
      mealType,
      calories: Math.round(food.calories * amount / 100),
      proteinG: Math.round(food.protein * amount / 100),
      fatG: Math.round(food.fat * amount / 100),
      carbsG: Math.round(food.carbs * amount / 100),
      loggedAt: new Date().toISOString(),
    });
    Alert.alert('✅ Добавлено', `${food.name_ru} (${amount}г) → ${MEALS.find(m => m.key === mealType)?.label}`);
    setMode('menu');
    setQuery('');
    setResults([]);
  }

  async function doPhotoAnalysis() {
    setLoading(true);
    setAiResult(null);
    try {
      const result = await analyzePhoto('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400');
      setAiResult(result);
    } catch {
      Alert.alert('Ошибка', 'Не удалось проанализировать фото');
    } finally { setLoading(false); }
  }

  function addAiFood() {
    addEntry({
      id: Date.now().toString(),
      foodName: aiResult.food_name,
      amountG: aiResult.amount_g,
      mealType,
      calories: aiResult.calories,
      proteinG: aiResult.protein_g,
      fatG: aiResult.fat_g,
      carbsG: aiResult.carbs_g,
      loggedAt: new Date().toISOString(),
    });
    Alert.alert('✅ Добавлено', `${aiResult.food_name} → ${MEALS.find(m => m.key === mealType)?.label}`);
    setMode('menu');
    setAiResult(null);
  }

  if (mode === 'search') return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => { setMode('menu'); setQuery(''); setResults([]); }} style={s.back}>
        <Text style={s.backText}>← Назад</Text>
      </TouchableOpacity>
      <Text style={s.title}>Поиск блюд</Text>
      <MealPicker selected={mealType} onChange={setMealType} />
      <TextInput
        style={s.input} value={query} onChangeText={doSearch}
        placeholder="Введи название..." placeholderTextColor="#333"
        autoFocus selectionColor="#FF4500"
      />
      {loading && <ActivityIndicator color="#FF4500" style={{ marginTop: 20 }} />}
      <FlatList
        data={results}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={s.resultCard} onPress={() => addFood(item)}>
            <View style={{ flex: 1 }}>
              <Text style={s.resultName}>{item.name_ru}</Text>
              <Text style={s.resultSub}>{item.protein}г белка · {item.fat}г жиров · {item.carbs}г углев · {item.calories} ккал / 100г</Text>
            </View>
            <Text style={s.addBtn}>+</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={query.length > 1 && !loading ? (
          <Text style={s.empty}>Ничего не найдено</Text>
        ) : null}
      />
    </View>
  );

  if (mode === 'photo') return (
    <View style={s.container}>
      <TouchableOpacity onPress={() => { setMode('menu'); setAiResult(null); }} style={s.back}>
        <Text style={s.backText}>← Назад</Text>
      </TouchableOpacity>
      <Text style={s.title}>Фото-анализ</Text>
      <Text style={s.sub}>AI определит блюдо и посчитает КБЖУ</Text>

      {!aiResult ? (
        <>
          <MealPicker selected={mealType} onChange={setMealType} />
          <TouchableOpacity style={s.photoBtn} onPress={doPhotoAnalysis} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" size="large" /> : (
              <>
                <Text style={{ fontSize: 56, marginBottom: 16 }}>📸</Text>
                <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>Нажми для анализа</Text>
                <Text style={{ color: '#FF4500', fontSize: 12, marginTop: 6 }}>(демо-режим)</Text>
              </>
            )}
          </TouchableOpacity>
        </>
      ) : (
        <View style={s.aiCard}>
          <Text style={s.aiName}>{aiResult.food_name}</Text>
          <View style={s.aiStats}>
            <Stat label="Калории" value={aiResult.calories} unit="ккал" color="#FF4500" />
            <Stat label="Белок" value={aiResult.protein_g} unit="г" color="#22C55E" />
            <Stat label="Жиры" value={aiResult.fat_g} unit="г" color="#F59E0B" />
            <Stat label="Углеводы" value={aiResult.carbs_g} unit="г" color="#3B82F6" />
          </View>
          <Text style={s.confidence}>Уверенность: {Math.round(aiResult.confidence * 100)}%</Text>
          <MealPicker selected={mealType} onChange={setMealType} />
          <TouchableOpacity style={s.btn} onPress={addAiFood}>
            <Text style={s.btnText}>Добавить в дневник</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <View style={s.container}>
      <Text style={s.title}>Добавить еду</Text>
      <Text style={s.sub}>AI посчитает КБЖУ автоматически</Text>
      <View style={s.grid}>
        {[
          { icon: '📸', title: 'Фото', sub: 'GPT-4o распознает блюдо', color: '#FF4500', action: () => setMode('photo') },
          { icon: '🎙️', title: 'Голос', sub: 'Скажи что съел', color: '#8B5CF6', action: () => Alert.alert('Скоро', 'Голосовой ввод будет доступен в следующей версии') },
          { icon: '🔍', title: 'Поиск', sub: 'По базе СНГ-блюд', color: '#3B82F6', action: () => setMode('search') },
          { icon: '📊', title: 'Штрих-код', sub: 'Сканируй упаковку', color: '#F59E0B', action: () => Alert.alert('Скоро', 'Сканер штрих-кодов в следующей версии') },
        ].map(o => (
          <TouchableOpacity key={o.title} style={s.card} onPress={o.action} activeOpacity={0.7}>
            <View style={[s.iconWrap, { backgroundColor: o.color + '18', borderColor: o.color + '40' }]}>
              <Text style={{ fontSize: 28 }}>{o.icon}</Text>
            </View>
            <Text style={s.cardTitle}>{o.title}</Text>
            <Text style={s.cardSub}>{o.sub}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function Stat({ label, value, unit, color }: any) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ color, fontSize: 20, fontWeight: '900' }}>{value}</Text>
      <Text style={{ color: '#888', fontSize: 10, marginTop: 2 }}>{unit}</Text>
      <Text style={{ color: '#555', fontSize: 10 }}>{label}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A', paddingHorizontal: 20, paddingTop: 64 },
  back: { marginBottom: 20 },
  backText: { color: '#FF4500', fontSize: 15, fontWeight: '700' },
  title: { color: '#fff', fontSize: 26, fontWeight: '900', letterSpacing: -0.5 },
  sub: { color: '#555', fontSize: 14, marginTop: 6, marginBottom: 20 },
  input: {
    backgroundColor: '#141414', borderRadius: 14, padding: 16,
    color: '#fff', fontSize: 16, borderWidth: 1, borderColor: '#1E1E1E', marginBottom: 16,
  },
  resultCard: {
    backgroundColor: '#141414', borderRadius: 16, padding: 16,
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: '#1E1E1E', marginBottom: 8,
  },
  resultName: { color: '#fff', fontSize: 14, fontWeight: '700' },
  resultSub: { color: '#555', fontSize: 11, marginTop: 3 },
  addBtn: { color: '#FF4500', fontSize: 28, fontWeight: '300', paddingLeft: 12 },
  empty: { color: '#444', textAlign: 'center', marginTop: 40, fontSize: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: {
    width: '47.5%', backgroundColor: '#141414',
    borderRadius: 22, padding: 22,
    borderWidth: 1, borderColor: '#1E1E1E',
  },
  iconWrap: {
    width: 56, height: 56, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, marginBottom: 14,
  },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
  cardSub: { color: '#666', fontSize: 12, marginTop: 4, lineHeight: 16 },
  photoBtn: {
    flex: 1, backgroundColor: '#141414', borderRadius: 24,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#FF450044', borderStyle: 'dashed',
    marginTop: 8,
  },
  aiCard: {
    backgroundColor: '#141414', borderRadius: 24,
    padding: 28, borderWidth: 1, borderColor: '#FF450033', marginTop: 16,
  },
  aiName: { color: '#fff', fontSize: 20, fontWeight: '900', marginBottom: 20, textAlign: 'center' },
  aiStats: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  confidence: { color: '#444', fontSize: 12, textAlign: 'center', marginBottom: 20 },
  btn: { backgroundColor: '#FF4500', borderRadius: 14, padding: 16, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 15, fontWeight: '800' },
});
