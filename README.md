# 🔥 FuelLog

AI-счётчик калорий для атлетов СНГ.

## Структура проекта

```
fuellog/
├── app/          ← Expo (React Native, iOS + Android)
├── backend/      ← FastAPI (Python, API сервер)
└── landing/      ← HTML лендинг (Vercel)
```

## Запуск

### Мобильное приложение
```bash
cd app
npm install
npm run ios       # iOS
npm run android   # Android
```

### Бэкенд
```bash
cd backend
cp .env.example .env   # заполни ключи
pip install -r requirements.txt
uvicorn main:app --reload
```
API будет доступен на http://localhost:8000  
Документация: http://localhost:8000/docs

### Лендинг
Открой `landing/index.html` в браузере или задеплой на Vercel.

## Стек

| Слой | Технология |
|------|-----------|
| Мобилка | Expo SDK 52, React Native, TypeScript |
| Навигация | Expo Router v4 |
| Стили | NativeWind v4 (Tailwind) |
| Стейт | Zustand + React Query |
| Бэкенд | FastAPI (Python 3.14) |
| БД | Supabase (PostgreSQL + pgvector) |
| AI | GPT-4o Vision + Whisper |
| Деплой | Railway (бэкенд) · Vercel (лендинг) · EAS (мобилка) |
