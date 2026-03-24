import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getGroupById, joinGroup } from "../services/api";

export default function GroupDetails() {
  const { groupId } = useParams();
  const nav = useNavigate();

  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  // 🔄 Fetch group
  const fetchGroup = async () => {
    try {
      const data = await getGroupById(groupId);
      console.log("GROUP DATA:", data); // debug
      setGroup(data);
    } catch (err) {
      console.error("Error fetching group:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroup();
  }, [groupId]);

  // ➕ Join group
  const handleJoin = async () => {
    try {
      setJoining(true);
      await joinGroup(groupId, "Anisha"); // later replace with logged-in user
      alert("Joined group successfully!");

      // refresh group data
      await fetchGroup();
    } catch (err) {
      console.error(err);
      alert("Failed to join group");
    } finally {
      setJoining(false);
    }
  };

  // ⏳ Loading
  if (loading) {
    return (
      <p className="text-white text-center mt-10">Loading...</p>
    );
  }

  // ❌ Not found
  if (!group) {
    return (
      <p className="text-white text-center mt-10">Group not found</p>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white p-4 flex flex-col max-w-md mx-auto">

      {/* 🔙 Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={() => nav("/home")}
          className="mr-3 text-gray-300 hover:text-white"
        >
          ← Back
        </button>
      </div>

      {/* 📌 Group Info */}
      <div className="bg-[#1e293b] rounded-xl p-4 shadow-lg mb-6">
        <h2 className="text-xl font-bold">
          {group.subject || "No Subject"}
        </h2>

        <p className="text-gray-400">
          {group.college || "No College"}
        </p>

        <p className="mt-2 text-sm">
          👥 {group.members?.length || 0} Members
        </p>
      </div>

      {/* 👥 Members List */}
      <div className="bg-[#1e293b] rounded-xl p-4 shadow-lg mb-6">
        <h3 className="font-semibold mb-2">Members List</h3>

        {group.members && group.members.length > 0 ? (
          <ul className="list-disc list-inside">
            {group.members.map((member, idx) => (
              <li key={idx}>{member}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 text-sm">
            No members yet
          </p>
        )}
      </div>

      {/* 🔘 Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleJoin}
          disabled={joining}
          className={`flex-1 py-2 rounded-lg transition ${
            joining
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {joining ? "Joining..." : "Join Group"}
        </button>

        <button
          onClick={() => nav(`/chat/${groupId}`)}
          className="flex-1 bg-blue-500 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Enter Chat
        </button>
      </div>
    </div>
  );
}