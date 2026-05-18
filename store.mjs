// ===========================================
// Netlify Blobs — Storage Layer
// ===========================================
// ใช้ Netlify Blobs เป็น Key-Value Store
// - products-data: เก็บ JSON ของสินค้า + รุ่นรถ
// - product-images: เก็บไฟล์รูปภาพที่อัปโหลดผ่าน Telegram
// ===========================================

import { getStore } from "@netlify/blobs";

const PRODUCTS_KEY = "main";

function productsStore() {
  return getStore({ name: "products-data", consistency: "strong" });
}

function imagesStore() {
  return getStore({ name: "product-images" });
}

/* ---------- Products data ---------- */
export async function loadData() {
  try {
    const store = productsStore();
    const data = await store.get(PRODUCTS_KEY, { type: "json" });
    return data || null;
  } catch (e) {
    console.error("loadData error:", e.message);
    return null;
  }
}

export async function saveData(data) {
  const store = productsStore();
  await store.setJSON(PRODUCTS_KEY, data);
}

/* ---------- Images ---------- */
export async function saveImage(id, buffer, contentType = "image/jpeg") {
  const store = imagesStore();
  await store.set(id, buffer, { metadata: { contentType } });
}

export async function getImage(id) {
  const store = imagesStore();
  const result = await store.getWithMetadata(id, { type: "arrayBuffer" });
  return result; // { data, metadata } | null
}

export async function deleteImage(id) {
  try {
    const store = imagesStore();
    await store.delete(id);
  } catch (e) {
    console.warn("deleteImage failed:", e.message);
  }
}
