import jwt from "jsonwebtoken";
import { JWT_MAX_AGE_SECONDS } from "./constants";

export function generateJwt({ username }: { username: string }) {
  return jwt.sign({ username }, process.env.AUTH_SECRET!, {
    expiresIn: JWT_MAX_AGE_SECONDS,
  });
}

export function verifyJwt(token: string) {
  return jwt.verify(token, process.env.AUTH_SECRET!);
}
