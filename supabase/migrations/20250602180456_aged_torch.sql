/*
  # User Preferences Schema

  1. New Tables
    - `user_dish_preferences`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `dish_id` (text)
      - `is_saved` (boolean)
      - `created_at` (timestamp)
    
    - `ai_recommendation_feedback`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `dish_id` (text)
      - `is_helpful` (boolean)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage their own data
*/

-- Create user_dish_preferences table
CREATE TABLE IF NOT EXISTS user_dish_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  dish_id text NOT NULL,
  is_saved boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, dish_id)
);

-- Create ai_recommendation_feedback table
CREATE TABLE IF NOT EXISTS ai_recommendation_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  dish_id text NOT NULL,
  is_helpful boolean NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, dish_id)
);

-- Enable RLS
ALTER TABLE user_dish_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_recommendation_feedback ENABLE ROW LEVEL SECURITY;

-- Policies for user_dish_preferences
CREATE POLICY "Users can view their own preferences"
  ON user_dish_preferences
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own preferences"
  ON user_dish_preferences
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own preferences"
  ON user_dish_preferences
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own preferences"
  ON user_dish_preferences
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Policies for ai_recommendation_feedback
CREATE POLICY "Users can view their own feedback"
  ON ai_recommendation_feedback
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own feedback"
  ON ai_recommendation_feedback
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own feedback"
  ON ai_recommendation_feedback
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);