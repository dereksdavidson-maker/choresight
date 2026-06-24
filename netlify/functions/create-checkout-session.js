// create-checkout-session — pay-what-you-want, ONE-TIME donation.
//
// Rebuilt from the old subscription version. Key changes:
//   - mode: 'payment' (was 'subscription')
//   - no PRICE_IDS map; the amount comes from the in-app tip jar (cents)
//   - client_reference_id + metadata.uid so the webhook can attribute the gift
//
// The frontend already lets the user pick the amount, so we pass a fixed
// unit_amount here. If you'd rather use Stripe's native "Customer chooses price"
// screen instead, swap the price_data block for:
//     price: '<your_pwyw_price_id>'   // a Price created with custom_unit_amount
// (PWYW prices require quantity:1, no extra line items, and no promo codes.)

const Stripe = require('stripe');
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const {
      amount,
      purpose = 'donation',
      userId,
      userEmail,
      successUrl,
      cancelUrl,
    } = JSON.parse(event.body || '{}');

    // Enforce the $1 minimum server-side; default to $5.
    const unitAmount = Math.max(100, Math.round(Number(amount) || 500));

    const origin =
      event.headers.origin ||
      (event.headers.host ? `https://${event.headers.host}` : '');

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'usd',
            unit_amount: unitAmount,
            product_data: {
              name: 'Support Choresight',
              description:
                'A one-time, pay-what-you-want thank-you. Choresight stays free either way.',
            },
          },
        },
      ],
      client_reference_id: userId || undefined,
      customer_email: userEmail || undefined,
      metadata: { purpose, uid: userId || '' },
      success_url: successUrl || `${origin}/?donated=true`,
      cancel_url: cancelUrl || `${origin}/`,
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: session.url, id: session.id }),
    };
  } catch (err) {
    console.error('create-checkout-session error:', err);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err.message }),
    };
  }
};
