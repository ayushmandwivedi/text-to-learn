const { auth, requiredScopes } = require("express-oauth2-jwt-bearer");
const { HttpError } = require("../utils/HttpError");

function createAuthMiddleware() {
  if (process.env.NODE_ENV === "test") {
    return (req, res, next) => next();
  }

  if (!process.env.AUTH0_ISSUER || !process.env.AUTH0_AUDIENCE) {
    throw new Error(
      "AUTH0_ISSUER and AUTH0_AUDIENCE are required outside test mode"
    );
  }

  return auth({
    issuerBaseURL: process.env.AUTH0_ISSUER,
    audience: process.env.AUTH0_AUDIENCE,
    tokenSigningAlg: "RS256"
  });
}

const verifyAccessToken = createAuthMiddleware();

function attachUser(req, res, next) {
  const payload = req.auth?.payload || {};
  if (process.env.NODE_ENV === "test") {
    req.user = {
      sub: "test|user",
      email: "test@example.com",
      name: "Test User"
    };
    return next();
  }
  if (!payload.sub) {
    return next(new HttpError(401, "Authenticated user identity is missing"));
  }

  req.user = {
    sub: payload.sub,
    email: payload.email,
    name: payload.name
  };
  next();
}

module.exports = {
  verifyAccessToken,
  attachUser,
  requiredScopes
};
