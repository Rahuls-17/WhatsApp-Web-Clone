//routes/messageRoutes.js
import express from "express";
import {
  sendMessage,
  getMessages,
  getConversations,
} from "../controllers/messageController.js";

const router = express.Router();

//  Send a new message
router.post("/", sendMessage);

// get all the chats
router.get("/conversations/:userId", getConversations);

//  Get all messages for a chat
router.get("/:chatId", getMessages);

export default router;
