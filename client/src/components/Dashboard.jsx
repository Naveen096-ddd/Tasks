import { useState } from "react";
import FeedbackForm from "../feedbackapp/FeedbackForm";
import FeedbackTable from "../feedbackapp/FeedbackTable";
import WeatherDashboard from "../weatherapp/WeatherDashboard";
function FeedbackCollector() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [sortOrder, setSortOrder] = useState("desc");

  const addFeedback = (feedback) => {
    setFeedbackList([feedback, ...feedbackList]);
  };

  const toggleSort = () => {
    setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"));
  };

  const sortedFeedback = [...feedbackList].sort((a, b) =>
    sortOrder === "desc" ? b.rating - a.rating : a.rating - b.rating
  );

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-6">
      <h1 className="text-3xl font-bold text-center">
        Task-3:Feedback Collector
      </h1>

      <div className="max-w-3xl mx-auto space-y-8">
        <FeedbackForm onSubmit={addFeedback} />

        <div className="flex justify-between">
          <h2 className="text-xl font-semibold">Feedback Dashboard</h2>

          <button
            onClick={toggleSort}
            className="px-3 py-1 bg-blue-600 text-white rounded"
          >
            Sort by Rating ({sortOrder})
          </button>
        </div>

        <FeedbackTable feedback={sortedFeedback} />
      </div>
      <div className="mt-20">
        <WeatherDashboard/>
      </div>
    </div>
  );
}
export default FeedbackCollector;
