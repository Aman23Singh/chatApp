import React, { useState, useContext } from "react";
import { ChatContext } from "../../../context/ChatContext";
import { sendMessageSocket } from "../../../utils/socket"; // ✅ socket import

export default function MessageInput() {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  const { selectedUser } = useContext(ChatContext);
  const loggedUser = JSON.parse(localStorage.getItem("user"));

  const sendMessage = () => {
    if (!text.trim() || !selectedUser || !loggedUser) return;

    // 🔥 REAL-TIME SEND (WebSocket)
    sendMessageSocket({
      senderId: loggedUser.email,
      receiverId: selectedUser.email,
      message: text
    });

    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="p-3 bg-gray-800 flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 px-3 py-2 rounded bg-gray-700 outline-none"
        placeholder="Type message..."
        disabled={sending}
      />

      <button
        onClick={sendMessage}
        disabled={sending}
        className="bg-blue-500 px-4 rounded disabled:opacity-50"
      >
        Send
      </button>
    </div>
  );
}