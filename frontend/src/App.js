import React, { useState } from "react";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import "./styles/whatsapp.css";

const LOGGED_IN_USER_ID = "918329446654";

export default function App() {
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [selectedContactId, setSelectedContactId] = useState(null);

  const handleChatSelect = (chatId, contactId) => {
    setSelectedChatId(chatId);
    setSelectedContactId(contactId);
  };

  const handleBack = () => {
    setSelectedChatId(null);
    setSelectedContactId(null);
  };

  return (
    <div className="wa-app-container">
      {/* Sidebar (full screen on mobile when no chat) */}
      <aside
        className={`wa-sidebar ${
          selectedChatId ? "wa-sidebar-mobile-hidden" : ""
        }`}
      >
        <ChatList userId={LOGGED_IN_USER_ID} onSelectChat={handleChatSelect} />
      </aside>

      {/* Main chat area – only render if chat selected */}
      {selectedChatId && (
        <main className="wa-main">
          <ChatWindow
            chatId={selectedChatId}
            userId={LOGGED_IN_USER_ID}
            contactId={selectedContactId}
            onBack={handleBack}
          />
        </main>
      )}
    </div>
  );
}
