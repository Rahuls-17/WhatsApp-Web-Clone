// controllers/messageController.js
import Message from "../models/Message.js";

// Send new message from UI
export const sendMessage = async (req, res) => {
  try {
    const { from, to, text } = req.body;
    if (!from || !to || !text) {
      return res.status(400).json({ error: "from, to, and text are required" });
    }

    const chatId = [from, to].sort().join("_"); // always same for this pair

    const message = await Message.create({
      chatId,
      participants: [from, to],
      from,
      to,
      text,
      timestamp: new Date(),
      status: "sent",
    });

    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all messages for a chat
export const getMessages = async (req, res) => {
  try {
    const { chatId } = req.params;
    const messages = await Message.find({ chatId }).sort({
      timestamp: 1,
    });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all conversations for a user (chat list)
export const getConversations = async (req, res) => {
  try {
    const userId = req.params.userId;

    const conversations = await Message.aggregate([
      { $match: { participants: { $in: [userId] } } },
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: "$chatId",
          participants: { $first: "$participants" },
          lastMessage: { $first: "$text" },
          lastTimestamp: { $first: "$timestamp" },
        },
      },
      { $sort: { lastTimestamp: -1 } },
    ]);

    res.json(conversations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
