-- ============================================================
-- IELTS Platform - Supabase SQL Schema
-- Run this in Supabase SQL Editor (once)
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── TESTS ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tests (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  title           TEXT        NOT NULL,
  description     TEXT,
  skill_type      TEXT        NOT NULL CHECK (skill_type IN ('listening','reading','writing','speaking')),
  difficulty      TEXT        NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy','medium','hard')),
  duration_minutes INTEGER    NOT NULL DEFAULT 60,
  is_premium      BOOLEAN     NOT NULL DEFAULT false,
  status          TEXT        NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  passage_text    TEXT,          -- reading passage
  audio_url       TEXT,          -- listening audio file URL
  audio_transcript TEXT,         -- listening transcript
  writing_prompt  TEXT,          -- writing task prompt
  speaking_prompt TEXT,          -- speaking cue card
  tags            TEXT[]      DEFAULT '{}',
  created_by      UUID        REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── QUESTIONS ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS questions (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  test_id         UUID        NOT NULL REFERENCES tests(id) ON DELETE CASCADE,
  question_number INTEGER     NOT NULL,
  question_type   TEXT        NOT NULL CHECK (question_type IN ('multiple-choice','fill-blank','true-false-not-given','matching')),
  question_text   TEXT        NOT NULL,
  options         JSONB,            -- ["A","B","C","D"] for multiple-choice
  correct_answer  TEXT,             -- correct answer string
  explanation     TEXT,
  max_score       NUMERIC     NOT NULL DEFAULT 1,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (test_id, question_number)
);

-- ── USER TEST SESSIONS ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS user_test_sessions (
  id                  UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id             UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  test_id             UUID        NOT NULL REFERENCES tests(id),
  status              TEXT        NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress','completed','abandoned')),
  started_at          TIMESTAMPTZ DEFAULT NOW(),
  completed_at        TIMESTAMPTZ,
  time_taken_seconds  INTEGER,
  raw_score           NUMERIC,
  band_score          NUMERIC
);

-- ── USER ANSWERS ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS user_answers (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id   UUID        NOT NULL REFERENCES user_test_sessions(id) ON DELETE CASCADE,
  question_id  UUID        NOT NULL REFERENCES questions(id),
  user_answer  TEXT        NOT NULL DEFAULT '',
  is_correct   BOOLEAN,
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── ROW LEVEL SECURITY ────────────────────────────────────────
ALTER TABLE tests               ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions           ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_test_sessions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_answers        ENABLE ROW LEVEL SECURITY;

-- Tests: anyone can read published tests; only admins can write
CREATE POLICY "published tests readable by all authenticated"
  ON tests FOR SELECT
  TO authenticated
  USING (status = 'published' OR auth.uid() = created_by);

CREATE POLICY "admins can manage tests"
  ON tests FOR ALL
  TO authenticated
  USING (
    auth.jwt() ->> 'role' IN ('admin', 'superadmin')
    OR (auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'superadmin')
  );

-- Questions: readable if test is published or owner
CREATE POLICY "questions readable by all authenticated"
  ON questions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM tests
      WHERE tests.id = questions.test_id
        AND (tests.status = 'published'
             OR tests.created_by = auth.uid()
             OR (auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin','superadmin'))
    )
  );

CREATE POLICY "admins can manage questions"
  ON questions FOR ALL
  TO authenticated
  USING (
    (auth.jwt() -> 'user_metadata' ->> 'role') IN ('admin', 'superadmin')
  );

-- Sessions: users see only their own
CREATE POLICY "users manage own sessions"
  ON user_test_sessions FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- Answers: users see only their own
CREATE POLICY "users manage own answers"
  ON user_answers FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_test_sessions
      WHERE user_test_sessions.id = user_answers.session_id
        AND user_test_sessions.user_id = auth.uid()
    )
  );

-- ── HELPER: updated_at trigger ────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tests_updated_at
  BEFORE UPDATE ON tests
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── ADMIN USER ───────────────────────────────────────────────
-- Run this AFTER the tables above to create the first admin user.
-- Change the email/password before running in production!
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@ielts.uz') THEN
    INSERT INTO auth.users (
      id, instance_id, aud, role,
      email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at,
      confirmation_token, email_change, email_change_token_new, recovery_token
    ) VALUES (
      gen_random_uuid(),
      '00000000-0000-0000-0000-000000000000',
      'authenticated', 'authenticated',
      'admin@ielts.uz',
      crypt('Admin123!', gen_salt('bf')),
      NOW(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      '{"role":"admin","full_name":"Admin"}'::jsonb,
      NOW(), NOW(), '', '', '', ''
    );
  END IF;
END $$;

-- Verify the user was created:
-- SELECT id, email, raw_user_meta_data FROM auth.users WHERE email = 'admin@ielts.uz';

-- ── SAMPLE DATA (optional) ────────────────────────────────────
-- Uncomment to insert a demo reading test
/*
INSERT INTO tests (title, description, skill_type, difficulty, duration_minutes, is_premium, status, passage_text)
VALUES (
  'The Evolution of the Bicycle',
  'A reading passage about the history of bicycles with multiple question types.',
  'reading', 'medium', 60, false, 'published',
  '[1] The history of the bicycle is a fascinating journey of engineering and social change...
[2] It wasn''t until the 1860s that French inventors added rotary cranks and pedals...
[3] The quest for greater speed led to the development of the "penny-farthing" in the 1870s...
[4] The true revolution came in the late 1880s with the introduction of the "safety bicycle."'
);
*/
