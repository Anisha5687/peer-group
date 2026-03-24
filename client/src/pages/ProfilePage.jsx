import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Profile() {
  const nav = useNavigate();

  const [user, setUser] = useState({
    name: "Anisha Sharma",
    email: "anisha@gmail.com",
    college: "Panimalar College",
    department: "Computer Science",
    image: null,
    joinedGroups: ["DSA Prep", "Maths Revision"]
  });

  const [isOpen, setIsOpen] = useState(false);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUser({ ...user, image: URL.createObjectURL(file) });
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0f2a] to-[#1b0f3b] text-white px-4 pb-10">

      {/* NAVBAR */}
      <div className="flex justify-between items-center py-4">
        <h1 className="text-xl font-bold">StudySync</h1>
        <div className="flex gap-3">
          <div className="bg-white/20 p-2 rounded-full">🔔</div>
          <div className="bg-white/20 p-2 rounded-full">⚙️</div>
        </div>
      </div>

      {/* PROFILE CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 text-center shadow-lg"
      >
        {/* IMAGE */}
        <div className="flex justify-center mb-3 relative">
          <label className="cursor-pointer">
            <div className="p-1 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500">
              <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center overflow-hidden">
                {user.image ? (
                  <img src={user.image} alt="profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl text-black">A</span>
                )}
              </div>
            </div>

            <input type="file" hidden onChange={handleImageUpload} />
          </label>
        </div>

        <h2 className="text-2xl font-bold">{user.name}</h2>
        <p className="text-gray-300 mt-1">Student at {user.college}</p>

        <button
          onClick={() => setIsOpen(true)}
          className="mt-5 px-6 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:scale-105 transition"
        >
          Edit Profile
        </button>

        {/* INFO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <InfoCard title="Username" value="@anisha" />
          <InfoCard title="Email" value={user.email} />
          <InfoCard title="Joined" value="Jan 2024" />
        </div>
      </motion.div>

      {/* GROUPS */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">My Study Groups</h3>

        {user.joinedGroups.map((group, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.03 }}
            className="flex justify-between items-center p-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/10 mb-4"
          >
            <div>
              <h4 className="font-semibold">{group}</h4>
              <p className="text-sm text-gray-400">3 Members</p>
            </div>

            <button
              onClick={() => nav("/home")}
              className="bg-green-500 px-4 py-1.5 rounded-lg text-sm hover:bg-green-600"
            >
              Open
            </button>
          </motion.div>
        ))}
      </div>

      {/* ✏️ EDIT MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-[#1b0f3b] p-6 rounded-2xl w-[90%] max-w-md"
          >
            <h2 className="text-lg font-semibold mb-4">Edit Profile</h2>

            <form onSubmit={handleSave} className="space-y-3">
              <input
                type="text"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                className="w-full p-2 rounded bg-white/10 outline-none"
              />

              <input
                type="text"
                value={user.college}
                onChange={(e) => setUser({ ...user, college: e.target.value })}
                className="w-full p-2 rounded bg-white/10 outline-none"
              />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-1 bg-gray-500 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-1 bg-purple-500 rounded"
                >
                  Save
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

/* 🔹 Small reusable component */
function InfoCard({ title, value }) {
  return (
    <div className="bg-white/10 p-4 rounded-xl border border-white/10 text-left">
      <p className="text-sm text-gray-400">{title}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}