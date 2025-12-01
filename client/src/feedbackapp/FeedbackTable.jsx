export default function FeedbackTable({ feedback }) {
  if (feedback.length === 0)
    return (
      <p classn="text-center text-gray-500">No feedback yet...</p>
    );

  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-200 text-gray-700">
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Comment</th>
            <th className="p-3 border">Rating</th>
            <th className="p-3 border">Date</th>
          </tr>
        </thead>

        <tbody>
          {feedback.map((f) => (
            <tr
              key={f.id}
              className={`border ${
                f.rating <= 2 ? "bg-red-100" : "bg-white"
              }`}
            >
              <td className="p-3 border">{f.name}</td>
              <td className="p-3 border">{f.comment}</td>
              <td className="p-3 border font-bold">{f.rating}</td>
              <td className="p-3 border">
                {new Date(f.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
