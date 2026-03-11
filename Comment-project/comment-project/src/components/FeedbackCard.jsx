function FeedbackCard({ data }) {

  return (

    <div className="feedbackCard">

      <h3>{data.name}</h3>
      <p>{data.email}</p>

      <span className="badge">{data.category}</span>
      <span className="badge priority">{data.priority}</span>

      <p>{data.description}</p>

      {data.screenshot &&
        <img src={data.screenshot} alt="" />
      }

      <h4>Steps</h4>
      <ul>
        {data.steps.map((s, i) =>
          <li key={i}>{s}</li>
        )}
      </ul>

      <h4>Suggestions</h4>
      <ul>
        {data.suggestions.map((s, i) =>
          <li key={i}>{s}</li>
        )}
      </ul>

      <p className="time">{data.time}</p>

    </div>
  );
}

export default FeedbackCard;