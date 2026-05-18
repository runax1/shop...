// ===========================================
// Telegram Bot API Helpers
// ===========================================

const TG_API = "https://api.telegram.org/bot";

export async function sendMessage(token, chatId, text, options = {}) {
  try {
    const res = await fetch(`${TG_API}${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
        ...options
      })
    });
    return await res.json();
  } catch (e) {
    console.error("sendMessage error:", e.message);
    return { ok: false, error: e.message };
  }
}

export async function getFile(token, fileId) {
  const res = await fetch(`${TG_API}${token}/getFile?file_id=${encodeURIComponent(fileId)}`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.description || "getFile failed");
  return json.result; // { file_id, file_unique_id, file_size, file_path }
}

export async function downloadFile(token, filePath) {
  const url = `https://api.telegram.org/file/bot${token}/${filePath}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download failed: ${res.status}`);
  return await res.arrayBuffer();
}

export function inferImageContentType(filePath) {
  const ext = filePath.split(".").pop()?.toLowerCase() || "jpg";
  const map = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif"
  };
  return map[ext] || "image/jpeg";
}
