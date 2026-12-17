# 🚀 AvtoTest AI - Google Play Marketga Yuklash Bo'yicha To'liq Qo'llanma

Ushbu qo'llanma **AvtoTest AI** ilovasini Google Play Console orqali Play Marketga muvaffaqiyatli joylash uchun qadamma-qadam yo'riqnomadir.

---

## 1. Tayyorgarlik va Talablar

1. **Google Play Console hisobi**:
   - [play.google.com/console](https://play.google.com/console) saytiga kiring.
   - Hisob ochish uchun bir martalik to'lov: **\$25**.
2. **Grafik materiallar (Assets)**:
   - **Ilova ikonchasi**: 512 x 512 px (PNG format, 32-bit).
   - **Asosiy reklama banneri (Feature Graphic)**: 1024 x 500 px (JPEG yoki PNG).
   - **Skrinshotlar**: Kamida 4-6 ta skrinshot (bizning ilova ekranlaridan olingan: Onboarding, Dashboard, Test yechish, AI tushuntirish, Profil).
3. **Maxfiylik siyosati (Privacy Policy)**:
   - Google Play har bir ilovadan maxfiylik siyosati havolasini talab qiladi. Loyihamiz ichidagi `PRIVACY_POLICY.md` faylini bepul GitHub Pages yoki Notion sahifasiga joylab, havolasini Play Console'ga qo'yasiz.

---

## 2. `.aab` (Android App Bundle) Faylini Yig'ish (Build qilish)

Google Play 2021-yildan buyon `.apk` fayllarni qabul qilmaydi, faqat **`.aab`** qabul qiladi.

Bizning loyihamizda **Expo EAS Build** to'liq sozlangan:

### 1-qadam: EAS CLI'ni o'rnatish
```bash
npm install -g eas-cli
```

### 2-qadam: Expo hisobingizga kirish
```bash
eas login
```
*(Agar Expo hisobingiz bo'lmasa, [expo.dev](https://expo.dev) saytida 1 daqiqada bepul ro'yxatdan o'ting).*

### 3-qadam: Loyihani EAS bilan bog'lash
Loyiha papkasida (`avtotest-ai-app`) quyidagi buyruqni ishga tushiring:
```bash
eas build:configure
```

### 4-qadam: Play Market uchun `.aab` faylni yig'ish
```bash
eas build -p android --profile production
```
Expo bulutli serveri avtomatik ravishda:
- Keystore (raqamli imzo) yaratadi;
- Kodni optimizatsiya qiladi;
- Play Marketga yuklashga tayyor **`.aab`** faylini havola ko'rinishida sizga taqdim etadi. Ushbu faylni yuklab olasiz.

---

## 3. Google Play Console'da Ilovani Sozlash

1. **Yangi ilova yaratish**:
   - Play Console bosh sahifasida **"Create app"** tugmasini bosing.
   - **App name**: `AvtoTest AI - Avtomaktab 2026 & YHQ Testlari`
   - **Default language**: O'zbekcha (yoki Ruscha)
   - **App or game**: App
   - **Free or paid**: Free (Bepul)

2. **Ilova ma'lumotlari (Store listing)**:
   - **Short description (80 ta belgi)**:
     > 1239 ta rasmli YHQ savollari, 62 bilet va AI murabbiy.
   - **Full description**:
     > AvtoTest AI — haydovchilik guvohnomasi imtihonlariga tayyorlanish uchun O'zbekistondagi eng zamonaviy ilova!
     > 
     > Asosiy imkoniyatlar:
     > - 1239 ta test savoli, 62 ta bilet va uch tilda ishlash
     > - 🤖 Sun'iy Intellekt (AI Ustoz): Har bir savolga qoidalar bo'yicha batafsil tushuntirish
     > - Avtodrom mashqlari va ko'rgazmali sxemalar
     > - Xatolar ustida ishlash va kunlik o'sish monitoringi
     > - 100% bezovta qiluvchi reklamalarsiz toza interfeys!
   - Ikonka (512x512) va Feature Graphic (1024x500) rasmlarini yuklang.

3. **Ilova xavfsizligi va qoidalari (Policy)**:
   - **Privacy Policy**: Tayyorlagan maxfiylik siyosati havolangizni kiriting.
   - **App access**: Ilova kirish talab qiladi. Google Play tekshiruvchisi uchun Login bo'limida quyidagi demo ma'lumotlarini kiriting yoki **Demo ma'lumotlarini to'ldirish** tugmasidan foydalaning:
     > Login: `0000000`
     > Parol: `AvtoTestDemo2026`
   - Demo akkaunt ilova ichida ishlaydi, ro'yxatdan o'tishni talab qilmaydi va serverda ma'lumot saqlamaydi.
   - **Ads**: "No, my app does not contain ads".
   - **Content rating**: So'rovnomani to'ldiring (Ilovada nomaqbul materiallar yo'qligini belgilang -> PEGI 3 / Everyone reytingi beriladi).
   - **Target audience**: 16+ va 18+ yosh toifasi.
   - **Data safety**: Ro'yxatdan o'tishda ism, telefon, tug'ilgan sana va parol qurilmada lokal saqlanadi. AI izohi so'ralganda savol matni va tanlangan javob AI xizmatiga yuboriladi. Data safety shaklida har bir ma'lumot turini va ishlatiladigan AI xizmatini amaldagi ma'lumot oqimiga qarab to'g'ri ko'rsating.
   - **Account deletion**: Ilovada Profil → **Akkaunt va ma'lumotlarni o'chirish** yo'li mavjud. Data deletion URL sifatida quyidagi ochiq yo'riqnoma sahifasini kiriting:
     > https://github.com/Fullstakdeveloper1/AvtoTest-AI/blob/main/ACCOUNT_DELETION.md
   - **Data deletion form**: Play Console → **App content → Data safety → Data deletion** savollarini to'ldiring. Ilova akkaunt yaratishni qo'llab-quvvatlagani uchun ilova ichidagi o'chirish yo'li va web yo'riqnoma havolasi ikkalasi ham ko'rsatilishi kerak.

4. **Relizni yuklash (Production Release)**:
   - **Production** bo'limiga o'ting.
   - **"Create new release"** tugmasini bosing.
   - EAS Build'dan yuklab olgan **`.aab`** faylingizni yuklang.
   - Reliz nomini kiriting (masalan, `1.0.0 (Birinchi nashr)`).
   - **"Save"** va **"Review release"** tugmasini bosing.

---

## 4. 2026-yilgi Yangi Qoida: 20 ta Tester talabi

Agar sizning Google Play Console hisobingiz **shaxsiy akkaunt (Personal account)** bo'lsa:
- Google yangi ilovalarni to'g'ridan-to'g'ri ommaga chiqarishdan oldin **"Closed testing" (Yopiq test)** bo'limida kamida **20 ta tester bilan 14 kun** sinab ko'rishni talab qiladi.
- 20 nafar do'stlaringiz yoki tanishlaringizning Gmail pochtasini testerlar ro'yxatiga qo'shasiz va ularga yopiq test havolasini berasiz.
- 14 kun o'tgach, ilovani to'g'ridan-to'g'ri **Production (Ommaviy chiqarish)**ga o'tkazasiz.
*(Eslatma: Agar korporativ/yuridik tashkilot hisobi bo'lsa, bu 14 kunlik talab bo'lmaydi).*

Tabriklaymiz! Ilovangiz ko'rib chiqishga (Review) yuboriladi va odatda 1-3 ish kunida Google Play Marketda jonli chiqadi!
