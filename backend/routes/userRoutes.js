const express = require("express");
const router = express.Router();
const {
  createUser,
  uploadProfile,
} = require("../controllers/userController");
const upload = require("../middlewares/uploadMiddleware");

router.post("/", createUser); // JSON request
router.post("/upload", upload.single("avatar"), uploadProfile); // FormData

module.exports = router;
