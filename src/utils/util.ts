import { MyEnvs } from "./declartion-merging.types";
import dotenv from "dotenv";
dotenv.config();

export const getEnvOrThrow = <k extends keyof MyEnvs>(myEnv: k): MyEnvs[k] => {
  const value = process.env[myEnv];
  if (!value) {
    throw Error("env not found");
  }
  return value;
};
