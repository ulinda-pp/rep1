const API = process.env.EXPO_PUBLIC_API_URL ?? 'https://fuellog-backend-production.up.railway.app';

export async function searchFoods(q: string) {
  const res = await fetch(`${API}/api/v1/foods/search?q=${encodeURIComponent(q)}`);
  const data = await res.json();
  return data.results as Food[];
}

export async function analyzePhoto(uri: string) {
  const form = new FormData();
  form.append('file', { uri, name: 'photo.jpg', type: 'image/jpeg' } as any);
  const res = await fetch(`${API}/api/v1/ai/analyze-photo`, { method: 'POST', body: form });
  return res.json();
}

export interface Food {
  id: string;
  name_ru: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}
