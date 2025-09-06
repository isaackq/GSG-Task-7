import { Request, Response, NextFunction } from "express";
import { CustomError } from "../utils/exeption";
import { HttpErrorStatus } from "../utils/util.types";
import { RolesEnum } from "../models/user/enums/Roles.enum";

export const authorize = (roles: RolesEnum[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return next(
        new CustomError(
          "User not authenticated",
          "AUTH",
          HttpErrorStatus.Unauthorized
        )
      );
    }

    if (!roles.includes(user.role)) {
      return next(
        new CustomError(
          "Forbidden: Access denied",
          "AUTH",
          HttpErrorStatus.Forbidden
        )
      );
    }

    return next();
  };
};
