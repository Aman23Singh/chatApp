import React from "react";

export default function ChatItem({ user, onClick, isActive }) {
  return (
    <div
      onClick={onClick}
      className={`p-3 cursor-pointer border-b border-gray-700
        ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`}
    >
      {user.name}
    </div>
  );
}