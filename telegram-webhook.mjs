// ===========================================
// POST /api/telegram  (Telegram Webhook)
// RUNA SHOP — Bot CMS
// ===========================================
// คำสั่ง:
//   /start, /help        — แสดงวิธีใช้
//   /list                — ดูสินค้าทั้งหมด
//   /add ...             — เพิ่มสินค้า (รับรูปแนบได้)
//   /delete <id|number>  — ลบสินค้า
//   /models              — ดูรุ่นรถ
//   /addmodel <ชื่อ>     — เพิ่มรุ่นรถ
//   /delmodel <ชื่อ>     — ลบรุ่นรถ
//   /reset               — รีเซ็ตข้อมูล
//   /myid                — ดู Telegram ID
// ===========================================

import {
  loadData, saveData,
  saveImage, deleteImage
} from "../lib/store.mjs";
import { freshDefaults } from "../lib/defaults.mjs";
import {
  sendMessage, getFile, downloadFile, inferImageContentType
} from "../lib/telegram.mjs";

const TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
const SECRET = process.env.TELEGRAM_WEBHOOK_SECRET || "";
const ADMIN_IDS = (process.env.TELEGRAM_ADMIN_IDS || "")
  .split(",").map(s => s.trim()).filter(Boolean);

const BADGE_STYLE = {
  "แนะนำ": "default",
  "ยอดนิยม": "alt-1",
  "ของแท้": "alt-2",
  "recommend": "default",
  "popular": "alt-1",
  "original": "alt-2"
};

/* ============================================================ */

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  if (SECRET) {
    const got = req.headers.get("x-telegram-bot-api-secret-token");
    if (got !== SECRET) {
      return new Response("Forbidden", { status: 403 });
    }
  }

  if (!TOKEN) {
    console.error("TELEGRAM_BOT_TOKEN not set");
    return new Response("ok", { status: 200 });
  }

  let update;
  try {
    update = await req.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const message = update.message || update.edited_message;
  if (!message || !message.chat) {
    return new Response("ok", { status: 200 });
  }

  const chatId = message.chat.id;
  const userId = String(message.from?.id || "");

  if (ADMIN_IDS.length && !ADMIN_IDS.includes(userId) && !ADMIN_IDS.includes(String(chatId))) {
    await sendMessage(TOKEN, chatId,
      `⛔ คุณไม่มีสิทธิ์ใช้บอทนี้\n\nID ของคุณ: <code>${userId}</code>\nแจ้งแอดมินเพื่อเพิ่มในรายชื่อ`
    );
    return new Response("ok", { status: 200 });
  }

  try {
    await handleMessage(message, chatId);
  } catch (e) {
    console.error("handleMessage error:", e);
    await sendMessage(TOKEN, chatId, `❌ เกิดข้อผิดพลาด: ${e.message}`);
  }

  return new Response("ok", { status: 200 });
};

/* ============================================================ */

async function handleMessage(message, chatId) {
  const text = (message.text || message.caption || "").trim();
  const photo = message.photo;

  if (photo && !text) {
    await sendMessage(TOKEN, chatId,
      "📷 ได้รับรูปแล้ว — ลองส่งใหม่พร้อม caption ขึ้นต้นด้วย /add\nพิมพ์ /help เพื่อดูรูปแบบ"
    );
    return;
  }

  if (!text.startsWith("/")) {
    await sendMessage(TOKEN, chatId, "พิมพ์ /help เพื่อดูคำสั่งทั้งหมด");
    return;
  }

  const firstLine = text.split("\n")[0];
  const [rawCmd, ...args] = firstLine.split(/\s+/);
  const command = rawCmd.split("@")[0].toLowerCase();
  const argStr = args.join(" ").trim();

  switch (command) {
    case "/start":
    case "/help":
      return sendHelp(chatId);
    case "/list":
    case "/products":
      return listProducts(chatId);
    case "/add":
      return addProduct(chatId, text, photo);
    case "/delete":
    case "/del":
    case "/remove":
      return deleteProduct(chatId, argStr);
    case "/models":
    case "/listmodels":
      return listModels(chatId);
    case "/addmodel":
      return addModel(chatId, argStr);
    case "/delmodel":
    case "/deletemodel":
      return delModel(chatId, argStr);
    case "/reset":
      return resetData(chatId);
    case "/myid":
    case "/id":
      return sendMessage(TOKEN, chatId, `🆔 User ID: <code>${message.from.id}</code>\n💬 Chat ID: <code>${chatId}</code>`);
    default:
      return sendMessage(TOKEN, chatId, "❓ ไม่รู้จักคำสั่ง พิมพ์ /help");
  }
}

