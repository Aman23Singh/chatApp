
import React from "react";
import Sidebar from "../Sidebar/Sidebar";
import Messages from "../chatWindow/Messages";
import { ChatProvider } from "../../../context/ChatContext";

export default function ChatLayout() {
  return (
    <ChatProvider>
      <div className="h-screen pt-20 flex bg-gray-900 text-white overflow-hidden">
        <Sidebar />
        <Messages />
      </div>
    </ChatProvider>
  );
}