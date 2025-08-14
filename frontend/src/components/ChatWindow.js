//src/components/ChatWindow.js
import React, { useEffect, useState, useRef } from "react";
import { getMessages, sendMessage } from "../api/messageApi";
import "../styles/whatsapp.css";

const TickIcon = ({ type }) => {
  if (type === "read") {
    return (
      <svg className="wa-tick-icon wa-tick-blue" viewBox="0 0 24 24">
        <path
          fill="none"
          strokeWidth="2"
          d="M1.5 13.5 L6.5 18.5 L14.5 7.5 M9.5 13.5 L14.5 18.5 L22.5 6.5"
        />
      </svg>
    );
  } else if (type === "delivered") {
    return (
      <svg className="wa-tick-icon wa-tick-grey" viewBox="0 0 24 24">
        <path
          fill="none"
          strokeWidth="2"
          d="M1.5 13.5 L6.5 18.5 L14.5 7.5 M9.5 13.5 L14.5 18.5 L22.5 6.5"
        />
      </svg>
    );
  }
  return (
    <svg className="wa-tick-icon wa-tick-grey" viewBox="0 0 24 24">
      <path fill="none" strokeWidth="2" d="M2 13 L6.5 17.5 L14 7" />
    </svg>
  );
};

export default function ChatWindow({ chatId, userId, contactId, onBack }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [isAtBottom, setIsAtBottom] = useState(true);
  const messagesEndRef = useRef(null);
  const msgAreaRef = useRef(null);

  // Watch user scroll position
  useEffect(() => {
    const el = msgAreaRef.current;
    if (!el) return;
    const handleScroll = () => {
      const threshold = 60; // px from bottom
      const nearBottom =
        el.scrollHeight - el.scrollTop - el.clientHeight < threshold;
      setIsAtBottom(nearBottom);
    };
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  // Poll messages every second
  useEffect(() => {
    if (!chatId) return;
    const fetchMessages = async () => {
      try {
        const data = await getMessages(chatId);
        setMessages((prev) => {
          // avoid resetting state if same messages
          if (JSON.stringify(prev) !== JSON.stringify(data)) {
            return data;
          }
          return prev;
        });
      } catch (err) {
        console.error("Error fetching messages", err);
      }
    };
    fetchMessages();
    const interval = setInterval(fetchMessages, 1000);
    return () => clearInterval(interval);
  }, [chatId]);

  // Auto-scroll **only** if user was already at bottom
  useEffect(() => {
    if (isAtBottom) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isAtBottom]);

  const handleSend = async () => {
    if (!text.trim() || !chatId) return;
    try {
      const newMsg = await sendMessage({
        from: userId,
        to: contactId,
        text: text.trim(),
      });
      setMessages((prev) => [...prev, newMsg]);
      setText("");
      // force scroll after sending
      setTimeout(
        () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }),
        50
      );
    } catch (err) {
      console.error("Error sending message", err);
    }
  };

  if (!chatId) {
    return (
      <div className="wa-chat-placeholder">
        Select a chat from the left to start messaging
      </div>
    );
  }

  return (
    <div className="wa-chat-window">
      {/* Header */}
      <div className="wa-chat-header">
        <button className="wa-back-btn" onClick={onBack}>
          ←
        </button>
        <img
          src={`https://ui-avatars.com/api/?name=${contactId}&background=00a884&color=fff`}
          alt={contactId}
          className="wa-chat-header-avatar"
        />
        <span className="wa-chat-header-name">{contactId}</span>
      </div>

      {/* Messages */}
      <div className="wa-msg-area" ref={msgAreaRef}>
        {messages.map((msg) => (
          <div
            key={msg._id || msg.id}
            className={`wa-msg-row ${
              msg.from === userId ? "wa-msg-out" : "wa-msg-in"
            }`}
          >
            <div className="wa-msg-bubble">
              <div>{msg.text}</div>
              <div className="wa-msg-meta">
                {new Date(msg.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                {msg.from === userId && (
                  <TickIcon type={msg.status || "sent"} />
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Send area */}
      <div className="wa-send-area">
        <input
          className="wa-send-input"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button className="wa-send-btn" onClick={handleSend}>
          ➤
        </button>
      </div>
    </div>
  );
}