/* ============================================================ */

async function sendHelp(chatId) {
  const help =
`🛠 <b>RUNA SHOP Bot</b>
จัดการสินค้าและรุ่นรถผ่าน Telegram

<b>📋 คำสั่งสินค้า</b>
/list — ดูสินค้าทั้งหมด
/add — เพิ่มสินค้า
/delete &lt;id|ลำดับ&gt; — ลบสินค้า

<b>🏍 คำสั่งรุ่นรถ</b>
/models — ดูรุ่น
/addmodel &lt;ชื่อ&gt;
/delmodel &lt;ชื่อ&gt;

<b>⚙ อื่น ๆ</b>
/reset — ล้างข้อมูล
/myid — ดู Telegram ID

<b>📝 รูปแบบเพิ่มสินค้า:</b>
ส่ง<b>รูปสินค้าพร้อม caption</b> ตามนี้:

<code>/add
ชื่อ: Motul 300V Racing
รายละเอียด: น้ำมันเครื่องสำหรับสนาม
ลิงก์: https://shopee.co.th/xxx
หมวด: น้ำมันเครื่อง
รุ่น: Forza350, PCX160
ป้าย: แนะนำ
ราคา: 590
ราคาเดิม: 690
ดาว: 4.9
ยอดขาย: 1.5
ส่งฟรี: ใช่</code>

<b>หมายเหตุ:</b>
• ฟิลด์ที่จำเป็น: ชื่อ, รายละเอียด, ลิงก์, หมวด, รุ่น
• ฟิลด์เสริม (ใส่หรือไม่ใส่ก็ได้): ราคา, ราคาเดิม, ดาว, ยอดขาย, ส่งฟรี, ป้าย
• ป้าย: <i>แนะนำ / ยอดนิยม / ของแท้</i>
• ไม่แนบรูป → ใช้ <code>รูป: https://...</code>
• รุ่นใหม่จะถูกเพิ่มอัตโนมัติ`;

  await sendMessage(TOKEN, chatId, help);
}

async function listProducts(chatId) {
  const data = (await loadData()) || freshDefaults();
  const products = data.products;

  if (products.length === 0) {
    await sendMessage(TOKEN, chatId, "📦 ยังไม่มีสินค้า — ลอง /add เพื่อเพิ่ม");
    return;
  }

  const items = products.map((p, i) => {
    const badge = p.badge ? ` <i>[${escapeHtml(p.badge)}]</i>` : "";
    const price = p.price ? ` — ฿${p.price}` : "";
    return `<b>${i + 1}.</b> ${escapeHtml(p.name)}${badge}${price}\n   <code>${escapeHtml(p.id)}</code>`;
  });

  const header = `📦 <b>สินค้าทั้งหมด (${products.length} รายการ)</b>\n\n`;
  const footer = `\n\n💡 ลบด้วย <code>/delete &lt;ลำดับ&gt;</code>`;

  let buffer = header;
  for (const item of items) {
    if ((buffer + item + footer).length > 3800) {
      await sendMessage(TOKEN, chatId, buffer);
      buffer = "";
    }
    buffer += item + "\n\n";
  }
  if (buffer.trim()) {
    await sendMessage(TOKEN, chatId, buffer + footer);
  }
}

