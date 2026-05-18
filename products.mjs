// ===========================================
// GET /api/products
// คืนค่า { products, models } ให้ frontend
// ===========================================

import { loadData } from "../lib/store.mjs";
import { DEFAULT_PRODUCTS, DEFAULT_MODELS } from "../lib/defaults.mjs";

export default async () => {
  try {
    const data = await loadData();
    const products = (data?.products?.length ? data.products : DEFAULT_PRODUCTS);
    const models   = (data?.models?.length   ? data.models   : DEFAULT_MODELS);

    return new Response(JSON.stringify({ products, models }), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=30, s-maxage=30",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (e) {
    console.error("products endpoint error:", e);
    return new Response(JSON.stringify({
      products: DEFAULT_PRODUCTS,
      models: DEFAULT_MODELS,
      _error: e.message
    }), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
  }
};
