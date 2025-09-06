import { UnifiedApiErrorResponse } from "../middlewares/response.middlewares";
import { User } from "../models/user/user.entity";

export type MyEnvs = {
  PORT: string;
  NODE_ENV: "development" | "production";
  JWT_SECRET: string;
};

declare global {
  namespace NodeJS {
    interface ProcessEnv extends MyEnvs {}
  }
  namespace Express {
    interface Request {
      user?: User;
    }

    interface Response {
      create: (data: object) => this;
      ok: (data: object) => this;
      error: (err: UnifiedApiErrorResponse) => this;
    }
  }
}
