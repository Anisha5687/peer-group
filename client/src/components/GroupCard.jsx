export default function GroupCard({ group, onJoin, onOpen }) {
  return (
    <div className="p-4 shadow-md rounded-xl border hover:scale-105 transition">
      <h2 className="text-lg font-bold">{group.name}</h2>
      <p className="text-sm text-gray-600">{group.subject}</p>

      <div className="flex gap-2 mt-3">
        <button
          onClick={() => onJoin(group._id)}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Join
        </button>

        <button
          onClick={() => onOpen(group._id)}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Chat
        </button>
      </div>
    </div>
  );
}