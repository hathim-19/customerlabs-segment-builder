import React, { useState } from "react";
import SchemaItem from "./SchemaItem";
import AddSchemaItem from "./AddSchemaItem";

function SegmentPopup({ onClose, onSave }) {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  // Define all available schema options
  const schemaOptions = [
    { label: "First Name", value: "first_name" },
    { label: "Last Name", value: "last_name" },
    { label: "Gender", value: "gender" },
    { label: "Age", value: "age" },
    { label: "Account Name", value: "account_name" },
    { label: "City", value: "city" },
    { label: "State", value: "state" },
  ];

  // Calculate available options (those not yet selected)
  const availableOptions = schemaOptions.filter(
    (option) => !selectedSchemas.some((schema) => schema.value === option.value)
  );

  const handleAddSchema = (selectedOption) => {
    if (selectedOption) {
      setSelectedSchemas([...selectedSchemas, selectedOption]);
    }
  };

  const handleRemoveSchema = (index) => {
    const newSchemas = [...selectedSchemas];
    newSchemas.splice(index, 1);
    setSelectedSchemas(newSchemas);
  };

  const handleSave = () => {
    // Validate input
    if (!segmentName.trim()) {
      setError("Please enter a segment name");
      return;
    }

    if (selectedSchemas.length === 0) {
      setError("Please add at least one schema");
      return;
    }

    setError(null);
    setIsSaving(true);

    // Format data as specified in requirements
    const formattedData = {
      segment_name: segmentName,
      schema: selectedSchemas.map((schema) => ({
        [schema.value]: schema.label,
      })),
    };

    // Send data to our proxy (which will forward to webhook.site)
    fetch("/api/save-segment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formattedData),
    })
      .then((response) => {
        if (response.ok) {
          alert("Segment saved successfully!");
          onSave(formattedData);
          onClose();
        } else {
          throw new Error(
            "Failed to save segment. Server returned " + response.status
          );
        }
      })
      .catch((error) => {
        console.error("Error saving segment:", error);
        setError(error.message);
      })
      .finally(() => {
        setIsSaving(false);
      });
  };

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <div className="popup-header">
          <button className="back-btn" onClick={onClose}>
            ←
          </button>
          <h2>Saving Segment</h2>
        </div>

        <div className="popup-content">
          <div className="input-group">
            <label>Enter the Name of the Segment</label>
            <input
              type="text"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
              placeholder="Name of the segment"
            />
          </div>

          {error && (
            <div
              className="error-message"
              style={{ color: "red", margin: "10px 0" }}
            >
              {error}
            </div>
          )}

          <div className="schema-builder">
            <p>
              To save your segment, you need to add the schemas to build the
              query
            </p>

            <div className="schema-items">
              {selectedSchemas.map((schema, index) => (
                <SchemaItem
                  key={index}
                  schema={schema}
                  index={index}
                  onRemove={handleRemoveSchema}
                />
              ))}

              <AddSchemaItem
                availableOptions={availableOptions}
                onAddSchema={handleAddSchema}
              />
            </div>
          </div>

          <div className="popup-actions">
            <button
              className="save-btn"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save the Segment"}
            </button>
            <button className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SegmentPopup;
