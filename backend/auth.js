import jwt from "jsonwebtoken";

export function signToken(user, secret) {
  return jwt.sign(
    { sub: user.id, email: user.email },
    secret,
    { expiresIn: "7d" }
  );
}

export function requireAuth(secret) {
  return (req, res, next) => {
    const header = req.headers.authorization || "";
    const [type, token] = header.split(" ");

    if (type !== "Bearer" || !token) {
      return res.status(401).json({ error: "Missing token" });
    }

    try {
      const payload = jwt.verify(token, secret);
      req.user = { id: payload.sub, email: payload.email };
      next();
    } catch {
      return res.status(401).json({ error: "Invalid token" });
    }
  };
}