
import { useEffect, useState } from "react";
import { getGroups, joinGroup } from "../services/api";
import { useNavigate } from "react-router-dom";
import { FaUserFriends, FaUniversity, FaComments } from "react-icons/fa";

export default function Home() {
  const [groups, setGroups] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch] = useState("");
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
      const data = await joinGroup(id, "Anisha");
      console.log("Join response:", data);
      alert(data.message || "Joined successfully");
      fetchGroups();
    } catch (err) {
      console.error(err);
      alert(err.message || "Join failed");
    }
  };

  // Filter groups
  const filteredGroups = groups.filter((g) =>
    `${g.subject} ${g.college || ""}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-extrabold tracking-wide">📘 StudySync</h1>
        <button
          className="bg-gradient-to-r from-blue-500 to-blue-600 px-5 py-2 rounded-lg shadow-md hover:scale-105 transition-transform"
          onClick={() => nav("/profile")}
        >
          Profile
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search group"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-6 p-3 rounded-xl bg-[#1e293b] text-white placeholder-gray-400 outline-none shadow-inner"
      />

      {/* Create Group */}
      <button
        onClick={() => nav("/create")}
        className="w-full bg-gradient-to-r from-green-500 to-green-600 py-3 rounded-xl mb-6 shadow-md hover:scale-105 transition-transform"
      >
        + Create Group
      </button>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGroups.length === 0 ? (
          <p className="text-center text-gray-400 col-span-full">
            No groups found
          </p>
        ) : (
          filteredGroups.map((g) => {
            const isExpanded = expanded === g._id;
            return (
              <div
                key={g._id}
                className="bg-[#1e293b] p-5 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 relative"
              >
                {/* Subject */}
                <h2 className="text-xl font-bold mb-2">{g.subject}</h2>

                {/* Members & College */}
                <div className="flex items-center gap-4 text-gray-300 mb-4">
                  <div className="flex items-center gap-1">
                    <FaUserFriends /> {g.members?.length || 0}
                  </div>
                  <div className="flex items-center gap-1">
                    <FaUniversity /> {g.college || "Unknown College"}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-between mt-2">
                  <button
                    onClick={() => handleJoin(g._id)}
                    className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 px-4 py-2 rounded-xl hover:scale-105 transition-transform"
                  >
                    Join
                  </button>

                  <button
                    onClick={() => nav(`/chat/${g._id}`)}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-2 rounded-xl hover:scale-105 transition-transform"
                  >
                    <FaComments /> Chat
                  </button>
                </div>

                {/* Expand Details */}
                <button
                  onClick={() => setExpanded(isExpanded ? null : g._id)}
                  className="mt-4 text-sm text-gray-400 hover:text-white underline"
                >
                  {isExpanded ? "Hide Details" : "View Details"}
                </button>

                {/* Animated Details */}
                <div
                  className={`overflow-hidden transition-all duration-500 mt-3 ${
                    isExpanded ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="p-3 bg-[#2a3345] rounded-xl">
                    <h4 className="font-semibold mb-2 text-gray-300">Members:</h4>
                    {g.members && g.members.length > 0 ? (
                      <ul className="list-disc list-inside text-gray-300 text-sm">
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