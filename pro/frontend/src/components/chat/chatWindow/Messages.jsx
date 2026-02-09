import React, {
  useContext,
  useEffect,
  useState,
  useRef
} from "react";
import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import { ChatContext } from "../../../context/ChatContext";
import { connectSocket } from "../../../utils/socket";

export default function Messages() {
  const { selectedUser } = useContext(ChatContext);

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const loggedUser = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // 🔥 IMPORTANT: scrollable container ref
  const messageContainerRef = useRef(null);

  // 🔥 scroll ONLY inside message box
  const scrollToBottom = () => {
    const el = messageContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  };

  // 1️⃣ FETCH OLD MESSAGES
  useEffect(() => {
    if (!selectedUser?.email || !loggedUser?.email) {
      setMessages([]);
      return;
    }

    const fetchMessages = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `http://localhost:8080/api/auth/messages/chat?user1=${loggedUser.email}&user2=${selectedUser.email}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setMessages(data);
      } catch (err) {
        console.error("Fetch messages error:", err);
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [selectedUser?.email, loggedUser?.email, token]);

  // 2️⃣ SOCKET RECEIVE
  useEffect(() => {
    if (!selectedUser || !loggedUser) return;

    connectSocket((newMsg) => {
      const isCurrentChat =
        (newMsg.senderId === loggedUser.email &&
          newMsg.receiverId === selectedUser.email) ||
        (newMsg.senderId === selectedUser.email &&
          newMsg.receiverId === loggedUser.email);

      if (isCurrentChat) {
        setMessages((prev) => [...prev, newMsg]);
      }
    });
  }, [selectedUser?.email, loggedUser?.email]);

  // 🔥 AUTO SCROLL (ONLY MESSAGE BOX)
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 3️⃣ DELETE MESSAGE
  const deleteMessage = async (messageId) => {
    if (!messageId) return;

    try {
      const res = await fetch(
        `http://localhost:8080/api/auth/messages/${messageId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!res.ok) throw new Error("Delete failed");

      setMessages((prev) =>
        prev.filter((m) => m.id !== messageId)
      );
    } catch (err) {
      console.error("Delete message error:", err);
    }
  };

  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        Select a user to start chatting
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      <ChatHeader />

      {/* 🔥 ONLY THIS BOX SCROLLS */}
      <div
        ref={messageContainerRef}
        className="flex-1 p-4 overflow-y-auto space-y-2"
      >
        {loading && (
          <p className="text-gray-400 text-center">
            Loading messages...
          </p>
        )}

        {!loading &&
          messages.map((m) => (
            <MessageBubble
              key={m.id}
              msg={{
                id: m.id,
                text: m.message,
                me: m.senderId === loggedUser.email,
                time: m.createdAt
              }}
              onDelete={deleteMessage}
            />
          ))}
      </div>

      <MessageInput />
    </div>
  );
}