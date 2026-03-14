import React, { useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";

function Dashboard() {

  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");

  const components = [
    { id: 1, name: "Resistor" },
    { id: 2, name: "Capacitor" },
    { id: 3, name: "Diode" },
    { id: 4, name: "Transistor" }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Simple Diagram Dashboard</h2>

      <UploadBox setImage={setImage} setFileName={setFileName} />

      {fileName && <p>Uploaded File: {fileName}</p>}

      <div style={{ display: "flex", gap: "20px" }}>
        <DiagramViewer image={image} />
        <ComponentList components={components} />
      </div>

    </div>
  );
}

export default Dashboard;