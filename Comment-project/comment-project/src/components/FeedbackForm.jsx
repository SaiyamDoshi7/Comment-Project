import { useState, useRef } from "react";
import DynamicList from "./DynamicList";

function FeedbackForm({ addFeedback }) {

  const screenshotRef = useRef();
  const notesRef = useRef();

  const [form, setForm] = useState({
    name: "",
    email: "",
    category: "",
    priority: "",
    description: "",
    steps: [""],
    suggestions: [""]
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {

    let newErrors = {};

    if (!form.name) newErrors.name = "Name is required";

    if (!form.email.includes("@"))
      newErrors.email = "Valid email required";

    if (!form.category)
      newErrors.category = "Select category";

    if (form.description.length < 10)
      newErrors.description = "Minimum 10 characters";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const data = {
      ...form,
      screenshot: screenshotRef.current.value,
      notes: notesRef.current.value,
      time: new Date().toLocaleString()
    };

    addFeedback(data);

    setForm({
      name: "",
      email: "",
      category: "",
      priority: "",
      description: "",
      steps: [""],
      suggestions: [""]
    });

    screenshotRef.current.value = "";
    notesRef.current.value = "";
  };

  return (

    <div className="card">

      <h2>Submit Feedback</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="">Issue Category</option>
          <option>Bug</option>
          <option>Suggestion</option>
          <option>Complaint</option>
          <option>Other</option>
        </select>

        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option value="">Priority Level</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <textarea
          name="description"
          placeholder="Describe the issue"
          value={form.description}
          onChange={handleChange}
        />
        {errors.description && <p className="error">{errors.description}</p>}

        <input
          placeholder="Screenshot URL (optional)"
          ref={screenshotRef}
        />

        <textarea
          placeholder="Additional Notes"
          ref={notesRef}
        />

        <DynamicList
          title="Steps to Reproduce"
          items={form.steps}
          form={form}
          setForm={setForm}
          field="steps"
        />

        <DynamicList
          title="Suggestions"
          items={form.suggestions}
          form={form}
          setForm={setForm}
          field="suggestions"
        />

        <button className="btn">Submit Feedback</button>

      </form>

    </div>
  );
}

export default FeedbackForm;