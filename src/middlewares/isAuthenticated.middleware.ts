import { NextFunction, Request, Response } from "express";
import { verifyJwt } from "../models/auth/util/jwt.util";
import { CustomError } from "../utils/exeption";
import { HttpErrorStatus } from "../utils/util.types";
import { userService } from "../models/user/user.service";

export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const jwt = authHeader.split(" ")[1];
    try {
      const payload = verifyJwt(jwt);
      const user = await userService.findOne(payload.sup);

      if (!user) {
        next(
          new CustomError(
            "User not found",
            "AUTH",
            HttpErrorStatus.Unauthorized
          )
        );
      }

      req.user = user;
      return next();
    } catch (error) {
      console.log("jwt is wrong");
    }
  }
  next(
    new CustomError(
      "Invalid or expired token",
      "AUTH",
      HttpErrorStatus.Unauthorized
    )
  );
};
