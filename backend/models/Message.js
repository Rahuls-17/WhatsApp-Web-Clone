// models/Message.js
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    messageId: { type: String, unique: true, sparse: true }, // WhatsApp's message id (for statuses)
    chatId: { type: String, required: true }, // generated from both participants
    participants: [{ type: String, required: true }], // [user1, user2]
    from: { type: String, required: true }, // sender's wa_id
    to: { type: String, required: true }, // receiver's wa_id
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["sent", "delivered", "read"],
      default: "sent",
    },
  },
  { timestamps: true }
);

// Use "processed_messages" as collection name
export default mongoose.model("Message", messageSchema, "processed_messages");
