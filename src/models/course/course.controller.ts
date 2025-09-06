import { NextFunction, Request, Response } from "express";
import { courseService, CourseService } from "./course.service";
import {
  courseResponsDto,
  CreateCourseDto,
  updateCourseDto,
} from "./types/course.dto";
import { RolesEnum } from "../user/enums/Roles.enum";
import { HttpErrorStatus } from "../../utils/util.types";
import { zodValidation } from "../../utils/zod.util";
import { createCourseSchema, updateCourseSchema } from "./util/course.schema";
import { CustomError } from "../../utils/exeption";

export class CourseController {
  constructor(private readonly courseServ: CourseService = courseService) {}

  async create(
    req: Request<{}, courseResponsDto, CreateCourseDto>,
    res: Response<courseResponsDto | string>,
    next: NextFunction
  ) {
    try {
      const payload = zodValidation(createCourseSchema, req.body, "COURSE");
      let coachId;
      if (req.user!.role === RolesEnum.ADMIN) {
        coachId = payload.coachId;
      } else if (req.user!.role === RolesEnum.COACH) {
        coachId = req.user!.id;
      }
      let course = this.courseServ.create({
        coachId: coachId,
        description: payload.description,
        title: payload.title,
        image: payload.image,
      });

      if (!course) {
        res.status(HttpErrorStatus.BadRequest).send("some thing went wrong");
        return;
      }
      res.create(course);
    } catch (error) {
      next(error);
    }
  }

  async getAll(
    req: Request<{}, courseResponsDto>,
    res: Response<courseResponsDto[]>,
    next: NextFunction
  ) {
    try {
      const data = await this.courseServ.getAll();
      if (!data) {
        throw new CustomError(
          "data not found",
          "COURSE",
          HttpErrorStatus.NotFound
        );
      }
      res.ok(data);
    } catch (error) {
      next(error);
    }
  }

  async getOne(
    req: Request<{ id: string }>,
    res: Response<courseResponsDto>,
    next: NextFunction
  ) {
    try {
      const data = await this.courseServ.getOne(req.body.id);
      if (!data) {
        throw new CustomError(
          "data not found",
          "COURSE",
          HttpErrorStatus.NotFound
        );
      }
      res.ok(data);
    } catch (error) {
      next(error);
    }
  }

  async update(
    req: Request<{ id: string }, courseResponsDto, updateCourseDto>,
    res: Response<courseResponsDto>,
    next: NextFunction
  ) {
    try {
      const payload = zodValidation(updateCourseSchema, req.body, "COURSE");
      const updateCourse = await this.courseServ.updateCourse(
        req.params.id,
        payload
      );
      res.ok(updateCourse);
    } catch (error) {
      next(error);
    }
  }

  async delete(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ) {
    try {
      const deleted = await this.courseServ.delete(req.params.id);
      res.ok({ deleted: deleted });
    } catch (error) {
      next(error);
    }
  }
}
