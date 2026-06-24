# Deploying Choresight via GitHub → Netlify (no terminal needed)

This is the **complete site**. Putting it on GitHub and linking it to your
existing Netlify site lets Netlify build it properly (it installs what the
functions need and deploys them). Everything below happens **in your browser**.

Your Netlify site, its URL/domain, and your saved environment variables all
**stay as they are** — linking a repo doesn't reset them.

---

## Part A — Put these files on GitHub

1. Go to **github.com** and **Sign up** for a free account (skip if you have one).
2. Top-right **`+`** → **New repository**. Name it `choresight`, set **Private**,
   leave everything else unchecked, click **Create repository**.
3. On the empty repo page, click the link **“uploading an existing file.”**
4. Open this `choresight-site` folder on your computer, select **everything
   inside it** (the `public` folder, the `netlify` folder, `netlify.toml`,
   `package.json`, `.gitignore`) and **drag it onto the GitHub upload area.**
   - Drag the **contents**, not the `choresight-site` folder itself — so
     `netlify.toml` ends up at the top level of the repo.
5. Scroll down, click **Commit changes**.

> Future edits: open the file on GitHub → pencil icon → edit, or use
> “Add file → Upload files” to drop in a new version. Netlify redeploys
> automatically. No more lost-folder risk.

---

## Part B — Link the repo to your existing Netlify site

6. In **Netlify**, open your Choresight site → **Site configuration** →
   **Build & deploy** → **Continuous deployment** → **Link repository**
   (or “Manage repository” → “Link to a different repository”).
7. Choose **GitHub**, authorize it, and pick your `choresight` repo and the
   **main** branch.
8. Build settings: Netlify reads `netlify.toml` automatically —
   **Publish directory** `public`, **Functions directory** `netlify/functions`.
   Leave the **Build command** blank. Click **Deploy**.
9. When the deploy finishes, open the **Functions** tab on the site. You should
   see **create-checkout-session**, **webhook**, and **invite** listed. (If you
   don't, the deploy log will say why — usually a missing env var.)

---

## Part C — Confirm environment variables

10. **Site configuration → Environment variables.** Make sure these three exist
    (they survived your lost folder):
    - `STRIPE_SECRET_KEY`
    - `STRIPE_WEBHOOK_SECRET`
    - `FIREBASE_SERVICE_ACCOUNT`  ← the functions need this; without it,
      `webhook` and `invite` will fail.

---

## Part D — Stripe webhook + test

11. **Stripe Dashboard → Developers → Webhooks → Add endpoint.**
    URL: `https://<your-site>/.netlify/functions/webhook`
    Event: **`checkout.session.completed`**. Save, then copy the endpoint's
    **Signing secret** and paste it into the Netlify `STRIPE_WEBHOOK_SECRET`
    var (redeploy after changing env vars).
12. **Test it:** open your live app, register a fresh account → you should land
    straight in the app (no paywall). Click **Support** in the top bar → tip
    **$1** → complete checkout → in Firestore, your `users/<uid>` doc should now
    show `hasDonated: true`. The weekly nudge should appear once, then stay
    hidden for 7 days.
    - Easiest safe test: do it for real in **live** mode with a $1 tip to
      yourself, then **refund** it in Stripe. Or switch to Stripe **test** keys
      first if you prefer.

---

## Part E — Clean up old functions

13. The old `create-portal-session` and `check-expired-trials` functions are no
    longer in the repo, so this deploy already drops them — nothing to do.
    (If you ever see them lingering under Functions, they'll clear on the next
    deploy.) Your `invite` function is included and working.

---

## Known limitation — invite emails

The original `invite` function's source was lost with your folder. I rebuilt it
from how the app uses it, so **in-app invites work** (sending, the “pending
invites” banner, accept/decline, removing members). What I could **not** recover
is the **email** it used to send (the provider + API key were in the lost
folder). So invitees see the invite when they log in, but don't get an email.

If you remember which email service it used (SendGrid, Resend, Mailgun, etc.)
and still have the API key, tell me and I'll wire it back into
`netlify/functions/invite.js`.

---

*The app, marketing page, guide/manual/help, images, and all three functions are
in this folder. See `HANDOFF.md` (in your chat) for the full change list.*
