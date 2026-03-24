import React, { useEffect, useState, useRef } from "react";
import { socket } from "../services/socket";
import { useParams, useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";

// Error boundary to catch runtime errors
class ChatErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Chat component error:", error, info);
  }

  render() {
    if (this.state.hasError)
      return <div className="text-red-500 p-4">Something went wrong in Chat.</div>;
    return this.props.children;
  }
}

function ChatComponent() {
  const { id } = useParams();
  const nav = useNavigate();
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef();

  const user = auth.currentUser?.email || "Guest";

  const messagesEndRef = useRef(null);
  const scrollToBottom = () =>
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    if (!id) return;

    socket.emit("joinGroup", id);

    // Fetch existing messages
    (async () => {
      try {
        const res = await fetch(`http://localhost:5000/messages/${id}`);
        const data = await res.json();
        if (Array.isArray(data)) setMessages(data);
      } catch (err) {
        console.error("Failed to fetch messages:", err);
      }
    })();

    const handleMessage = (data) => {
      if (data) setMessages((prev) => [...prev, data]);
    };

    socket.on("receiveMessage", handleMessage);
    return () => socket.off("receiveMessage", handleMessage);
  }, [id]);

  const sendMessage = async () => {
    if (!msg.trim() && !file) return;

    // File upload
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("groupId", id);
      formData.append("user", user);

      try {
        const res = await fetch("http://localhost:5000/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        socket.emit("sendMessage", data);
      } catch (err) {
        console.error("File upload failed:", err);
      } finally {
        setFile(null);
        fileInputRef.current.value = null;
      }
    }

    // Text message
    if (msg.trim()) {
      socket.emit("sendMessage", {
        groupId: id,
        user,
        message: msg,
        type: "text",
      });
      setMsg("");
    }
  };

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const renderMessageContent = (m) => {
    if (!m || !m.message) return null;

    if (m.type?.startsWith("image")) {
      return (
        <img
          src={`http://localhost:5000/uploads/${m.message}`}
          alt="sent"
          className="max-w-xs rounded-lg"
        />
      );
    }

    if (m.type?.startsWith("video")) {
      return (
        <video controls className="max-w-xs rounded-lg">
          <source src={`http://localhost:5000/uploads/${m.message}`} type={m.type} />
        </video>
      );
    }

    if (m.type && m.type !== "text") {
      return (
        <a
          href={`http://localhost:5000/uploads/${m.message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-blue-300"
        >
          {m.message}
        </a>
      );
    }

    return <p>{m.message}</p>;
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-[#1e293b] shadow-md">
        <button onClick={() => nav("/home")} className="text-gray-400 hover:text-white">
          ← Back
        </button>
        <h2 className="font-semibold">Group Chat</h2>
        <div></div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <p className="text-gray-400 text-center">No messages yet</p>
        ) : (
          messages.map((m, i) => {
            const isMe = m.user === user;
            return (
              <div key={i} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs p-3 rounded-2xl ${
                    isMe ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-200"
                  }`}
                >
                  {!isMe && <p className="text-xs text-blue-300">{m.user}</p>}
                  {renderMessageContent(m)}
                  <p className="text-[10px] text-gray-300 mt-1 text-right">
                    {m.createdAt ? new Date(m.createdAt).toLocaleTimeString() : ""}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 bg-[#1e293b] flex gap-2">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          id="fileInput"
        />
        <label
          htmlFor="fileInput"
          className="px-4 py-2 bg-gray-700 rounded-xl cursor-pointer hover:bg-gray-600"
        >
          📎
        </label>
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 p-3 rounded-xl bg-[#0f172a] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button onClick={sendMessage} className="px-4 rounded-xl bg-blue-600 hover:bg-blue-700">
          Send
        </button>
      </div>
    </div>
  );
}

// Wrap Chat with Error Boundary
export default function Chat() {
  return (
    <ChatErrorBoundary>
      <ChatComponent />
    </ChatErrorBoundary>
  );
}