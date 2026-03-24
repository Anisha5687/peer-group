import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../services/api";
import { auth } from "../services/firebase";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [bio, setBio] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        setEmail(user.email);
        const data = await getProfile(user.email);
        setName(data.name || "");
        setCollege(data.college || "");
        setBio(data.bio || "");
      }
    });
    return () => unsubscribe();
  }, []);

  const save = async () => {
    setLoading(true);
    try {
      const updated = await updateProfile({ email, name, college, bio });
      setName(updated.name || "");
      setCollege(updated.college || "");
      setBio(updated.bio || "");
      setMsg("Profile updated ✅");
    } catch (err) {
      console.error(err);
      setMsg("Failed to update profile ❌");
    } finally {
      setLoading(false);
      setTimeout(() => setMsg(""), 2500);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[#060b18] via-[#0d1b35] to-[#0b1628] text-white flex items-center justify-center px-3 sm:px-6 lg:px-8 py-3 relative overflow-hidden">

      {/* Glow Effects */}
      <div className="pointer-events-none absolute top-[-100px] right-[-60px] w-72 sm:w-80 h-72 sm:h-80 rounded-full bg-blue-600 opacity-10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-80px] left-[-60px] w-64 sm:w-72 h-64 sm:h-72 rounded-full bg-violet-600 opacity-10 blur-3xl" />

      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl relative z-10">

        {/* Back Button */}
        <button
          onClick={() => nav("/home")}
          className="flex items-center gap-2 mb-3 text-white/50 hover:text-white text-xs sm:text-sm font-medium transition group"
        >
          <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-white/10 hover:bg-white/20 transition group-hover:-translate-x-0.5">
            ←
          </span>
          Back to Home
        </button>

        {/* Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-2xl shadow-black/50 max-h-[88vh] flex flex-col">

          {/* Header */}
          <div className="mb-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-base sm:text-lg font-bold mb-2">
              {name ? name.charAt(0).toUpperCase() : "?"}
            </div>
            <h2 className="text-base sm:text-lg font-semibold">My Profile</h2>
            <p className="text-[10px] sm:text-xs text-white/40 mt-1">Update your personal information</p>
          </div>

          {/* Form */}
          <div className="space-y-3 overflow-hidden">
            <div>
              <label className="text-[10px] sm:text-xs text-white/40 uppercase">Email Address</label>
              <input value={email} disabled className="w-full mt-1 bg-white/[0.03] border border-white/[0.06] rounded-lg px-3 py-2 text-xs text-white/40 cursor-not-allowed" />
            </div>

            <div>
              <label className="text-[10px] sm:text-xs text-white/50 uppercase">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Riya Sharma" className="w-full mt-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="text-[10px] sm:text-xs text-white/50 uppercase">College</label>
              <input type="text" value={college} onChange={(e) => setCollege(e.target.value)} placeholder="IIT Madras" className="w-full mt-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="text-[10px] sm:text-xs text-white/50 uppercase">Bio</label>
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={2} className="w-full mt-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 resize-none" />
            </div>

            <button onClick={save} disabled={loading} className="w-full mt-2 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-90 disabled:opacity-40">
              {loading ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </div>
      </div>

      {/* Toast */}
      {msg && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 text-xs sm:text-sm rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300">
          {msg}
        </div>
      )}
    </div>
  );
}