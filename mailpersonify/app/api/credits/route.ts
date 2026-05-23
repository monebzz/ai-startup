import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select('credits')
      .eq('clerk_user_id', userId)
      .single()

    if (error || !user) {
      // User not yet in DB — return default 5 credits
      return NextResponse.json({ credits: 5 })
    }

    return NextResponse.json({ credits: user.credits })
  } catch (err) {
    console.error('Credits route error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
