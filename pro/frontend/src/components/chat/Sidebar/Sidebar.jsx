import React, { useEffect, useState, useContext } from "react";
import ChatItem from "./ChatItem";
import SearchBar from "./SearchBar";
import { ChatContext } from "../../../context/ChatContext";

export default function Sidebar() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const { selectedUser, setSelectedUser } = useContext(ChatContext);

  const token = localStorage.getItem("token");
  const loggedUser = JSON.parse(localStorage.getItem("user")); 

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/auth/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users
    .filter((u) => u.email !== loggedUser?.email)
    .filter((u) =>
      u.name?.toLowerCase().includes(search.toLowerCase())
    );

  return (
    // 🔥 ONLY CHANGE: h-full added
    <div className="w-1/4 h-full bg-gray-800 border-r border-gray-700 flex flex-col">
      
      {/* Header */}
      <div className="p-4 text-xl font-bold text-white">
        Chats
      </div>

      {/* Search */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* ✅ Scrollable user list */}
      <div className="flex-1 overflow-y-auto">
        {loading && (
          <p className="p-4 text-gray-400">Loading users...</p>
        )}

        {!loading && filteredUsers.length === 0 && (
          <p className="p-4 text-gray-400">No users found</p>
        )}

        {!loading &&
          filteredUsers.map((u) => (
            <ChatItem
              key={u.email}
              user={u}
              isActive={selectedUser?.email === u.email}
              onClick={() => setSelectedUser(u)}
            />
          ))}
      </div>
    </div>
  );
}