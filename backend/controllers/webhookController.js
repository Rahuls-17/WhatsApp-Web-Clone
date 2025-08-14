// controllers/webhookController.js
import Message from "../models/Message.js";

export const processWebhook = async (req, res) => {
  try {
    const payload = req.body;

    const entries = payload?.metaData?.entry || [];
    if (!entries.length) {
      return res.status(400).json({ error: "No entries in payload" });
    }

    for (const entry of entries) {
      const changes = entry.changes || [];
      for (const change of changes) {
        const field = change.field;
        const value = change.value;

        if (field === "messages" && value) {
          // Handle new incoming messages
          if (Array.isArray(value.messages)) {
            for (const msg of value.messages) {
              const from = msg.from;
              const to = value.metadata?.display_phone_number || "me";
              const chatId = [from, to].sort().join("_");

              // Avoid duplicates
              const existing = await Message.findOne({ messageId: msg.id });
              if (!existing) {
                await Message.create({
                  messageId: msg.id,
                  chatId,
                  participants: [from, to],
                  from,
                  to,
                  text: msg.text?.body || "",
                  timestamp: new Date(parseInt(msg.timestamp) * 1000),
                  status: "sent",
                });
              }
            }
          }

          // Handle status updates
          if (Array.isArray(value.statuses)) {
            for (const statusUpdate of value.statuses) {
              const msgId = statusUpdate.id || statusUpdate.meta_msg_id;
              if (msgId) {
                await Message.findOneAndUpdate(
                  { messageId: msgId },
                  { status: statusUpdate.status },
                  { new: true }
                );
              }
            }
          }
        }
      }
    }

    res.json({ success: true, message: "Webhook processed successfully" });
  } catch (error) {
    console.error("Error processing webhook:", error);
    res.status(500).json({ error: "Failed to process webhook" });
  }
};
