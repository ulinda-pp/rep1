# SEO-отчёт FuelLog — Лендинг

**Дата:** 2026-05-08  
**Агент:** Mkt-4 (ASO/SEO Specialist)

---

## 1. Анализ текущего SEO лендинга

### ✅ Что хорошо

| Элемент | Статус | Примечание |
|---|---|---|
| `<title>` | ✅ | «FuelLog — AI-счётчик калорий для атлетов СНГ» — содержит ключевое слово |
| `<meta description>` | ✅ | Есть, 130 символов, содержит УТП |
| Open Graph теги | ✅ | og:title, og:description, og:image, og:image:width/height |
| Twitter Card | ✅ | summary_large_image — правильный формат |
| `lang="ru"` на html | ✅ | Правильно указан язык страницы |
| `loading="lazy"` на img | ✅ | Есть на изображениях отзывов |
| Семантические заголовки h1/h2 | ✅ | Иерархия соблюдена |
| scroll-behavior: smooth | ✅ | UX-сигнал для поисковиков |
| Структура контента | ✅ | Полный лендинг: hero → features → how → stats → reviews → pricing → faq → cta |
| Внутренние якорные ссылки | ✅ | #features, #how, #pricing — навигация |
| alt на изображениях | ✅ | alt="Алексей К." и др. |

### ⚠️ Что нужно улучшить

| Проблема | Приоритет | Рекомендация |
|---|---|---|
| Нет реального домена в мета-тегах | 🔴 Высокий | og:url и canonical пока не заданы |
| Нет `<link rel="canonical">` | 🔴 Высокий | Добавить `<link rel="canonical" href="https://fuellog.app/"/>` |
| Нет schema.org разметки | 🔴 Высокий | Добавить JSON-LD (см. раздел 4) |
| Нет Google Analytics | 🔴 Высокий | Нет отслеживания трафика (см. раздел 3) |
| og:url не задан | 🟡 Средний | Добавить `<meta property="og:url" content="https://fuellog.app/"/>` |
| Нет FAQ schema (FAQ Page) | 🟡 Средний | Разметить FAQ-секцию для rich snippets |
| Изображения с Unsplash (внешний CDN) | 🟡 Средний | Перенести на собственный домен для стабильности |
| Нет sitemap в `<head>` (только robots.txt) | 🟢 Низкий | robots.txt достаточно, но можно добавить ссылку и в GSC |
| Нет meta keywords | 🟢 Низкий | Для Apple App Store нужны отдельно (см. раздел 6), для Google не важны |
| Нет hreflang для других языков СНГ | 🟢 Низкий | Если будет казахская/украинская версия — добавить |

---

## 2. ТОП-20 ключевых слов

> Частотность и конкуренция — оценочные данные на основе ниши фитнес-приложений СНГ-рынка.

| # | Ключевое слово (RU) | English equivalent | Частотность* | Конкуренция |
|---|---|---|---|---|
| 1 | счётчик калорий | calorie counter app | 🔥🔥🔥 Высокая | 🔴 Высокая |
| 2 | подсчёт калорий | calorie tracking | 🔥🔥🔥 Высокая | 🔴 Высокая |
| 3 | дневник питания | food diary app | 🔥🔥🔥 Высокая | 🔴 Высокая |
| 4 | КБЖУ | macros tracker | 🔥🔥 Средняя | 🟡 Средняя |
| 5 | приложение для похудения | weight loss app | 🔥🔥🔥 Высокая | 🔴 Высокая |
| 6 | считать калории фото | photo calorie counter | 🔥🔥 Средняя | 🟢 Низкая |
| 7 | AI счётчик калорий | AI calorie counter | 🔥 Низкая | 🟢 Низкая |
| 8 | GPT-4 подсчёт калорий | GPT calorie app | 🔥 Низкая | 🟢 Низкая |
| 9 | калории борщ | calories borscht | 🔥 Низкая | 🟢 Низкая |
| 10 | калории гречка | buckwheat calories | 🔥 Низкая | 🟢 Низкая |
| 11 | приложение для атлетов питание | athlete nutrition app | 🔥🔥 Средняя | 🟡 Средняя |
| 12 | белки жиры углеводы приложение | protein fat carbs app | 🔥🔥 Средняя | 🟡 Средняя |
| 13 | фото еды калории | food photo calories | 🔥🔥 Средняя | 🟢 Низкая |
| 14 | MyFitnessPal альтернатива | MyFitnessPal alternative | 🔥🔥 Средняя | 🟡 Средняя |
| 15 | счётчик белка спортсмен | protein tracker athlete | 🔥 Низкая | 🟢 Низкая |
| 16 | питание для набора массы | mass gain nutrition | 🔥🔥 Средняя | 🟡 Средняя |
| 17 | питание на сушке | cutting diet tracker | 🔥🔥 Средняя | 🟡 Средняя |
| 18 | русская еда калории приложение | Russian food calorie app | 🔥 Низкая | 🟢 Низкая |
| 19 | голосовой ввод калорий | voice food logging | 🔥 Низкая | 🟢 Низкая |
| 20 | нормы КБЖУ для спортсменов | macros for athletes | 🔥 Низкая | 🟢 Низкая |

