# Akademnashr Promo Sayti — Yakuniy Hisobot

**Loyiha manzili:** `C:\Users\MAXMU\Desktop\Projects\akademnashr-simple`  
**Texnologiya:** Oddiy React 18 (`React.createElement`, Babelsiz — `file://` va Go Live da ishlaydi) va CSS3  

---

## 1. Loyiha Strukturasi

Barcha fayllar soddalashtirilgan klassik tuzilmada tashkil etildi:

```text
akademnashr-simple/
├── CSS/
│   └── main.css                # Figma maketiga mos stillar, hover/active va responsive qoidalari
├── IMAGES/
│   ├── favicon.svg             # Sayt favikonkasi
│   ├── logo.svg                # Akademnashr logotip belgisi
│   ├── python-book.jpg         # Hero bo'limidagi Python kitobi rasmi
│   ├── sale-books.jpg          # Aksiya bo'limidagi bolalar kitoblari rasmi
│   ├── icon-cursor.svg         # Afzalliklar 1-karta ikonasi
│   ├── icon-sparkles.svg       # Afzalliklar 2-karta ikonasi
│   ├── icon-bolt.svg           # Afzalliklar 3-karta ikonasi
│   ├── icon-telegram.svg       # Footer Telegram ikonasi
│   ├── icon-facebook.svg       # Footer Facebook ikonasi
│   └── icon-instagram.svg      # Footer Instagram ikonasi
├── reports/
│   └── final_report.md         # Ushbu yakuniy hisobot
├── app.js                      # React komponentlari (Logo, Header, Hero, Features, Sale, Footer, App)
└── index.html                  # React 18 va ReactDOM 18 ulangan asosiy HTML fayl
```

---

## 2. Amalga Oshirilgan Ishlar

1. **Alohida rasm va ikonkalar:**
   - Logotip (`logo.svg`), favikonka (`favicon.svg`), kitob rasmlari (`python-book.jpg`, `sale-books.jpg`), 3 ta afzallik ikonasi (`icon-cursor.svg`, `icon-sparkles.svg`, `icon-bolt.svg`) va 3 ta ijtimoiy tarmoq ikonasi (`icon-telegram.svg`, `icon-facebook.svg`, `icon-instagram.svg`) `IMAGES/` papkasiga alohida fayllar sifatida saqlandi.
   - `app.js` faylida inline `<svg>` kodlari olib tashlanib, barcha rasm va ikonkalar `<img>` tegi orqali `IMAGES/` papkasidan yuklanadigan qilindi.
   - `CSS/main.css` faylida ijtimoiy tarmoq ikonkalari hover holatida `#FF7500` rangiga o'tishi va active holatda `0.6` shaffoflikka ega bo'lishi ta'minlandi.

2. **React arxitekturasi (`app.js`):**
   - `Logo`, `Header`, `Hero`, `Features`, `Sale`, `Footer` va `App` funksional komponentlari sof React (`React.createElement`) yordamida bitta sodda `app.js` faylida yozildi (Babel talab qilinmaydi).
   - Navigatsiyada faol sahifa bandini ko'rsatish uchun `useState` holati qo'llandi.

3. **Tekshiruv natijasi:**
   - Sahifa to'g'ridan-to'g'ri `file:///C:/Users/MAXMU/Desktop/Projects/akademnashr-simple/index.html` orqali headless Edge brauzerida `1440×2726` o'lchamda tekshirildi.
   - Barcha bo'limlar (Header, Hero, Features, Sale, Footer) va `IMAGES/` ichidagi barcha fayllar xatosiz ko'rindi.

---

## 3. Ishga Tushirish Tartibi

1. `C:\Users\MAXMU\Desktop\Projects\akademnashr-simple\index.html` faylini to'g'ridan-to'g'ri brauzerda oching (ikki marta bosish orqali `file://` da ham ishlaydi).
2. Yoki VS Code dasturida `C:\Users\MAXMU\Desktop\Projects\akademnashr-simple` papkasini ochib, `index.html` dan **Go Live** (Live Server) tugmasini bosing.