async function addProduct(chatId, text, photo) {
  const lines = text.split("\n").slice(1);
  const parsed = parseProductFields(lines);

  const required = ["name", "description", "link", "category", "models"];
  const missing = required.filter(k =>
    !parsed[k] || (Array.isArray(parsed[k]) && parsed[k].length === 0)
  );

  if (missing.length > 0) {
    const map = {
      name: "ชื่อ", description: "รายละเอียด", link: "ลิงก์",
      category: "หมวด", models: "รุ่น"
    };
    await sendMessage(TOKEN, chatId,
      `❌ ข้อมูลไม่ครบ ขาด: <b>${missing.map(k => map[k]).join(", ")}</b>\n\nพิมพ์ /help เพื่อดูรูปแบบ`
    );
    return;
  }

  // ----- รูปภาพ -----
  let imageUrl = parsed.image || "";

  if (photo && Array.isArray(photo) && photo.length > 0) {
    try {
      const largest = photo[photo.length - 1];
      const fileInfo = await getFile(TOKEN, largest.file_id);
      const buffer = await downloadFile(TOKEN, fileInfo.file_path);
      const imageId = `img_${Date.now()}_${randomId(6)}`;
      const contentType = inferImageContentType(fileInfo.file_path);
      await saveImage(imageId, buffer, contentType);
      imageUrl = `/api/image?id=${imageId}`;
    } catch (e) {
      console.error("Image save failed:", e);
      await sendMessage(TOKEN, chatId,
        `⚠️ บันทึกรูปไม่สำเร็จ: ${e.message}\nสินค้าจะถูกสร้างโดยไม่มีรูป`
      );
    }
  }

  const badge = parsed.badge || "";
  const badgeStyle = BADGE_STYLE[badge.toLowerCase()] || BADGE_STYLE[badge] || "default";

  const data = (await loadData()) || freshDefaults();

  const newProduct = {
    id: `p_${Date.now()}_${randomId(4)}`,
    name: parsed.name,
    description: parsed.description,
    image: imageUrl,
    link: parsed.link,
    badge,
    badgeStyle,
    category: parsed.category,
    models: parsed.models,
    // ฟิลด์เสริม
    ...(parsed.price        != null && { price: parsed.price }),
    ...(parsed.originalPrice!= null && { originalPrice: parsed.originalPrice }),
    ...(parsed.rating       != null && { rating: parsed.rating }),
    ...(parsed.sold         != null && { sold: parsed.sold }),
    ...(parsed.freeShipping != null && { freeShipping: parsed.freeShipping })
  };

  data.products.push(newProduct);

  let newModels = [];
  for (const m of newProduct.models) {
    if (!data.models.includes(m)) {
      data.models.push(m);
      newModels.push(m);
    }
  }

  await saveData(data);

  const newModelMsg = newModels.length
    ? `\n🆕 เพิ่มรุ่นใหม่อัตโนมัติ: ${newModels.join(", ")}`
    : "";

  await sendMessage(TOKEN, chatId,
    `✅ <b>เพิ่มสินค้าสำเร็จ</b>\n\n📦 ${escapeHtml(newProduct.name)}\n🆔 <code>${newProduct.id}</code>${newModelMsg}`
  );
}

async function deleteProduct(chatId, id) {
  if (!id) {
    await sendMessage(TOKEN, chatId,
      "❌ ระบุ ID หรือลำดับ เช่น <code>/delete 3</code>"
    );
    return;
  }

  const data = (await loadData()) || freshDefaults();

  let target;
  const num = parseInt(id, 10);
  if (!isNaN(num) && num >= 1 && num <= data.products.length && String(num) === id) {
    target = data.products[num - 1];
  } else {
    target = data.products.find(p => p.id === id);
  }

  if (!target) {
    await sendMessage(TOKEN, chatId, `❌ ไม่พบสินค้า: <code>${escapeHtml(id)}</code>`);
    return;
  }

  data.products = data.products.filter(p => p.id !== target.id);

  if (target.image?.startsWith("/api/image?id=")) {
    const imgId = new URL("http://x" + target.image).searchParams.get("id");
    if (imgId) await deleteImage(imgId);
  }

  await saveData(data);
  await sendMessage(TOKEN, chatId, `✅ ลบสินค้า "<b>${escapeHtml(target.name)}</b>" แล้ว`);
}

