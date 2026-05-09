-- migration: 001_init.sql
-- FuelLog — начальная схема БД
-- risk: LOW

-- Расширения
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS vector;

-- UP -------------------------------------------------------

-- Профиль атлета
CREATE TABLE profiles (
  id          uuid REFERENCES auth.users PRIMARY KEY,
  weight_kg   numeric,
  height_cm   integer,
  age         integer,
  goal        text CHECK (goal IN ('bulk','cut','maintain')),
  activity_level text CHECK (activity_level IN ('low','moderate','high','very_high')),
  protein_target_g  integer,
  calorie_target    integer,
  updated_at  timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users see own profile"
  ON profiles FOR ALL USING (auth.uid() = id);

-- База продуктов
CREATE TABLE foods (
  id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_ru     text NOT NULL,
  name_uk     text,
  calories    numeric NOT NULL,
  protein     numeric NOT NULL,
  fat         numeric NOT NULL,
  carbs       numeric NOT NULL,
  barcode     text UNIQUE,
  source      text DEFAULT 'custom',
  embedding   vector(1536),
  created_at  timestamptz DEFAULT now()
);

CREATE INDEX idx_foods_name_ru ON foods USING GIN (to_tsvector('russian', name_ru));
CREATE INDEX CONCURRENTLY idx_foods_embedding ON foods USING hnsw (embedding vector_cosine_ops);

-- Дневник питания
CREATE TABLE diary_entries (
  id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     uuid REFERENCES profiles NOT NULL,
  food_id     uuid REFERENCES foods NOT NULL,
  logged_at   timestamptz NOT NULL,
  meal_type   text CHECK (meal_type IN ('breakfast','lunch','dinner','snack')),
  amount_g    numeric NOT NULL CHECK (amount_g > 0),
  photo_url   text,
  deleted_at  timestamptz
) PARTITION BY RANGE (logged_at);

CREATE TABLE diary_entries_2026 PARTITION OF diary_entries
  FOR VALUES FROM ('2026-01-01') TO ('2027-01-01');

ALTER TABLE diary_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users see own diary"
  ON diary_entries FOR ALL USING (auth.uid() = user_id);

-- DOWN -----------------------------------------------------
-- DROP TABLE diary_entries CASCADE;
-- DROP TABLE foods CASCADE;
-- DROP TABLE profiles CASCADE;
