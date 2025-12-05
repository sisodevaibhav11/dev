import jwt from "jsonwebtoken";

const secret = "vaibhav$123"; // move to .env in real apps!

export function setUser(user) {
  if (!user) return null;

  // Only store minimal info in token
  const payload = {
    _id: user._id,
    email: user.email,
  };

  return jwt.sign(payload, secret, { expiresIn: "1h" });
}

export function getUser(token) {
  if (!token) return null;

  try {
    return jwt.verify(token, secret);
  } catch (err) {
    console.error("Invalid token:", err.message);
    return null;
  }
}
