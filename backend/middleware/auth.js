/**
 * Role-Based Access Control (RBAC) & Bearer Token validation middleware.
 * Supports patient and clinician/doctor roles for HIPAA/DISHA-aligned endpoints.
 */
const crypto = require("crypto");

function verifyHmacToken(token, secret) {
  const parts = String(token || "").split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expected = crypto.createHmac("sha256", secret).update(payloadB64).digest("base64url");
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  return JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const secret = process.env.AUTH_SECRET || "hridaya-dev-secret";
    try {
      const claims = verifyHmacToken(token, secret);
      if (!claims || (allowedRoles.length > 0 && !allowedRoles.includes(claims.role))) {
        return res.status(403).json({ error: "Forbidden: insufficient role privileges" });
      }
      req.user = claims;
      return next();
    } catch (_err) {
      return res.status(401).json({ error: "Unauthorized: invalid bearer token" });
    }
  };
}

module.exports = { verifyHmacToken, requireRole };
