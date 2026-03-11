import FeedbackCard from "./FeedbackCard";

function FeedbackList({ feedbacks }) {

  if (feedbacks.length === 0)
    return <p className="empty">No Feedback Submitted Yet</p>;

  return (

    <div className="grid">

      {feedbacks.map((fb, i) => (
        <FeedbackCard key={i} data={fb} />
      ))}

    </div>

  );
}

export default FeedbackList;