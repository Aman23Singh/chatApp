import React, { useState } from "react";

export default function MessageBubble({ msg, onDelete }) {
  const [showDelete, setShowDelete] = useState(false);

  const formatTime = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (typeof onDelete !== "function") return;
    onDelete(msg.id);
    setShowDelete(false);
  };

  return (
    <div
      className={`max-w-xs px-3 py-2 rounded-lg text-sm relative
        ${msg.me ? "bg-blue-500 ml-auto text-white" : "bg-gray-700 text-white"}
      `}
    >
      {/* ⋮ menu */}
      {msg.me && !showDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowDelete(true);
          }}
          className="absolute top-1 right-1 text-white/70 hover:text-white
                     text-lg px-1 rounded"
        >
          ⋮
        </button>
      )}

      {/* Message OR Delete confirmation */}
      {!showDelete ? (
        <>
          <div className="pr-4">{msg.text}</div>

          <div className="text-[10px] text-gray-200 text-right mt-1">
            {formatTime(msg.time)}
          </div>
        </>
      ) : (
        <div className="flex items-center justify-between gap-2 mt-1">
          <span className="text-xs text-white/90">Delete this message?</span>

          <div className="flex gap-2">
            <button
              onClick={handleDelete}
              className="text-xs px-2 py-0.5 rounded bg-red-500 hover:bg-red-600"
            >
              Delete
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowDelete(false);
              }}
              className="text-xs px-2 py-0.5 rounded bg-white/20 hover:bg-white/30"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}