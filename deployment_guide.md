# Deployment Guide for Render.com & Supabase

Follow these steps to deploy your PureProtocol backend to Render and connect it to Supabase.

## 1. Prepare your Repository
- Ensure the updated code in `backend` is committed and pushed to your GitHub repository (`NoungaJoseph/Joe-Tippens-Protocol-Store`).

## 2. Render Web Service Settings
1. Log in to [Render.com](https://render.com).
2. Open your backend Web Service (e.g. `backend-1v3w`).
3. Under **Settings**, verify:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

## 3. Configure Environment Variables on Render
In the Render dashboard under **Environment**, add the following variables:
- `DATABASE_URL`: `postgresql://postgres:[YOUR-PASSWORD]@db.lfnevomqmjihrdshtwgd.supabase.co:5432/postgres` (replace `[YOUR-PASSWORD]` with your actual Supabase DB password)
- `JWT_SECRET`: A long random secret key for authentication (e.g. `pureprotocol_super_secure_jwt_secret_2026`)
- `CORS_ORIGIN`: Your frontend URL (e.g., `https://pureprotocols.com` or `https://your-store.vercel.app`)
- `PORT`: (Render sets this automatically, default is 10000)
- `STRIPE_SECRET_KEY`: Your live or test Stripe secret key (`sk_...`)
- `RESEND_API_KEY`: Your Resend API key (`re_...`) from [resend.com/api-keys](https://resend.com/api-keys)
- `EMAIL_FROM`: Verified sender address (e.g. `PureProtocol Store <orders@pureprotocols.com>`)
- `ADMIN_EMAIL`: Store admin email for order, contact, and product inquiry alerts (e.g. `Joe.tippens@email.com`)

## 4. Verify Your Domain in Resend
To send customer order confirmations and payment instructions from `orders@pureprotocols.com`:
1. Log in to [Resend](https://resend.com) and go to **Domains** → **Add Domain**.
2. Enter `pureprotocols.com` and add the provided **SPF**, **DKIM**, and optional **DMARC** DNS records in your domain registrar/DNS provider.
3. Wait for status to show **Verified** (until then, you can test using `EMAIL_FROM=PureProtocol Store <onboarding@resend.dev>` to your own Resend account email).

## 5. Enable Formspree WhatsApp Notifications
The frontend submits Checkout, Contact, Product Inquiries, Reviews, Tracking, and Newsletter forms to Formspree in parallel with Resend so you can receive instant WhatsApp messages for free:
1. Open your [Formspree Dashboard](https://formspree.io) and select your form (`xaqwpzbo`).
2. Go to the **Workflow** tab → click **+ Add New** under Actions → select **WhatsApp**.
3. Enter your WhatsApp phone number and verify it with the 6-digit code sent by Formspree.

## 6. Update Frontend (Vercel or local .env)
Set the backend URL on your frontend:
- `VITE_API_URL`: `https://backend-1v3w.onrender.com`
- `VITE_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key (`pk_...`)

## 7. Verify
Once redeployed on Render:
1. Check the Render logs — you should see:
   `Supabase PostgreSQL connected and tables verified.`
   `Node server listening on port 10000!`
2. Try registering a user or logging in on the frontend to verify end-to-end database connectivity.