async function listModels(chatId) {
  const data = (await loadData()) || freshDefaults();
  const list = data.models.map(m => `• ${escapeHtml(m)}`).join("\n");
  await sendMessage(TOKEN, chatId,
    `🏍 <b>รุ่นรถทั้งหมด (${data.models.length})</b>\n\n${list || "ยังไม่มีรุ่น"}`
  );
}

async function addModel(chatId, name) {
  if (!name) {
    await sendMessage(TOKEN, chatId, "❌ ระบุชื่อรุ่น เช่น <code>/addmodel CB650R</code>");
    return;
  }
  const data = (await loadData()) || freshDefaults();
  if (data.models.includes(name)) {
    await sendMessage(TOKEN, chatId, `⚠️ มีรุ่น "<b>${escapeHtml(name)}</b>" อยู่แล้ว`);
    return;
  }
  data.models.push(name);
  await saveData(data);
  await sendMessage(TOKEN, chatId, `✅ เพิ่มรุ่น "<b>${escapeHtml(name)}</b>" แล้ว`);
}

async function delModel(chatId, name) {
  if (!name) {
    await sendMessage(TOKEN, chatId, "❌ ระบุชื่อรุ่น");
    return;
  }
  const data = (await loadData()) || freshDefaults();
  if (!data.models.includes(name)) {
    await sendMessage(TOKEN, chatId, `❌ ไม่พบรุ่น "<b>${escapeHtml(name)}</b>"`);
    return;
  }
  data.models = data.models.filter(m => m !== name);
  await saveData(data);
  await sendMessage(TOKEN, chatId, `✅ ลบรุ่น "<b>${escapeHtml(name)}</b>" แล้ว`);
}

async function resetData(chatId) {
  await saveData(freshDefaults());
  await sendMessage(TOKEN, chatId, "🔄 รีเซ็ตข้อมูลกลับเป็นค่าเริ่มต้นแล้ว");
}

/* ============================================================ */

function parseProductFields(lines) {
  const out = {};
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const m = line.match(/^([^:：]+?)[:：]\s*(.+)$/);
    if (!m) continue;
    const key = m[1].trim().toLowerCase();
    const value = m[2].trim();

    if (["ชื่อ", "name", "title"].includes(key)) out.name = value;
    else if (["รายละเอียด", "อธิบาย", "desc", "description"].includes(key)) out.description = value;
    else if (["ลิงก์", "ลิงค์", "link", "url"].includes(key)) out.link = value;
    else if (["หมวด", "หมวดหมู่", "category", "cat"].includes(key)) out.category = value;
    else if (["รุ่น", "รุ่นรถ", "models", "model"].includes(key))
      out.models = value.split(/[,，、]/).map(s => s.trim()).filter(Boolean);
    else if (["ป้าย", "ตรา", "badge", "tag"].includes(key)) out.badge = value;
    else if (["รูป", "ภาพ", "image", "img", "photo"].includes(key)) out.image = value;
    else if (["ราคา", "price"].includes(key)) {
      const n = parseFloat(value.replace(/[,฿\s]/g, ""));
      if (!isNaN(n)) out.price = n;
    }
    else if (["ราคาเดิม", "ราคาปกติ", "original", "originalprice"].includes(key)) {
      const n = parseFloat(value.replace(/[,฿\s]/g, ""));
      if (!isNaN(n)) out.originalPrice = n;
    }
    else if (["ดาว", "rating", "stars"].includes(key)) {
      const n = parseFloat(value);
      if (!isNaN(n)) out.rating = Math.max(0, Math.min(5, n));
    }
    else if (["ยอดขาย", "sold"].includes(key)) {
      const n = parseFloat(value.replace(/[k,\s]/gi, ""));
      if (!isNaN(n)) out.sold = n;
    }
    else if (["ส่งฟรี", "freeshipping", "free"].includes(key)) {
      out.freeShipping = /^(ใช่|yes|true|y|1)$/i.test(value);
    }
  }
  return out;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function randomId(len = 6) {
  return Math.random().toString(36).slice(2, 2 + len);
}
