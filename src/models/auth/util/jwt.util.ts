import jwt from "jsonwebtoken";
import { getEnvOrThrow } from "../../../utils/util";

type JWT_PAYLOAD = { sup: string; role: string; email: string };
const jwtSrcret = getEnvOrThrow("JWT_SECRET");
export const SignJwt = (payLoad: JWT_PAYLOAD) => {
  return jwt.sign(payLoad, jwtSrcret, { expiresIn: "15m" });
};

export const verifyJwt = (token: string): JWT_PAYLOAD => {
  return jwt.verify(token, jwtSrcret) as JWT_PAYLOAD;
};
