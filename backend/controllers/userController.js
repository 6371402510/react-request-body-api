// store users in memory for demo
let users = [];

exports.createUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ message: "Missing fields" });

  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
};

exports.uploadProfile = (req, res) => {
  const { username } = req.body;
  const file = req.file;
  if (!username || !file) return res.status(400).json({ message: "Missing fields" });

  res.status(201).json({
    username,
    filename: file.filename,
    path: `/uploads/${file.filename}`,
  });
};
