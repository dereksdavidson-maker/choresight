// webhook — Stripe -> Firestore.
//
// Rebuilt for the donation model. Listens for `checkout.session.completed`
// and records the gift on the user doc (hasDonated / lastDonationDate), which
// is what softens/stops the weekly in-app nudge.
//
// The old subscription-lifecycle events (customer.subscription.*, invoice.*)
// are intentionally ignored now.
//
// REQUIRED env vars:
//   STRIPE_SECRET_KEY
//   STRIPE_WEBHOOK_SECRET      <- the signing secret of the NEW endpoint you
//                                 register in the Stripe Dashboard for this URL,
//                                 subscribed to checkout.session.completed
//   FIREBASE_SERVICE_ACCOUNT   <- the Admin SDK service-account JSON, as a string

const Stripe = require('stripe');
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const admin = require('firebase-admin');

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)),
  });
}
const db = admin.firestore();

exports.handler = async (event) => {
  const sig = event.headers['stripe-signature'];
  let stripeEvent;

  try {
    // Stripe signature verification needs the RAW body. Netlify sometimes
    // base64-encodes it, so decode first when flagged.
    const rawBody = event.isBase64Encoded
      ? Buffer.from(event.body, 'base64').toString('utf8')
      : event.body;
    stripeEvent = stripe.webhooks.constructEvent(
      rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return { statusCode: 400, body: `Webhook Error: ${err.message}` };
  }

  try {
    if (stripeEvent.type === 'checkout.session.completed') {
      const session = stripeEvent.data.object;
      const uid =
        (session.metadata && session.metadata.uid) ||
        session.client_reference_id;
      const purpose = session.metadata && session.metadata.purpose;

      if (uid && (purpose === 'donation' || !purpose)) {
        await db
          .collection('users')
          .doc(uid)
          .set(
            { hasDonated: true, lastDonationDate: Date.now() },
            { merge: true }
          );
        console.log('Recorded donation for user', uid);
      }
    }

    return { statusCode: 200, body: JSON.stringify({ received: true }) };
  } catch (err) {
    console.error('Webhook handler error:', err);
    return { statusCode: 500, body: `Handler Error: ${err.message}` };
  }
};
