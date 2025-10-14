import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// 🔑 Tu token de verificación de Meta
const VERIFY_TOKEN = "token888cargo";

// ✅ 1. Validar webhook (Facebook → Render)
app.get("/", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("✅ Verificación exitosa con Meta");
    res.status(200).send(challenge);
  } else {
    console.log("❌ Error en token de verificación");
    res.sendStatus(403);
  }
});

// 📩 2. Recibir mensajes reales y reenviarlos a Make
app.post("/", async (req, res) => {
  console.log("📨 Nuevo evento recibido de WhatsApp:", JSON.stringify(req.body, null, 2));

  // Cambia esta URL por la de tu Webhook en Make
  const MAKE_WEBHOOK_URL = "https://hook.us2.make.com/o5y1urrv7kq1lrb06phlxofd9k6fr51k";

  try {
    await fetch(MAKE_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });
    console.log("➡️ Reenviado correctamente a Make");
  } catch (error) {
    console.error("❌ Error reenviando a Make:", error);
  }

  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Webhook 888Cargo activo en puerto ${PORT}`));
