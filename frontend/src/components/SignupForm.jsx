import React, { useState } from "react";

function UploadForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [serverResponse, setServerResponse] = useState(null); // store backend response

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("photo", photo);

    const response = await fetch("http://localhost:5000/api/users", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setServerResponse(data); // save name, email, filePath
  };

  return (
    <div>
      <h2>Signup with Photo Upload</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /><br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br /><br />

        <input type="file" onChange={handleFileChange} /><br /><br />

       

        <button type="submit">Upload</button>
      </form>

      {/* Show server response */}
      {serverResponse && (
        <div>
          <h3>✅ Uploaded Successfully!</h3>
          <p><strong>Name:</strong> {serverResponse.name}</p>
          <p><strong>Email:</strong> {serverResponse.email}</p>
          <img src={`http://localhost:5000/${serverResponse.filePath}`} alt="Uploaded" width="150" />
        </div>
      )}
    </div>
  );
}

export default UploadForm;
