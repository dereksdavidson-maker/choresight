// invite — household/workspace invites, backed by Firestore.
//
// REBUILT from the frontend's /api/invite contract, because the original source
// was lost with the project folder. In-app invites (send / list / accept /
// decline / remove) are fully restored.
//
// The original also sent EMAILS (the 'share' and 'welcome' actions). That needed
// an email provider + API key that lived in the lost folder, so email sending is
// NOT reconstructed here — those actions still succeed, they just don't send mail.
// To restore it, implement sendEmail() with your provider and add its key to the
// Netlify env vars.

const admin = require('firebase-admin');

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)),
  });
}
const db = admin.firestore();
const FieldValue = admin.firestore.FieldValue;

const ok = (body) => ({
  statusCode: 200,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});
const bad = (code, error) => ({
  statusCode: code,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ error }),
});

async function getUserEmail(uid) {
  const snap = await db.collection('users').doc(uid).get();
  return snap.exists ? snap.data().email || null : null;
}

// Placeholder — the original emailed invitees. Provider/key were lost with the
// source. Wire up your email provider here to restore notifications.
async function sendEmail(/* to, subject, body */) {
  return false;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return bad(405, 'Method Not Allowed');

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return bad(400, 'Invalid JSON');
  }

  const { action } = payload;

  try {
    switch (action) {
      // ---- Owner invites someone to their workspace ----
      case 'send': {
        const { userId, workspaceId, inviteEmail } = payload;
        if (!userId || !workspaceId || !inviteEmail) return bad(400, 'Missing fields');
        const email = String(inviteEmail).trim().toLowerCase();
        const invitedByEmail = await getUserEmail(userId);

        const dupe = await db
          .collection('invites')
          .where('inviteEmail', '==', email)
          .where('workspaceId', '==', workspaceId)
          .where('status', '==', 'pending')
          .get();

        if (dupe.empty) {
          await db.collection('invites').add({
            inviteEmail: email,
            invitedByEmail: invitedByEmail || null,
            invitedByUserId: userId,
            workspaceId,
            status: 'pending',
            createdAt: Date.now(),
          });
        }
        await sendEmail();
        return ok({ success: true });
      }

      // ---- List pending invites for the signed-in user ----
      case 'list': {
        const { userId } = payload;
        if (!userId) return bad(400, 'Missing userId');
        const email = await getUserEmail(userId);
        if (!email) return ok({ invites: [] });
        const snap = await db
          .collection('invites')
          .where('inviteEmail', '==', email)
          .where('status', '==', 'pending')
          .get();
        const invites = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        return ok({ invites });
      }

      // ---- Accept: join the workspace ----
      case 'accept': {
        const { userId, inviteId } = payload;
        if (!userId || !inviteId) return bad(400, 'Missing fields');
        const inviteRef = db.collection('invites').doc(inviteId);
        const inviteSnap = await inviteRef.get();
        if (!inviteSnap.exists) return bad(404, 'Invite not found');
        const invite = inviteSnap.data();
        const email = await getUserEmail(userId);

        const wsUpdate = {
          members: FieldValue.arrayUnion(userId),
          memberCount: FieldValue.increment(1),
        };
        if (email) wsUpdate.memberEmails = FieldValue.arrayUnion(email);
        await db.collection('workspaces').doc(invite.workspaceId).set(wsUpdate, { merge: true });

        await db.collection('users').doc(userId).set(
          { workspaceId: invite.workspaceId, role: 'member', subscriptionStatus: 'active' },
          { merge: true }
        );
        await inviteRef.set({ status: 'accepted', acceptedAt: Date.now() }, { merge: true });
        return ok({ success: true });
      }

      // ---- Decline ----
      case 'decline': {
        const { inviteId } = payload;
        if (!inviteId) return bad(400, 'Missing inviteId');
        await db
          .collection('invites')
          .doc(inviteId)
          .set({ status: 'declined', declinedAt: Date.now() }, { merge: true });
        return ok({ success: true });
      }

      // ---- Owner removes a member ----
      case 'remove': {
        const { userId, workspaceId, memberUserId } = payload;
        if (!userId || !workspaceId || !memberUserId) return bad(400, 'Missing fields');
        const wsSnap = await db.collection('workspaces').doc(workspaceId).get();
        if (!wsSnap.exists) return bad(404, 'Workspace not found');
        if (wsSnap.data().ownerId !== userId) return bad(403, 'Only the owner can remove members');
        const memberEmail = await getUserEmail(memberUserId);

        const wsUpdate = {
          members: FieldValue.arrayRemove(memberUserId),
          memberCount: FieldValue.increment(-1),
        };
        if (memberEmail) wsUpdate.memberEmails = FieldValue.arrayRemove(memberEmail);
        await db.collection('workspaces').doc(workspaceId).set(wsUpdate, { merge: true });

        await db.collection('users').doc(memberUserId).set({ workspaceId: null, role: null }, { merge: true });
        return ok({ success: true });
      }

      // ---- Marketing "invite a partner" (originally emailed a link) ----
      case 'share': {
        const { inviteEmail } = payload;
        if (inviteEmail) {
          await db
            .collection('shares')
            .add({ email: String(inviteEmail).trim().toLowerCase(), createdAt: Date.now() })
            .catch(() => {});
        }
        await sendEmail();
        return ok({ success: true });
      }

      // ---- Legacy welcome email (now a no-op) ----
      case 'welcome': {
        await sendEmail();
        return ok({ success: true });
      }

      default:
        return bad(400, 'Unknown action');
    }
  } catch (err) {
    console.error('invite error:', action, err);
    return bad(500, err.message);
  }
};
