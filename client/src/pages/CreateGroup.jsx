
import { useState } from "react";
import { createGroup } from "../services/api";
import { useNavigate } from "react-router-dom";
 
const SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Computer Science",
  "Data Structures",
  "Algorithms",
  "Machine Learning",
  "Web Development",
  "Artificial Intelligence",
  "Economics",
  "Literature",
  "History",
  "Philosophy",
  "Engineering",
  "Other",
];
 
export default function CreateGroup() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [college, setCollege] = useState("");
  const [time, setTime] = useState("");
  const [popup, setPopup] = useState("");
  const nav = useNavigate();
 
  const submit = async () => {
    if (!name || !subject || !college || !time) {
      setPopup("Please fill all fields!");
      return;
    }
    const newGroup = {
      name,
      subject,
      college,
      time,
      members: [name],
    };
    try {
      await createGroup(newGroup);
      setPopup("Group created successfully!");
      setTimeout(() => nav("/home"), 1500);
    } catch (err) {
      console.error("Error creating group:", err);
      setPopup("Failed to create group");
    }
  };
 
  const isError = popup && !popup.includes("successfully");
 
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#060b18] via-[#0d1b35] to-[#0b1628] text-white flex items-center justify-center p-4 relative overflow-hidden">
 
      {/* Ambient glow orbs */}
      <div className="pointer-events-none absolute top-[-80px] left-[-80px] w-72 h-72 rounded-full bg-blue-600 opacity-10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-60px] right-[-60px] w-64 h-64 rounded-full bg-violet-600 opacity-10 blur-3xl" />
 
      <div className="w-full max-w-md relative z-10">
 
        {/* Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7 shadow-2xl shadow-black/50">
 
          {/* Header */}
          <div className="flex items-center mb-8 gap-3">
            <button
              onClick={() => nav("/home")}
              className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200 text-white/70 hover:text-white text-lg font-light flex-shrink-0"
              aria-label="Go back"
            >
              ←
            </button>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-white leading-tight">
                Create Study Group
              </h2>
              <p className="text-xs text-white/40 mt-0.5 font-light">
                Collaborate with your peers
              </p>
            </div>
          </div>
 
          {/* Form fields */}
          <div className="space-y-4">
 
            {/* Group Name */}
            <div className="group">
              <label className="block text-xs font-medium text-white/50 mb-1.5 tracking-wide uppercase">
                Group Name
              </label>
              <input
                type="text"
                placeholder="e.g. Midnight Coders"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/40 hover:border-white/20 transition-all duration-200 caret-blue-400"
              />
            </div>
 
            {/* Subject — dropdown */}
            <div className="group">
              <label className="block text-xs font-medium text-white/50 mb-1.5 tracking-wide uppercase">
                Subject
              </label>
              <div className="relative">
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/40 hover:border-white/20 transition-all duration-200 cursor-pointer pr-10"
                  style={{ colorScheme: "dark" }}
                >
                  <option value="" disabled className="bg-[#0d1b35] text-white/40">
                    Select a subject…
                  </option>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s} className="bg-[#0d1b35] text-white">
                      {s}
                    </option>
                  ))}
                </select>
                {/* Custom chevron */}
                <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
 
            {/* College */}
            <div className="group">
              <label className="block text-xs font-medium text-white/50 mb-1.5 tracking-wide uppercase">
                College / Institution
              </label>
              <input
                type="text"
                placeholder="e.g. IIT Madras"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/40 hover:border-white/20 transition-all duration-200 caret-blue-400"
              />
            </div>
 
            {/* Time */}
            <div className="group">
              <label className="block text-xs font-medium text-white/50 mb-1.5 tracking-wide uppercase">
                Meeting Time
              </label>
              <input
                type="text"
                placeholder="e.g. Mon & Wed 7:00 PM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500/40 hover:border-white/20 transition-all duration-200 caret-blue-400"
              />
            </div>
          </div>
 
          {/* Submit Button */}
          <button
            onClick={submit}
            className="mt-7 w-full relative overflow-hidden rounded-xl py-3.5 px-6 text-sm font-semibold text-white tracking-wide
              bg-gradient-to-r from-blue-600 to-violet-600
              hover:from-blue-500 hover:to-violet-500
              active:scale-[0.98]
              shadow-lg shadow-blue-900/40
              transition-all duration-200 ease-out
              focus:outline-none focus:ring-2 focus:ring-blue-400/60 focus:ring-offset-2 focus:ring-offset-transparent
              group"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:scale-110">
                <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Create Group
            </span>
            {/* Shimmer effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
          </button>
 
          {/* Subtle divider hint */}
          <p className="text-center text-white/20 text-xs mt-5 font-light">
            Your group will be visible to students at your college
          </p>
        </div>
      </div>
 
      {/* Toast notification */}
      {popup && (
        <div
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl text-sm font-medium shadow-2xl backdrop-blur-xl border transition-all duration-300 flex items-center gap-2.5 whitespace-nowrap
            ${isError
              ? "bg-red-500/15 border-red-500/30 text-red-300"
              : "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
            }`}
        >
          {isError ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          {popup}
        </div>
      )}
    </div>
  );
}