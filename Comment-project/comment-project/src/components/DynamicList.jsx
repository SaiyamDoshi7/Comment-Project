function DynamicList({ title, items, form, setForm, field }) {

  const addRow = () => {
    setForm({ ...form, [field]: [...items, ""] });
  };

  const removeRow = (i) => {
    const newList = [...items];
    newList.splice(i, 1);
    setForm({ ...form, [field]: newList });
  };

  const handleChange = (value, i) => {
    const newList = [...items];
    newList[i] = value;
    setForm({ ...form, [field]: newList });
  };

  return (

    <div className="dynamic">

      <h4>{title}</h4>

      {items.map((item, i) => (

        <div key={i} className="row">

          <input
            value={item}
            onChange={(e) => handleChange(e.target.value, i)}
          />

          <button
            type="button"
            onClick={() => removeRow(i)}
          >
            Remove
          </button>

        </div>

      ))}

      <button type="button" onClick={addRow}>
        Add
      </button>

    </div>
  );
}

export default DynamicList;