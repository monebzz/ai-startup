import Stripe from 'stripe'

let _stripe: Stripe | null = null

export function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
  }
  return _stripe
}

// Proxy alias for convenience — lazy singleton
export const stripe = new Proxy({} as Stripe, {
  get(_target, prop) {
    const client = getStripe()
    const value = (client as unknown as Record<string | symbol, unknown>)[prop]
    if (typeof value === 'function') return value.bind(client)
    return value
  },
})

// Credit amounts per Stripe price
export const CREDIT_PACKS: Record<string, number> = {
  starter: 50,  // $9 → 50 credits
  pro: 150,     // $19 → 150 credits
  agency: 500,  // $49 → 500 credits
}
