const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { readData, writeData } = require("../utils/dataUtils");
const AppError = require("../utils/AppError");

const register = async ({ email, password, name }) => {
  const users = readData("users.json", []);
  if (users.find((user) => user.email === email)) {
    throw new AppError("User with this email already exists.", 400);
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = {
    id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    name,
    email,
    password: hashedPassword,
  };

  users.push(newUser);
  writeData("users.json", users);
};

const login = async ({ email, password }) => {
  const users = readData("users.json", []);
  const user = users.find((u) => u.email === email);
  if (!user) {
    throw new AppError("Invalid credentials.", 400);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError("Invalid credentials.", 400);
  }

  const payload = { user: { id: user.id, name: user.name } };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });

  return { token, user: payload.user };
};

module.exports = {
  register,
  login,
};
