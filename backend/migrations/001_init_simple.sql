-- FuelLog — начальная схема (без pgvector, запускать в Supabase SQL Editor)

-- Профиль атлета
CREATE TABLE IF NOT EXISTS profiles (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid UNIQUE,
  weight_kg   numeric,
  height_cm   integer,
  age         integer,
  goal        text CHECK (goal IN ('bulk','cut','maintain')),
  protein_target_g  integer,
  calorie_target    integer,
  updated_at  timestamptz DEFAULT now()
);

-- База продуктов
CREATE TABLE IF NOT EXISTS foods (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ru     text NOT NULL,
  name_uk     text,
  calories    numeric NOT NULL,
  protein     numeric NOT NULL,
  fat         numeric NOT NULL,
  carbs       numeric NOT NULL,
  barcode     text,
  source      text DEFAULT 'custom',
  created_at  timestamptz DEFAULT now()
);

-- Дневник питания
CREATE TABLE IF NOT EXISTS diary_entries (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL,
  food_id     uuid REFERENCES foods(id),
  logged_at   timestamptz NOT NULL DEFAULT now(),
  meal_type   text CHECK (meal_type IN ('breakfast','lunch','dinner','snack')),
  amount_g    numeric NOT NULL CHECK (amount_g > 0),
  photo_url   text,
  deleted_at  timestamptz
);

-- Стартовые данные: популярные СНГ-блюда
INSERT INTO foods (name_ru, calories, protein, fat, carbs, source) VALUES
  ('Гречка варёная', 110, 4.2, 1.1, 21.3, 'cis'),
  ('Куриная грудка варёная', 165, 31, 3.6, 0, 'cis'),
  ('Творог 5%', 121, 17, 5, 1.8, 'cis'),
  ('Яйцо куриное', 157, 12.7, 11.5, 0.7, 'cis'),
  ('Рис варёный', 130, 2.7, 0.3, 28, 'cis'),
  ('Овсянка варёная', 88, 3.2, 1.5, 15, 'cis'),
  ('Борщ', 42, 2.1, 1.5, 5.2, 'cis'),
  ('Котлета домашняя', 235, 14, 17, 8, 'cis'),
  ('Картофель варёный', 82, 2, 0.1, 17, 'cis'),
  ('Молоко 2.5%', 52, 2.8, 2.5, 4.7, 'cis'),
  ('Хлеб ржаной', 174, 6.6, 1.2, 34, 'cis'),
  ('Банан', 89, 1.1, 0.3, 23, 'cis'),
  ('Яблоко', 52, 0.3, 0.2, 14, 'cis'),
  ('Лосось запечённый', 208, 20, 13, 0, 'cis'),
  ('Гречка с курицей', 138, 14, 2.5, 14, 'cis')
ON CONFLICT DO NOTHING;
