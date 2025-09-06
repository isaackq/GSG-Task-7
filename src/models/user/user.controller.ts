import { NextFunction, Request, Response } from "express";
import { userService as userServicee, UserService } from "./user.service";
import { User } from "./user.entity";
import { removeFields } from "../../utils/object.util";
import {
  RegisterDTO,
  RegisterResponseDTO,
  RegisterWithoutRoleDTO,
} from "../auth/types/auth.dto";
import { zodValidation } from "../../utils/zod.util";
import { RolesEnum } from "./enums/Roles.enum";
import { HttpErrorStatus } from "../../utils/util.types";
import {
  registerDTOSchema,
  registerWithoutRoleDTOSchema,
} from "../auth/util/auth.schema";
import { updateUserDto, updateUserResponseDto } from "./types/user.dto";
import { updateUserSchema } from "./util/user.schema";

export class UserController {
  constructor(private readonly userService: UserService = userServicee) {}

  getUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return this.userService.getUsers();
    } catch (error) {
      next(error);
    }
  };

  async getCurrentUser(req: Request, res: Response, next: NextFunction) {
    try {
      const userInfo = await this.userService.findOne(req.user!.id);
      res.ok(removeFields(userInfo!, ["password"]));
    } catch (error) {
      next(error);
    }
  }

  async updateUser(
    req: Request<{}, updateUserResponseDto, updateUserDto>,
    res: Response<updateUserResponseDto>,
    next: NextFunction
  ) {
    try {
      const payLoad = zodValidation(updateUserSchema, req.body, "USER");
      const currentUser = req.user;
      const updatedUser = await this.userService.updateUserInfo(
        currentUser!,
        payLoad
      );
      res.ok(removeFields(updatedUser, ["password"]));
    } catch (error) {
      next(error);
    }
  }

  async registerCoatch(
    req: Request<{}, RegisterResponseDTO, RegisterWithoutRoleDTO>,
    res: Response<RegisterResponseDTO | string>,
    next: NextFunction
  ) {
    try {
      const payLoad = zodValidation(
        registerWithoutRoleDTOSchema,
        req.body,
        "USER"
      );
      (payLoad as RegisterDTO).role = RolesEnum.COACH;
      const user = await this.userService.create(payLoad as RegisterDTO);
      if (!user) {
        res.status(HttpErrorStatus.BadRequest).send("some thing went wrong");
        return;
      }
      res.create(removeFields(user, ["password"]));
    } catch (error) {
      next(error);
    }
  }
}
export const userController = new UserController();
