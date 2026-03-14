import React from "react";

function UploadBox({ setImage }) {

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div style={{ padding: "10px" }}>
      <input type="file" accept="image/png, image/jpg" onChange={handleUpload}/>
    </div>
  );
}

export default UploadBox;