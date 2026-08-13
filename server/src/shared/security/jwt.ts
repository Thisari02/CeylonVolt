import jwt from "jsonwebtoken";
import { env } from "../../config/env";

export interface JwtPayload {
  userId: string;
}

export const createAccessToken = (userId: string): string => {
  return jwt.sign(
    { userId },
    env.JWT_SECRET,
    {
      expiresIn: env.JWT_EXPIRES_IN,
    },
  );
};

export const verifyAccessToken = (token: string): JwtPayload => {
  const decoded = jwt.verify(token, env.JWT_SECRET);

  if (
    typeof decoded !== "object" ||
    decoded === null ||
    typeof decoded.userId !== "string"
  ) {
    throw new Error("INVALID_TOKEN");
  }

  return {
    userId: decoded.userId,
  };
};