import { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useUserStore } from '../../src/store/user';

const GOALS = [
  { key: 'bulk', label: '📈 Набор массы', sub: 'Хочу стать больше' },
  { key: 'cut', label: '📉 Сушка', sub: 'Хочу стать рельефнее' },
  { key: 'maintain', label: '⚖️ Поддержание', sub: 'Держу форму' },
];

const ACTIVITY = [
  { key: 'low', label: '🪑 Низкая', sub: '1-2 тренировки в неделю' },
  { key: 'moderate', label: '🚶 Средняя', sub: '3-4 тренировки' },
  { key: 'high', label: '🏋️ Высокая', sub: '5-6 тренировок' },
  { key: 'very_high', label: '🔥 Очень высокая', sub: '2 раза в день' },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [goal, setGoal] = useState('');
  const [activity, setActivity] = useState('');
  const { setProfile } = useUserStore();

  function finish() {
    const w = parseFloat(weight) || 80;
    const protein = Math.round(w * 2.0);
    const cal = Math.round(w * (goal === 'bulk' ? 35 : goal === 'cut' ? 28 : 32));
    setProfile({
      id: 'local',
      weightKg: w,
      heightCm: parseInt(height) || 175,
      age: parseInt(age) || 25,
      goal: goal as any || 'maintain',
      proteinTargetG: protein,
      calorieTarget: cal,
    });
    router.replace('/(tabs)');
  }

  const steps = [
    // Шаг 0 — приветствие
    <View style={s.step} key="welcome">
      <Text style={s.emoji}>🔥</Text>
      <Text style={s.h1}>Добро пожаловать{'\n'}в FuelLog</Text>
      <Text style={s.desc}>AI-счётчик калорий для атлетов. Настроим твои нормы за 1 минуту.</Text>
      <TouchableOpacity style={s.btn} onPress={() => setStep(1)}>
        <Text style={s.btnText}>Начать →</Text>
      </TouchableOpacity>
    </View>,

    // Шаг 1 — параметры тела
    <View style={s.step} key="body">
      <Text style={s.stepNum}>1 / 3</Text>
      <Text style={s.h2}>Параметры тела</Text>
      <Input label="Вес (кг)" value={weight} onChange={setWeight} placeholder="80" />
      <Input label="Рост (см)" value={height} onChange={setHeight} placeholder="175" />
      <Input label="Возраст" value={age} onChange={setAge} placeholder="25" />
      <TouchableOpacity style={[s.btn, !weight && s.btnDisabled]} onPress={() => weight && setStep(2)}>
        <Text style={s.btnText}>Далее →</Text>
      </TouchableOpacity>
    </View>,

    // Шаг 2 — цель
    <View style={s.step} key="goal">
      <Text style={s.stepNum}>2 / 3</Text>
      <Text style={s.h2}>Твоя цель</Text>
      {GOALS.map(g => (
        <TouchableOpacity
          key={g.key}
          style={[s.option, goal === g.key && s.optionActive]}
          onPress={() => setGoal(g.key)}
        >
          <Text style={s.optionTitle}>{g.label}</Text>
          <Text style={s.optionSub}>{g.sub}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={[s.btn, !goal && s.btnDisabled]} onPress={() => goal && setStep(3)}>
        <Text style={s.btnText}>Далее →</Text>
      </TouchableOpacity>
    </View>,

    // Шаг 3 — активность
    <View style={s.step} key="activity">
      <Text style={s.stepNum}>3 / 3</Text>
      <Text style={s.h2}>Уровень активности</Text>
      {ACTIVITY.map(a => (
        <TouchableOpacity
          key={a.key}
          style={[s.option, activity === a.key && s.optionActive]}
          onPress={() => setActivity(a.key)}
        >
          <Text style={s.optionTitle}>{a.label}</Text>
          <Text style={s.optionSub}>{a.sub}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={[s.btn, !activity && s.btnDisabled]} onPress={() => activity && finish()}>
        <Text style={s.btnText}>Готово 🚀</Text>
      </TouchableOpacity>
    </View>,
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0A0A0A' }} contentContainerStyle={{ flexGrow: 1 }}>
      {steps[step]}
    </ScrollView>
  );
}

function Input({ label, value, onChange, placeholder }: any) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ color: '#888', fontSize: 13, marginBottom: 8 }}>{label}</Text>
      <TextInput
        style={s.input} value={value} onChangeText={onChange}
        placeholder={placeholder} placeholderTextColor="#333"
        keyboardType="numeric" selectionColor="#FF4500"
      />
    </View>
  );
}

const s = StyleSheet.create({
  step: { flex: 1, padding: 28, paddingTop: 80, justifyContent: 'center' },
  stepNum: { color: '#FF4500', fontSize: 13, fontWeight: '700', marginBottom: 12 },
  emoji: { fontSize: 64, textAlign: 'center', marginBottom: 24 },
  h1: { color: '#fff', fontSize: 32, fontWeight: '900', textAlign: 'center', lineHeight: 40, marginBottom: 16 },
  h2: { color: '#fff', fontSize: 24, fontWeight: '900', marginBottom: 24 },
  desc: { color: '#666', fontSize: 15, textAlign: 'center', lineHeight: 22, marginBottom: 40 },
  input: {
    backgroundColor: '#141414', borderRadius: 14, padding: 16,
    color: '#fff', fontSize: 16, borderWidth: 1, borderColor: '#1E1E1E',
  },
  option: {
    backgroundColor: '#141414', borderRadius: 16, padding: 18,
    borderWidth: 1, borderColor: '#1E1E1E', marginBottom: 10,
  },
  optionActive: { borderColor: '#FF4500', backgroundColor: '#FF450010' },
  optionTitle: { color: '#fff', fontSize: 15, fontWeight: '700' },
  optionSub: { color: '#666', fontSize: 13, marginTop: 3 },
  btn: {
    backgroundColor: '#FF4500', borderRadius: 16,
    padding: 18, alignItems: 'center', marginTop: 24,
  },
  btnDisabled: { opacity: 0.3 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
