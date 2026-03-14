import React, { useState } from "react";

function ComponentList({ components }) {

  const [selected, setSelected] = useState(null);

  return (
    <div style={{ padding: "10px" }}>
      <h3>Components</h3>

      {components.map((c) => (
        <div
          key={c.id}
          onClick={() => setSelected(c.id)}
          style={{
            padding: "8px",
            margin: "5px",
            cursor: "pointer",
            background: selected === c.id ? "#d1e7ff" : "#eee"
          }}
        >
          {c.name}
        </div>
      ))}
    </div>
  );
}

export default ComponentList;