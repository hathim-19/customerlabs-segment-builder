import React from "react";

function SchemaItem({ schema, index, onRemove }) {
  return (
    <div className="schema-item">
      <div className="schema-item-header">
        <div className="schema-type">
          <span className="type-indicator user-traits"></span>
          <span>{schema.label}</span>
        </div>
        <button className="remove-btn" onClick={() => onRemove(index)}>
          ×
        </button>
      </div>
      <div className="schema-item-content">
        <div className="schema-dropdown">
          <select value={schema.value} disabled>
            <option value={schema.value}>{schema.label}</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default SchemaItem;
