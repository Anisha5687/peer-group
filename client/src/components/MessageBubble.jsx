export default function MessageBubble({ msg, isMe }) {
  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
      <div
        className={`p-3 my-1 rounded-2xl max-w-xs ${
          isMe
            ? "bg-blue-500 text-white rounded-br-none"
            : "bg-gray-200 text-black rounded-bl-none"
        }`}
      >
        <p className="text-xs font-semibold">{msg.sender}</p>
        <p>{msg.text}</p>
      </div>
    </div>
  );
}