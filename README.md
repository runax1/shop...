# 🛒 RUNA SHOP

เว็บไซต์แนะนำสินค้าสำหรับสายเซอร์วิสมอเตอร์ไซค์ — **UI สไตล์ Shopee + Lazada** พร้อม **iOS-style animations** และ **Telegram Bot CMS** สำหรับจัดการจากมือถือ

---

## ✨ ฟีเจอร์เด่น

- 🎨 **UI ฟิวชัน Shopee+Lazada** — header สีส้ม-แดง, search bar, category strip, flash deal countdown, product card พร้อมราคา/ดาว/ยอดขาย, bottom nav 5 ปุ่ม
- 🍎 **iOS-style animations** — spring physics, backdrop blur, tap feedback (scale on press), bounce overshoot
- 🤖 **Telegram Bot CMS** — เพิ่ม/ลบสินค้าและรุ่นรถจากมือถือผ่านบอท
- 💾 **Database ฟรีในตัว** — Netlify Blobs
- 🌗 **Auto Dark Mode** — ปรับตามระบบ
- 📱 **Mobile-first** + safe area iOS

---

## 🚀 ติดตั้ง 5 ขั้นตอน

### 1️⃣ สร้าง Telegram Bot
1. คุยกับ [@BotFather](https://t.me/BotFather) → `/newbot` → คัดลอก **Token**
2. คุยกับ [@userinfobot](https://t.me/userinfobot) → `/start` → จด **User ID** ของคุณ

### 2️⃣ Deploy ลง Netlify
- **ง่ายสุด:** ลากทั้งโฟลเดอร์ไปที่ [app.netlify.com/drop](https://app.netlify.com/drop)
- **ผ่าน Git:** push เข้า GitHub แล้วเชื่อม Netlify (ใช้ `netlify.toml` อัตโนมัติ)

### 3️⃣ ตั้ง Environment Variables (Netlify Dashboard → Site settings → Environment variables)

| Key | Value |
|-----|-------|
| `TELEGRAM_BOT_TOKEN` | Token จาก BotFather |
| `TELEGRAM_WEBHOOK_SECRET` | สตริงสุ่ม เช่น `mySecret_abc123XYZ_xx` |
| `TELEGRAM_ADMIN_IDS` | User ID ของคุณ (คั่นด้วย `,` ถ้ามีหลายคน) |

หลังเพิ่มต้อง **"Trigger deploy → Clear cache and deploy"**

### 4️⃣ ตั้ง Webhook (เปิด URL นี้ในเบราว์เซอร์)
```
https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://<your-site>.netlify.app/api/telegram&secret_token=<SECRET>
```

### 5️⃣ ทดสอบ — เปิด Telegram, ส่ง `/start` ให้บอท 🎉

---

## 🤖 คำสั่ง Telegram Bot

| คำสั่ง | ใช้ทำอะไร |
|--------|----------|
| `/help` | แสดงคำสั่งทั้งหมด |
| `/list` | ดูสินค้าทั้งหมด พร้อม ID และราคา |
| `/add` | เพิ่มสินค้า |
| `/delete <id\|ลำดับ>` | ลบสินค้า เช่น `/delete 3` |
| `/models` | ดูรุ่นรถทั้งหมด |
| `/addmodel <ชื่อ>` | เพิ่มรุ่น เช่น `/addmodel CB650R` |
| `/delmodel <ชื่อ>` | ลบรุ่น |
| `/reset` | ล้างกลับค่าเริ่มต้น |
| `/myid` | ดู Telegram ID |

### 📝 รูปแบบเพิ่มสินค้า

ส่ง**รูปสินค้าพร้อม caption** (หรือพิมพ์อย่างเดียวก็ได้):

```
/add
ชื่อ: Castrol Power1
รายละเอียด: น้ำมันสังเคราะห์เกรดพรีเมียม
ลิงก์: https://shopee.co.th/xxx
หมวด: น้ำมันเครื่อง
รุ่น: PCX160, Click125i
ป้าย: ยอดนิยม
ราคา: 450
ราคาเดิม: 550
ดาว: 4.8
ยอดขาย: 1.2
ส่งฟรี: ใช่
```

**ฟิลด์จำเป็น:** ชื่อ, รายละเอียด, ลิงก์, หมวด, รุ่น
**ฟิลด์เสริม:** ป้าย, รูป, ราคา, ราคาเดิม, ดาว, ยอดขาย, ส่งฟรี

- **ป้าย:** `แนะนำ` (แดง), `ยอดนิยม` (ทอง), `ของแท้` (ดำ)
- **รุ่นใหม่:** เพิ่มอัตโนมัติเข้าระบบ
- **ไม่แนบรูป:** ใส่บรรทัด `รูป: https://...`

---

## 📂 โครงสร้างโปรเจกต์

```
/
├── index.html                  # หน้าเว็บ
├── style.css                   # CSS (iOS-style + Shopee/Lazada)
├── script.js                   # Frontend JS (มี fallback)
├── netlify.toml                # Netlify config
├── package.json                # npm deps
├── .env.example                # ตัวอย่าง env
├── README.md
└── netlify/
    ├── lib/
    │   ├── defaults.mjs        # สินค้าเริ่มต้น
    │   ├── store.mjs           # Netlify Blobs
    │   └── telegram.mjs        # Telegram API
    └── functions/
        ├── products.mjs        # GET /api/products
        ├── image.mjs           # GET /api/image?id=xxx
        └── telegram-webhook.mjs # POST /api/telegram
```

---

## 🛠 Dev ในเครื่อง

```bash
npm install -g netlify-cli
npm install
cp .env.example .env   # แก้ค่าจริง
netlify dev
```

เปิด http://localhost:8888

---

## 🩹 Troubleshooting

- **บอทไม่ตอบ?** เช็ค env vars + URL `https://api.telegram.org/bot<TOKEN>/getWebhookInfo`
- **"คุณไม่มีสิทธิ์"** → เพิ่ม User ID ใน `TELEGRAM_ADMIN_IDS`
- **สินค้าไม่อัปเดต** → cache 30 วินาที / รีโหลด
- **ลบ webhook:** `https://api.telegram.org/bot<TOKEN>/deleteWebhook`

---

© RUNA SHOP — Service Recommended Parts
