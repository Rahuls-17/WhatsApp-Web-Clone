//src/components/ChatList.js
import React, { useEffect, useState } from "react";
import { getConversations } from "../api/messageApi";
import "./../styles/whatsapp.css";

export default function ChatList({ userId, onSelectChat }) {
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    const fetchChats = async () => {
      const data = await getConversations(userId);
      setConversations(data);
    };
    fetchChats();
    const interval = setInterval(fetchChats, 1500); // Poll every 1.5s
    return () => clearInterval(interval);
  }, [userId]);

  // Format time like WhatsApp Web
  const formatTime = (dt) => {
    const date = new Date(dt);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="wa-chat-list">
      <div className="wa-sidebar-header">Chats</div>
      {conversations.map((chat) => {
        const contact =
          chat.participants.find((p) => p !== userId) || "Unknown";
        return (
          <div
            key={chat._id}
            className="wa-chat-list-item"
            onClick={() => onSelectChat(chat._id, contact)}
          >
            <img
              src={`https://ui-avatars.com/api/?name=${contact}&background=00a884&color=fff`}
              alt={contact}
              className="wa-chat-avatar"
            />
            <div className="wa-chat-list-info">
              <div className="wa-chat-list-name">{contact}</div>
              <div className="wa-chat-list-msg">{chat.lastMessage}</div>
            </div>
            <div className="wa-chat-list-date">
              {formatTime(chat.lastTimestamp)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
