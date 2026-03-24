import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Chat() {
  const [msgs, setMsgs] = useState([
    { sender: "Rahul", text: "Hi Anisha!", time: "9:41 AM" },
    { sender: "Anisha", text: "Hello Rahul!", time: "9:42 AM" },
    { sender: "Rahul", text: "How’s the project going?", time: "9:43 AM" },
  ]);

  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);

  const scrollRef = useRef();
  const navigate = useNavigate();

  // Auto scroll
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  // Send message
  const send = () => {
    if (!text.trim()) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setMsgs((prev) => [...prev, { sender: "Anisha", text, time: now }]);
    setText("");

    // Fake typing indicator
    setTyping(true);
    setTimeout(() => setTyping(false), 1200);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-[#0b1220] via-[#111827] to-[#020617] text-white">

      {/* HEADER */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 backdrop-blur-md bg-white/5 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 to-purple-500 font-bold text-lg shadow-lg">
            A
          </div>
          <div>
            <h2 className="font-semibold text-lg">Aether</h2>
            <p className="text-xs text-green-400">
              ● Online • replies instantly
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/home")}
          className="text-sm px-3 py-1 rounded-md bg-blue-500 hover:bg-blue-600 transition"
        >
          ← Back
        </button>
      </div>

      {/* CHAT BODY */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-3">

        {msgs.map((m, i) => {
          const isMe = m.sender === "Anisha";

          return (
            <div
              key={i}
              className={`flex ${
                isMe ? "justify-end" : "justify-start"
              } animate-fadeIn`}
            >
              <div
                className={`
                max-w-[75%] sm:max-w-md px-4 py-3 rounded-2xl text-sm
                shadow-lg transition-all duration-300
                ${
                  isMe
                    ? "bg-gradient-to-r from-blue-500 to-indigo-500 rounded-br-none"
                    : "bg-white/10 backdrop-blur-md rounded-bl-none"
                }
                `}
              >
                <p className="leading-relaxed">{m.text}</p>

                <div className="flex justify-end items-center gap-1 mt-1">
                  <span className="text-[10px] opacity-70">{m.time}</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {typing && (
          <div className="flex justify-start animate-fadeIn">
            <div className="bg-white/10 px-4 py-2 rounded-xl text-sm backdrop-blur-md">
              <span className="animate-pulse">Aether is typing...</span>
            </div>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* INPUT AREA */}
      <div className="p-3 sm:p-4 border-t border-white/10 backdrop-blur-md bg-white/5">
        <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-2 shadow-inner">

          {/* Input */}
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Message Aether..."
            className="flex-1 bg-transparent outline-none text-sm sm:text-base placeholder-gray-400"
            onKeyDown={(e) => e.key === "Enter" && send()}
          />

          {/* Mic Icon (UI only) */}
          <button className="text-gray-300 hover:text-white transition">
            🎤
          </button>

          {/* Send Button */}
          <button
            onClick={send}
            className="bg-gradient-to-tr from-yellow-400 to-orange-500 p-2 rounded-full hover:scale-110 transition"
          >
            ➤
          </button>
        </div>
      </div>

      {/* Animation Styles */}
      <style>
        {`
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        `}
      </style>

    </div>
  );
}