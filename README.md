# fsa.uz

FSA — Franshiza Standartlari Assotsiatsiyasi sayti: mustaqil franshiza reytingi, standart, bozor tadqiqoti, a'zolik va xizmatlar.

## Ishga tushirish

```bash
npm install
npm run dev     # http://localhost:3000 → /uz
npm run build
```

## Tuzilma

- `app/[lang]/` — sahifalar (`/uz`, `/ru`, `/en`)
- `app/[lang]/rating` — franshiza reytingi, `rating/[id]` — brend baho kartasi, `compare` — solishtirish
- `app/api/lead` — arizalar (Telegram botga yuboriladi)
- `lib/data.ts` — **namuna ma'lumot** (brendlar, ballar, tadqiqot, yangiliklar). CMS ulanguncha shu yerdan tahrirlanadi
- `lib/i18n.ts` — tarjimalar
- `app/globals.css` — dizayn tizimi (brend ranglari #FF5200, #171717; kun / tong / tun rejimlari)

## Muhit o'zgaruvchilari

`.env.example` ga qarang: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `NEXT_PUBLIC_SITE_URL`.
