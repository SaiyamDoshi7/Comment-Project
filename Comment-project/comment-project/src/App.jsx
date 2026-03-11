import { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";

function App() {

  const [feedbacks, setFeedbacks] = useState([]);

  const addFeedback = (data) => {
    setFeedbacks([data, ...feedbacks]);
  };

  return (
    <div className="wrapper">

      <div className="container">

        <h1 className="title">Customer Feedback & Issue Reporting</h1>

        <FeedbackForm addFeedback={addFeedback} />

        <FeedbackList feedbacks={feedbacks} />

      </div>

    </div>
  );
}

export default App;