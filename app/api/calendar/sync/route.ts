import { createClient } from '@/lib/supabase/server'
import { google } from 'googleapis'
import { NextRequest, NextResponse } from 'next/server'

// Write a task to Google Calendar
export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { task_id } = await request.json()
  if (!task_id) return NextResponse.json({ error: 'task_id required' }, { status: 400 })

  // Fetch task
  const { data: task } = await supabase
    .from('tasks')
    .select('*, category:categories(*)')
    .eq('id', task_id)
    .eq('user_id', user.id)
    .single()

  if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 })

  // Fetch GCal integration
  const { data: integration } = await supabase
    .from('user_integrations')
    .select('access_token_encrypted, refresh_token_encrypted, calendar_id')
    .eq('user_id', user.id)
    .eq('provider', 'google_calendar')
    .single()

  if (!integration) return NextResponse.json({ error: 'Google Calendar not connected' }, { status: 400 })

  const oauth2 = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
  )
  oauth2.setCredentials({
    access_token: integration.access_token_encrypted,
    refresh_token: integration.refresh_token_encrypted,
  })

  const calendar = google.calendar({ version: 'v3', auth: oauth2 })
  const calId = integration.calendar_id || 'primary'

  const startTime = task.scheduled_at
    ? new Date(task.scheduled_at)
    : new Date()

  const endTime = new Date(startTime.getTime() + (task.duration_min || 30) * 60 * 1000)

  const colorId = getCategoryColorId(task.category?.color)

  let gcalEvent
  if (task.gcal_event_id) {
    // Update existing event
    const { data: updated } = await calendar.events.update({
      calendarId: calId,
      eventId: task.gcal_event_id,
      requestBody: {
        summary: task.title,
        description: task.notes || '',
        start: { dateTime: startTime.toISOString() },
        end: { dateTime: endTime.toISOString() },
        colorId,
        reminders: {
          useDefault: false,
          overrides: [{ method: 'popup', minutes: 10 }],
        },
      },
    })
    gcalEvent = updated
  } else {
    // Create new event
    const { data: created } = await calendar.events.insert({
      calendarId: calId,
      requestBody: {
        summary: task.title,
        description: task.notes || '',
        start: { dateTime: startTime.toISOString() },
        end: { dateTime: endTime.toISOString() },
        colorId,
        reminders: {
          useDefault: false,
          overrides: [{ method: 'popup', minutes: 10 }],
        },
      },
    })
    gcalEvent = created

    // Store event ID on task
    await supabase
      .from('tasks')
      .update({ gcal_event_id: created.id })
      .eq('id', task_id)
  }

  return NextResponse.json({ gcal_event_id: gcalEvent?.id })
}

// Delete a task from Google Calendar
export async function DELETE(request: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { task_id } = await request.json()
  if (!task_id) return NextResponse.json({ error: 'task_id required' }, { status: 400 })

  const { data: task } = await supabase
    .from('tasks')
    .select('gcal_event_id')
    .eq('id', task_id)
    .eq('user_id', user.id)
    .single()

  if (!task?.gcal_event_id) return NextResponse.json({ ok: true })

  const { data: integration } = await supabase
    .from('user_integrations')
    .select('access_token_encrypted, refresh_token_encrypted, calendar_id')
    .eq('user_id', user.id)
    .eq('provider', 'google_calendar')
    .single()

  if (!integration) return NextResponse.json({ ok: true })

  const oauth2 = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
  )
  oauth2.setCredentials({
    access_token: integration.access_token_encrypted,
    refresh_token: integration.refresh_token_encrypted,
  })

  const calendar = google.calendar({ version: 'v3', auth: oauth2 })
  await calendar.events.delete({
    calendarId: integration.calendar_id || 'primary',
    eventId: task.gcal_event_id,
  }).catch(() => {})

  await supabase.from('tasks').update({ gcal_event_id: null }).eq('id', task_id)

  return NextResponse.json({ ok: true })
}

// Map category colors to Google Calendar color IDs (approximate)
function getCategoryColorId(hex?: string): string | undefined {
  const map: Record<string, string> = {
    '#8B5CF6': '3',  // Grape
    '#3D9A6B': '2',  // Sage
    '#3B82F6': '9',  // Blueberry
    '#F0A500': '5',  // Banana
    '#EC4899': '4',  // Flamingo
    '#6B7280': '8',  // Graphite
    '#14B8A6': '7',  // Peacock
  }
  return hex ? map[hex] : undefined
}
