import React, { useState } from "react";

function AddSchemaItem({ availableOptions, onAddSchema }) {
  const [selectedOption, setSelectedOption] = useState("");

  const handleSelectChange = (e) => {
    const value = e.target.value;
    if (value) {
      const selected = availableOptions.find((opt) => opt.value === value);
      onAddSchema(selected);
      setSelectedOption("");
    }
  };

  return (
    <div className="add-schema-item">
      <div className="schema-item-content">
        <div className="schema-dropdown">
          <select value={selectedOption} onChange={handleSelectChange}>
            <option value="">Add schema to segment</option>
            {availableOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <a
          href="#"
          className="add-new-schema"
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          + Add new schema
        </a>
      </div>
    </div>
  );
}

export default AddSchemaItem;
