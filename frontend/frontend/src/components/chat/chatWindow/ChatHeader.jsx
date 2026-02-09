
import React, { useContext } from "react";
import { ChatContext } from "../../../context/ChatContext";

export default function ChatHeader() {
  const { selectedUser } = useContext(ChatContext);

  if (!selectedUser) {
    return (
      <div className="p-4 bg-gray-800 border-b border-gray-700">
        Select a chat
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-800 border-b border-gray-700 font-semibold">
      {selectedUser.name} ({selectedUser.email})
    </div>
  );
}
