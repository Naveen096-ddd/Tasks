import { useState } from "react";

function FeedbackForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim() || !rating) {
      setError("All fields are required");
      return;
    }

    setError("");

    const newFeedback = {
      name,
      comment,
      rating: Number(rating),
      createdAt: Date.now(),
    };

    onSubmit(newFeedback);

    setName("");
    setComment("");
    setRating("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <form onSubmit={handleSubmit} className="backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl p-6 rounded-2xl max-w-md w-full space-y-4 text-white transition">
        <h2 className="text-2xl font-semibold text-center">Submit Feedback</h2>
        {error && (
          <p className="text-red-300 text-sm text-center">{error}</p>
        )}
        <input
          type="text"
          placeholder="Your name"
          className=" w-full border border-white/40 bg-white/20 text-white 
            placeholder-white/70 p-3 rounded 
            focus:outline-none focus:ring-2 focus:ring-white
          "
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          rows="3"
          placeholder="Your feedback..."
          className="
            w-full border border-white/40 bg-white/20 text-white 
            placeholder-white/70 p-3 rounded 
            focus:outline-none focus:ring-2 focus:ring-white
          "
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <select
          className="
            w-full border border-white/40 bg-white/20 text-white 
            placeholder-white/70 p-3 rounded 
            focus:outline-none focus:ring-2 focus:ring-white
          "
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="" className="text-black">Rate 1–5</option>
          {[1, 2, 3, 4, 5].map((r) => (
            <option key={r} value={r} className="text-black">
              {r}
            </option>
          ))}
        </select>

        <button
          className="
            w-full bg-white/30 text-white py-3 rounded-lg 
            hover:bg-white/40 transition font-semibold
          "
        >
          Submit
        </button>
      </form>
    </div>
  );
}
export default FeedbackForm;