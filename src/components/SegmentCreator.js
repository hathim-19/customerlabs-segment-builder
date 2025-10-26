import React, { useState } from "react";
import SegmentPopup from "./SegmentPopup";

function SegmentCreator() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleSave = (data) => {
    console.log("Segment saved successfully:", data);
    // In a real application, you'd send data to your backend which would forward to the webhook
  };

  return (
    <div className="segment-creator">
      <button className="save-segment-btn" onClick={() => setIsPopupOpen(true)}>
        Save segment
      </button>

      {isPopupOpen && (
        <SegmentPopup
          onClose={() => setIsPopupOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default SegmentCreator;
