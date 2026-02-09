import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2026-01-28.clover',
  typescript: true,
});

export const packagePrices: Record<number, { priceId: string; name: string }> = {
  169: {
    priceId: process.env.STRIPE_PRICE_169 || 'price_basic',
    name: 'Podstawowy',
  },
  249: {
    priceId: process.env.STRIPE_PRICE_249 || 'price_standard',
    name: 'Standardowy',
  },
  499: {
    priceId: process.env.STRIPE_PRICE_499 || 'price_premium',
    name: 'Premium',
  },
};

export async function createCheckoutSession(
  price: number,
  successUrl: string,
  cancelUrl: string
) {
  const priceConfig = packagePrices[price];
  
  if (!priceConfig) {
    throw new Error('Invalid package price');
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceConfig.priceId,
        quantity: 1,
      },
    ],
    success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: cancelUrl,
    metadata: {
      package: price.toString(),
    },
  });

  return session;
}

export async function verifySession(sessionId: string) {
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  return {
    verified: session.payment_status === 'paid',
    amount: session.amount_total,
    package: session.metadata?.package,
  };
}
