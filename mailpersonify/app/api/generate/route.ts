import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { scrapeWebsite } from '@/lib/scraper'
import { generateColdEmail } from '@/lib/gemini'

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { url, offer, tone } = await req.json()

    if (!url || !offer || !tone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // --- Ensure user exists in Supabase (check-and-create pattern) ---
    const { data: existingUser } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('clerk_user_id', userId)
      .single()

    if (!existingUser) {
      // First-time user: create with 5 free credits
      const { error: insertError } = await supabaseAdmin.from('users').insert({
        clerk_user_id: userId,
        credits: 5,
      })
      if (insertError) {
        console.error('User insert error:', insertError)
        return NextResponse.json({ error: 'Failed to initialize user' }, { status: 500 })
      }
    }

    // --- Check credits ---
    const { data: user } = await supabaseAdmin
      .from('users')
      .select('credits')
      .eq('clerk_user_id', userId)
      .single()

    if (!user || user.credits <= 0) {
      return NextResponse.json({ error: 'No credits remaining. Please upgrade.' }, { status: 403 })
    }

    // --- Scrape the prospect's website ---
    let scrapedContent: string
    try {
      scrapedContent = await scrapeWebsite(url)
    } catch {
      return NextResponse.json(
        { error: "Couldn't read that website. Try pasting their About page URL." },
        { status: 422 }
      )
    }

    // --- Generate email with Groq ---
    let emailResult: { subject: string; body: string }
    try {
      emailResult = await generateColdEmail(scrapedContent, offer, tone)
    } catch (groqError: any) {
      console.error('Groq error:', groqError)
      return NextResponse.json(
        { error: `AI Generation failed: ${groqError?.message || groqError}` },
        { status: 500 }
      )
    }

    // --- Deduct 1 credit ---
    await supabaseAdmin
      .from('users')
      .update({ credits: user.credits - 1 })
      .eq('clerk_user_id', userId)

    // --- Save to history ---
    await supabaseAdmin.from('emails_generated').insert({
      clerk_user_id: userId,
      prospect_url: url,
      offer,
      tone,
      subject_line: emailResult.subject,
      email_body: emailResult.body,
    })

    return NextResponse.json({
      subject: emailResult.subject,
      body: emailResult.body,
      creditsRemaining: user.credits - 1,
    })
  } catch (err) {
    console.error('Generate route error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
