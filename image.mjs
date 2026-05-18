// ===========================================
// GET /api/image?id=xxx
// คืนค่ารูปภาพจาก Netlify Blobs
// ===========================================

import { getImage } from "../lib/store.mjs";

export default async (req) => {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) {
      return new Response("Bad request", { status: 400 });
    }

    const result = await getImage(id);
    if (!result || !result.data) {
      return new Response("Not found", { status: 404 });
    }

    return new Response(result.data, {
      status: 200,
      headers: {
        "Content-Type": result.metadata?.contentType || "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (e) {
    console.error("image endpoint error:", e);
    return new Response("Server error", { status: 500 });
  }
};
