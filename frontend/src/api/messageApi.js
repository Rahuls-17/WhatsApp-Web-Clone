// src/api/messageApi.js
import axios from "axios";

const BASE_URL = "https://whatsapp-web-clone-backend-da6k.onrender.com/api"; // change to deployed URL when hosting

// Get all messages for a chat
export const getMessages = async (chatId) => {
  try {
    const res = await axios.get(`${BASE_URL}/messages/${chatId}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching messages:", error);
    throw error;
  }
};

// Send a new message
export const sendMessage = async ({ from, to, text }) => {
  /*
    Example:
    sendMessage({
      from: "918329446654",
      to: "929967673820",
      text: "Hello Neha!"
    })
  */
  try {
    const res = await axios.post(`${BASE_URL}/messages`, { from, to, text });
    return res.data;
  } catch (error) {
    console.error("Error sending message:", error);
    throw error;
  }
};

// Get all conversations for sidebar
export const getConversations = async (userId) => {
  try {
    const res = await axios.get(`${BASE_URL}/messages/conversations/${userId}`);
    return res.data;
  } catch (error) {
    console.error("Error getting all the conversations:", error);
    throw error;
  }
};

// Process webhook payload (simulate incoming messages)
export const processWebhook = async (payload) => {
  try {
    const res = await axios.post(`${BASE_URL}/webhook`, payload);
    return res.data;
  } catch (error) {
    console.error("Error processing webhook:", error);
    throw error;
  }
};
