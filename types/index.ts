export type CategoryColor = string // hex

export interface Category {
  id: string
  user_id: string
  name: string
  color: CategoryColor
  light_color: CategoryColor
  icon: string
  sort_order: number
  gcal_color_id?: string
  created_at: string
}

export interface Goal {
  id: string
  user_id: string
  title: string
  color: CategoryColor
  target_date?: string
  status: 'active' | 'completed' | 'paused'
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  user_id: string
  goal_id?: string
  category_id?: string
  title: string
  description?: string
  status: 'active' | 'completed' | 'paused'
  created_at: string
  updated_at: string
  category?: Category
  goal?: Goal
}

export interface Task {
  id: string
  user_id: string
  project_id?: string
  category_id?: string
  title: string
  notes?: string
  priority: 'high' | 'medium' | 'low'
  status: 'pending' | 'in_progress' | 'completed' | 'skipped'
  scheduled_at?: string
  duration_min?: number
  gcal_event_id?: string
  completed_at?: string
  created_at: string
  updated_at: string
  category?: Category
  project?: Project
}

export interface ChatMessage {
  id: string
  user_id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  message_type: 'chat' | 'morning_briefing' | 'evening_recap' | 'gcal_reaction'
  metadata?: Record<string, unknown>
  created_at: string
}

export interface DailyLog {
  id: string
  user_id: string
  date: string
  briefing_json?: Record<string, unknown>
  recap_json?: Record<string, unknown>
  cooldown_minutes: number
  created_at: string
}

export interface ConversationMemory {
  id: string
  user_id: string
  date: string
  summary: string
  mood_signals?: string[]
  key_decisions?: string[]
  created_at: string
}

export interface UserIntegration {
  id: string
  user_id: string
  provider: 'google_calendar'
  access_token_encrypted?: string
  refresh_token_encrypted?: string
  token_expires_at?: string
  calendar_id?: string
  gcal_color_mapping?: Record<string, string>
  created_at: string
  updated_at: string
}
