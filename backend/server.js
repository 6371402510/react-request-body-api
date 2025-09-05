const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());

// make uploads folder public so frontend can access uploaded files
app.use("/uploads", express.static("uploads"));

// Setup multer storage (saves files in /uploads folder)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save inside "uploads" folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  },
});
const upload = multer({ storage });

// POST API (form-data + photo)
app.post("/api/users", upload.single("photo"), (req, res) => {
  const { name, email } = req.body; // form-data fields
  const file = req.file;            // uploaded file info

  console.log("📩 Received:", { name, email });
  console.log("📸 Uploaded File:", file);

  res.json({
    message: "User data and photo uploaded successfully!",
    name,
    email,
    filePath: `uploads/${file.filename}`, // send file path to frontend
  });
});

// Start server
app.listen(5000, () => {
  console.log("✅ Backend running at http://localhost:5000");
});
