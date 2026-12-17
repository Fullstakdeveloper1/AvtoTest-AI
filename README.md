# AvtoTest AI - Avtomaktab 2026 Mobil Ilovasi (Play Market Ready)

O'zbekiston Yo'l Harakati Qoidalari (YHQ / ПДД) bo'yicha nazariy imtihonlarga tayyorlanish uchun Sun'iy Intellekt (AI) integratsiya qilingan React Native / Expo mobil ilovasi.

---

## 🎨 Yangilangan Ranglar Palitrasi (Design System)

Foydalanuvchi talabiga asosan eski oddiy ko'k-yashil ranglar o'rniga zamonaviy kiber-texnologik palitra ishlab chiqildi:

- **Asosiy fon:** Deep Space Obsidian (`#0B0F19`) va Cyber Slate (`#151E32`)
- **Yangi Asosiy Brend Rangi:** Electric Indigo (`#6366F1`)
- **Sun'iy Intellekt (AI) Aksenti:** Neon Cyber Cyan (`#06B6D4` / `#22D3EE`)
- **Muvaffaqiyat & Test Yechish:** Vibrant Emerald (`#10B981`)
- **Streak & Energiya:** Sunset Gold / Amber (`#F59E0B`)
- **Xatolar & Xavf:** Crimson Rose (`#F43F5E`)

---

## 📱 Ekrarlar va Imkoniyatlar (Screenshots asosida)

1. **Onboarding Ekranlari (1, 2, 3-qadamlar):**
   - Tilni tanlash (O'zbekcha lotin, Ўзбекча kirill, Русский)
   - 1200+ savollar va AI Ustoz tanishtiruvi
   - 100% Reklamasiz kafolati
2. **Asosiy Boshqaruv Paneli (Home Dashboard):**
   - Foydalanuvchi profili va "Yo'lovchi" unvoni
   - O'qishni boshlaganidan beri o'tgan kunlar, o'zlashtirilgan savollar foizi va qolgan savollar soni (qurilmada saqlanadi)
   - "Barcha testlar" va "Xatolarni tuzatish" tezkor tugmalari
   - 🤖 **Yangi AI Yo'l Qoidalari Murabbiyi (AI Copilot)** maxsus kartasi
   - Asosiy harakat kartalari: "Darslik", "Avtodrom", "Test yechish" va "Oktagon (PvP jang)"
   - 12 ta moduldan iborat 2 ustunli katalog
3. **Interaktiv Test Yechish (Quiz Screen):**
   - Real imtihon taymeri va progress bari
   - Variantni tanlash va tezkor rangli fikr-mulohaza
   - **🤖 "AI dan so'rash: Nega bu to'g'ri?" tugmasi:** Sun'iy intellekt har bir savol bo'yicha qoidani sodda tushuntirib beradi.
4. **AI Yo'l Qoidalari Murabbiyi (AiTutorScreen):**
   - YHQ bo'yicha istalgan savolga 24/7 javob beruvchi aqlli chatbot.
5. **Foydalanuvchi Profili va Sozlamalar (ProfileScreen):**
   - Til, bildirishnomalar, oflayn rejim, mavzu, YHQ o'qituvchi bilan bog'lanish.

---

## 🛠 Ishga tushirish (Local Run)

```bash
# 1. Bog'liqliklarni o'rnatish
npm install

# 2. Ilovani boshlash
npm start
```
Telefoningizdagi **Expo Go** ilovasi orqali QR kodni skanerlab darhol sinab ko'rishingiz mumkin.

---

## 📦 Google Play Market uchun yig'ish

To'liq qo'llanma uchun [`PLAY_MARKET_GUIDE.md`](./PLAY_MARKET_GUIDE.md) fayliga qarang.

```bash
# EAS orqali Play Market uchun .aab fayl yaratish:
eas build -p android --profile production
```
