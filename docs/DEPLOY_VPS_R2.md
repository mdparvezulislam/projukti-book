# VPS + Cloudflare R2 + Tunnel Deployment Guide

এই গাইডটি অনুসরণ করে **প্রযুক্তি বুক** প্রোডাকশনে নিরাপদ HTTPS-সহ চালাতে পারবেন — ডোমেইন, R2 CDN ও Admin লক সহ।

## ১. `.env` তৈরি করুন
প্রজেক্ট রুটে `.env` ফাইলে সেট করুন (কখনো Git-এ কমিট করবেন না):

```env
ADMIN_API_KEY=your-long-random-admin-secret
SIGNING_SECRET=another-long-random-secret
ALLOWED_ORIGINS=https://books.yourdomain.com
VITE_API_BASE_URL=
VITE_BOOKS_CDN_URL=https://cdn-books.yourdomain.com

# Optional: Cloudflare R2 (egress free!)
R2_ENDPOINT_URL=https://<account_id>.r2.cloudflarestorage.com
R2_BUCKET=bd-books
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_PUBLIC_BASE_URL=https://cdn-books.yourdomain.com
```

> `ADMIN_API_KEY` সেট করা থাকলে `/api/books/{id}/upload` ও `DELETE /api/books/{id}` শুধুমাত্র সঠিক `X-Admin-Key` হেডার থাকলেই কাজ করবে।

## ২. Docker Compose দিয়ে চালু করুন
```bash
docker compose up --build -d
```
- Web + API একসাথে `http://127.0.0.1:8080` পোর্টে চলবে (Caddy `/api/*` প্রক্সি করবে)।
- কমপ্রেসড PDF ফাইল `./data/public_books/` ভলিউমে স্থায়ীভাবে থাকবে।

## ৩. Cloudflare Tunnel (HTTPS — পোর্ট ফরওয়ার্ডিং ছাড়াই)
নিজের পিসি বা VPS থেকে সরাসরি পাবলিক HTTPS পেতে:
```bash
cloudflared tunnel --url http://127.0.0.1:8080
```
অথবা স্থায়ী ডোমেইনের জন্য Cloudflare Zero Trust ড্যাশবোর্ডে `books.yourdomain.com` → `http://localhost:8080` রাউট করুন।

## ৪. Cloudflare R2-এ কমপ্রেসড PDF আপলোড
```bash
uv run --directory apps/api python ../../scripts/publish_book.py \
  ~/Downloads/amar-bangla-boi-5.pdf nctb-bangla-5-2026 \
  --profile balanced --upload-r2
```
এটি PDF কমপ্রেস করে লোকালে কপি করবে এবং `R2_*` সেট থাকলে সরাসরি Cloudflare R2 বাকেটে আপলোড করে পাবলিক লিংক প্রিন্ট করবে।
