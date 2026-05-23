import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase'
import Stripe from 'stripe'

// Credit amounts per price ID — update with your actual Stripe Price IDs
const PRICE_CREDITS: Record<string, number> = {
  // Replace these with your actual Stripe Price IDs from the dashboard
  // e.g. 'price_1ABC...' : 50
  starter: 50,
  pro: 150,
  agency: 500,
}

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const clerkUserId = session.metadata?.clerk_user_id

    if (!clerkUserId) {
      console.error('No clerk_user_id in session metadata')
      return NextResponse.json({ error: 'Missing user ID' }, { status: 400 })
    }

    // Determine credits from line items
    const lineItems = await stripe.checkout.sessions.listLineItems(session.id)
    let creditsToAdd = 0

    for (const item of lineItems.data) {
      const priceId = item.price?.id || ''
      // Match against known price IDs
      if (PRICE_CREDITS[priceId]) {
        creditsToAdd += PRICE_CREDITS[priceId]
      } else {
        // Fallback: try matching by amount
        const amount = session.amount_total || 0
        if (amount <= 1000) creditsToAdd += 50       // $9 → Starter
        else if (amount <= 2000) creditsToAdd += 150  // $19 → Pro
        else creditsToAdd += 500                      // $49 → Agency
      }
    }

    // Add credits to user
    const { data: user } = await supabaseAdmin
      .from('users')
      .select('credits')
      .eq('clerk_user_id', clerkUserId)
      .single()

    const currentCredits = user?.credits || 0

    await supabaseAdmin
      .from('users')
      .upsert(
        { clerk_user_id: clerkUserId, credits: currentCredits + creditsToAdd },
        { onConflict: 'clerk_user_id' }
      )

    // Log the transaction
    await supabaseAdmin.from('transactions').insert({
      clerk_user_id: clerkUserId,
      stripe_session_id: session.id,
      credits_purchased: creditsToAdd,
      amount_paid: session.amount_total || 0,
    })

    console.log(`Added ${creditsToAdd} credits to user ${clerkUserId}`)
  }

  return NextResponse.json({ received: true })
}