**Стратегия:** Высококонкурентные (#1–5) — долгосрочная цель. Начинать с низкоконкурентных (#6–10, #13, #18–20) — быстрые позиции за 2–4 месяца.

---

## 3. Подключение Google Analytics 4 — пошаговая инструкция

### Шаг 1 — Создать аккаунт GA4

1. Открой [analytics.google.com](https://analytics.google.com)
2. Нажми **«Создать аккаунт»** → введи название: `FuelLog`
3. Создай **Ресурс** → название: `FuelLog Landing`, часовой пояс: Москва/Алматы
4. Выбери **Web** как тип потока данных
5. Введи URL: `https://fuellog.app`, название потока: `FuelLog Landing`
6. Скопируй **Measurement ID** (формат: `G-XXXXXXXXXX`)

### Шаг 2 — Добавить тег на лендинг

Вставь **сразу после `<head>`** в `index.html`:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

> Замени `G-XXXXXXXXXX` на свой реальный Measurement ID.

### Шаг 3 — Настроить события (Events)

Добавь отслеживание формы — найди функцию `submitEmail` в `index.html` и добавь строку:

```javascript
function submitEmail(e, inputId, btnId) {
  e.preventDefault();
  // Отправка события в GA4
  gtag('event', 'early_access_signup', {
    'event_category': 'lead',
    'event_label': inputId === 'hero-email' ? 'hero_form' : 'cta_form',
    'value': 1
  });
  // ...остальной код без изменений
}
```

### Шаг 4 — Связать с Google Search Console

1. Открой GA4 → **Настройки** → **Связанные продукты**
2. Нажми **Search Console** → **Связать**
3. Выбери свой ресурс в GSC

### Шаг 5 — Проверить работу

1. Открой лендинг в браузере
2. В GA4 открой **Отчёты → Realtime**
3. Должен появиться 1 активный пользователь

---

## 4. JSON-LD schema.org — SoftwareApplication

Вставь **перед закрывающим `</head>`** в `index.html`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "FuelLog",
  "description": "AI-счётчик калорий для атлетов СНГ. Сфотографируй еду — GPT-4o за 3 секунды считает КБЖУ. 500+ блюд СНГ-кухни включая борщ, гречку, манты, лагман.",
  "url": "https://fuellog.app",
  "applicationCategory": "HealthApplication",
  "applicationSubCategory": "FitnessApplication",
  "operatingSystem": "iOS, Android",
  "offers": [
    {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "name": "Бесплатный план"
    },
    {
      "@type": "Offer",
      "price": "6.99",
      "priceCurrency": "USD",
      "name": "Pro план",
      "billingIncrement": "P1M"
    }
  ],
  "featureList": [
    "Фото-анализ еды с AI (GPT-4o Vision)",
    "База 500+ блюд СНГ-кухни",
    "Подсчёт КБЖУ за 3 секунды",
    "Голосовой ввод",
    "Сканер штрих-кодов",
    "Дневник питания",
    "Умные нормы КБЖУ"
  ],
  "inLanguage": "ru",
  "audience": {
    "@type": "Audience",
    "audienceType": "Спортсмены, атлеты, любители фитнеса из стран СНГ"
  },
  "publisher": {
    "@type": "Organization",
    "name": "FuelLog",
    "url": "https://fuellog.app",
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "buv26buv@gmail.com",
      "contactType": "customer service"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "ratingCount": "3",
    "bestRating": "5",
    "worstRating": "1"
  },
  "screenshot": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=630&fit=crop"
}
</script>
```

**Дополнительно — FAQ schema** для секции «Часто спрашивают»:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Как работает распознавание фото?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Фото отправляется в GPT-4o Vision — самую продвинутую модель OpenAI. Она определяет блюдо, оценивает размер порции и рассчитывает КБЖУ. Точность — от 85% для простых блюд до 95% для типичных порций."
      }
    },
    {
      "@type": "Question",
      "name": "Насколько точно считает КБЖУ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Для домашней еды точность ±10–15%. Для блюд из базы данных — ±5%. Систематический учёт важнее идеальной точности одного приёма."
      }
    },
    {
      "@type": "Question",
      "name": "Приложение бесплатное?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Да — базовая версия бесплатна навсегда: поиск по базе блюд, дневник питания, до 5 записей в день. Pro-версия за $6.99/мес открывает безлимит, фото-анализ AI, голос и штрих-код."
      }
    },
    {
      "@type": "Question",
      "name": "Когда появится в App Store?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Планируем выход в App Store и Google Play в ближайшие месяцы. Ранним пользователям — 3 месяца Pro бесплатно."
      }
    },
    {
      "@type": "Question",
      "name": "Есть ли версия для Android?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Да — приложение на React Native выйдет одновременно на iOS и Android."
      }
    }
  ]
}
</script>
```

---

## 5. Чеклист Core Web Vitals

### LCP (Largest Contentful Paint) — цель: < 2.5 сек
- [ ] Оптимизировать изображения отзывов (сейчас Unsplash, ~200–300 KB каждое)
- [ ] Добавить `fetchpriority="high"` на главное изображение hero
- [ ] Проверить, что шрифты загружаются без блокировки: добавить `<link rel="preconnect" href="https://fonts.gstatic.com">`
- [ ] Canvas-анимация (`hero-canvas`) запускается сразу — убедиться, что не блокирует рендер
- [ ] Добавить `<link rel="preload">` для логотипа `logo.svg`

### FID / INP (Interaction to Next Paint) — цель: < 200 мс
- [ ] Все JS-скрипты не блокируют основной поток (уже встроены — ок)
- [ ] Accordion FAQ работает без задержки — проверить на мобильном
- [ ] Canvas-анимация использует `requestAnimationFrame` — уже оптимизировано ✅

### CLS (Cumulative Layout Shift) — цель: < 0.1
- [ ] Задать явные `width` и `height` у всех `<img>` тегов с отзывами
- [ ] Шрифт системный (`-apple-system`) — нет FOUT, хорошо ✅
- [ ] Проверить на мобиле: typewriter-анимация не сдвигает текст (`min-height: 1.1em` уже задан ✅)
- [ ] Анимации `fadeUp` могут вызывать CLS при медленной загрузке — проверить

### Дополнительно
- [ ] Проверить в [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Проверить в [web.dev/measure](https://web.dev/measure/)
- [ ] Добавить `<meta name="theme-color" content="#FF4500">` для PWA-совместимости
- [ ] Убедиться в наличии `favicon.ico` (сейчас только SVG — некоторые браузеры не подхватывают)
- [ ] Проверить мобильную версию: nav-links скрыты на < 680px, но нет hamburger-меню

---

## 6. App Store Keywords (iOS) — 100 символов

**Поле Keywords в App Store Connect (ровно 100 символов, без пробелов после запятых):**

```
калории,КБЖУ,белок,питание,диета,спорт,фитнес,атлет,похудение,дневник,AI,фото,еда,гречка,борщ
```

> Символов: 96 — в лимите ✅

**Альтернативный вариант с английскими словами (для охвата en-US рынка):**

```
calories,protein,КБЖУ,fitness,diet,food,tracker,AI,athlete,питание,macro,кбжу,борщ,еда
```

> Символов: 87 — в лимите ✅

**Правила App Store Keywords:**
- Используй запятые без пробелов
- Не дублируй слова из названия приложения (`FuelLog`)
- Не используй названия конкурентов (MyFitnessPal — нарушение правил Apple)
- Обновляй keywords при каждом обновлении приложения

**Название в App Store (30 символов):**
```
FuelLog: AI-счётчик калорий
```
> 27 символов ✅

**Subtitle (30 символов):**
```
КБЖУ по фото за 3 секунды
```
> 26 символов ✅

---

## 7. Контент-стратегия для органического трафика

### Блог / SEO-статьи (приоритет по трафику)

| Тема статьи | Ключевые слова | Трафик-потенциал |
|---|---|---|
| «Сколько калорий в борще: полный разбор» | калории борщ, КБЖУ борщ | 🔥🔥 |
| «КБЖУ гречки: все варианты приготовления» | калории гречка, КБЖУ гречка | 🔥🔥 |
| «Как считать белок для набора мышц» | белок для набора, норма белка атлет | 🔥🔥🔥 |
| «MyFitnessPal vs FuelLog: честное сравнение» | MyFitnessPal альтернатива | 🔥🔥 |
| «Питание на сушке: гайд для атлетов СНГ» | питание на сушке, КБЖУ сушка | 🔥🔥 |
| «Как AI считает калории по фото: разбор» | AI подсчёт калорий, нейросеть еда | 🔥 |
| «Таблица КБЖУ СНГ-блюд: борщ, плов, манты» | КБЖУ манты, КБЖУ плов | 🔥🔥 |
| «Норма КБЖУ для спортсмена: как рассчитать» | норма КБЖУ, КБЖУ для спорта | 🔥🔥 |

### YouTube / Shorts (виральный потенциал)
- Видео «Снимаю борщ — AI считает КБЖУ за 3 секунды» — demo-ролик 30 сек
- Рубрика «КБЖУ [популярного блюда]» — серия коротких видео
- Коллаборации с фитнес-блогерами СНГ (Россия, Казахстан, Украина)

### Telegram-канал
- Ежедневный пост «КБЖУ дня» — популярное блюдо с расчётом
- Советы по питанию для атлетов
- Анонсы функций приложения

### TikTok / Instagram Reels
- Формат «фотографирую еду → показываю результат AI»
- Хэштеги: #КБЖУ #питание #счётчикКалорий #фитнесСНГ #атлет

### ASO (App Store Optimization) после релиза
- Собирать отзывы через in-app запрос после 3-го использования
- Отвечать на каждый отзыв в первые 48 часов
- A/B тестировать иконку и скриншоты в App Store Connect
- Локализация описания на казахский и украинский языки

### Партнёрский маркетинг
- Договориться с фитнес-залами СНГ о продвижении
- Аффилиат-программа для тренеров (реферальный код)
- Гостевые статьи на фитнес-порталах (SportWiki, FitSeven)
