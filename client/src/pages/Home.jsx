
import { useEffect, useState } from "react";
import { getGroups, joinGroup } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [groups, setGroups] = useState([]);
  const [expanded, setExpanded] = useState(null); // track which card is expanded
  const nav = useNavigate();

  // Fetch groups
  const fetchGroups = async () => {
    try {
      const data = await getGroups();
      setGroups(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  // Join group
  const handleJoin = async (id) => {
    try {
      await joinGroup(id, "Anisha");
      alert("Joined successfully");
      fetchGroups();
    } catch (err) {
      console.error(err);
      alert("Join failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">📘 StudySync</h1>
        {/* Profile Button linking to /profile */}
        <button
          className="bg-blue-600 px-4 py-2 rounded-lg"
          onClick={() => nav("/profile")}
        >
          Profile
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search group"
        className="w-full mb-4 p-3 rounded-lg bg-[#1e293b] text-white placeholder-gray-400"
      />

      {/* Create */}
      <button
        onClick={() => nav("/create")}
        className="w-full bg-blue-600 py-3 rounded-lg mb-6"
      >
        + Create Group
      </button>

      {/* Groups */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {groups.length === 0 ? (
          <p className="text-center text-gray-400">No groups available</p>
        ) : (
          groups.map((g) => {
            const isExpanded = expanded === g._id;
            return (
              <div
                key={g._id}
                className="bg-[#1e293b] p-4 rounded-xl shadow-lg transition-all duration-300"
              >
                {/* Basic Info */}
                <h2 className="text-lg font-bold">{g.subject}</h2>
                <p className="text-sm mt-1">👥 {g.members?.length || 0} Members</p>

                {/* Buttons */}
                <div className="flex justify-between mt-3">
                  <button
                    onClick={() => handleJoin(g._id)}
                    className="bg-green-500 px-4 py-2 rounded-lg hover:bg-green-600 transition"
                  >
                    Join
                  </button>

                  <button
                    onClick={() => nav(`/chat/${g._id}`)}
                    className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                  >
                    Open Chat
                  </button>
                </div>

                {/* View Details */}
                <button
                  onClick={() => setExpanded(isExpanded ? null : g._id)}
                  className="mt-3 text-sm text-gray-300 hover:text-white underline"
                >
                  {isExpanded ? "Hide Details" : "View Details"}
                </button>

                {/* Animated Details Card */}
                <div
                  className={`overflow-hidden transition-all duration-500 mt-3 ${
                    isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="p-3 bg-[#2a3345] rounded-lg">
                    <p className="text-sm text-gray-400 mb-2">
                      College: {g.college || "Unknown College"}
                    </p>
                    <h4 className="font-semibold mb-1">Members:</h4>
                    {g.members && g.members.length > 0 ? (
                      <ul className="list-disc list-inside text-sm text-gray-300">
                        {g.members.map((m, idx) => (
                          <li key={idx}>{m}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-400 text-sm">No members yet</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}