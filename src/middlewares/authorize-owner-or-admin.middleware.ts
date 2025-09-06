import { Request, Response, NextFunction } from "express";
import { CustomError } from "../utils/exeption";
import { HttpErrorStatus } from "../utils/util.types";
import { RolesEnum } from "../models/user/enums/Roles.enum";
import { courseService } from "../models/course/course.service";

export const authorizeOwnerOrAdmin = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) => {
  const user = req.user;

  if (user!.role === RolesEnum.ADMIN) return next();

  const course = await courseService.getOne(req.body.id);

  if (!course) {
    return next(
      new CustomError("NotFound: course", "COURSE", HttpErrorStatus.NotFound)
    );
  }
  if (course!.coachId !== user?.id) {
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
