import React, { useState } from "react";

function DiagramViewer({ image }) {
  const [zoom, setZoom] = useState(1);

  const zoomIn = () => {
    setZoom(zoom + 0.2);
  };

  const zoomOut = () => {
    if (zoom > 0.4) {
      setZoom(zoom - 0.2);
    }
  };

  const resetZoom = () => {
    setZoom(1);
  };

  return (
    <div style={{ width: "70%" }}>
      
      <div style={{ marginBottom: "10px" }}>
        <button onClick={zoomIn}>Zoom In</button>
        <button onClick={zoomOut} style={{ marginLeft: "10px" }}>
          Zoom Out
        </button>
        <button onClick={resetZoom} style={{ marginLeft: "10px" }}>
          Reset
        </button>
      </div>

      <div
        style={{
          border: "1px solid gray",
          height: "400px",
          overflow: "auto",
          padding: "10px"
        }}
      >
        {image ? (
          <img
            src={image}
            alt="diagram"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top left"
            }}
          />
        ) : (
          <p>No image uploaded</p>
        )}
      </div>
    </div>
  );
}

export default DiagramViewer;