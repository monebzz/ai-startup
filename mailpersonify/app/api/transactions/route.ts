import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: transactions, error } = await supabaseAdmin
      .from('transactions')
      .select('*')
      .eq('clerk_user_id', userId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Transactions fetch error:', error)
      return NextResponse.json({ error: 'Failed to fetch transactions' }, { status: 500 })
    }

    const formattedTransactions = (transactions || []).map(tx => {
      let packName = 'Starter'
      if (tx.credits_purchased === 150) packName = 'Pro'
      else if (tx.credits_purchased === 500) packName = 'Agency'

      return {
        id: tx.id || tx.stripe_session_id,
        created_at: tx.created_at,
        pack_name: packName,
        credits_added: tx.credits_purchased,
        amount_paid: tx.amount_paid / 100, // Convert cents to dollars
      }
    })

    return NextResponse.json({ transactions: formattedTransactions })
  } catch (err) {
    console.error('Transactions route error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
