import { NextFunction, Request, Response } from "express";
import { zodValidation } from "../../utils/zod.util";
import {
  loginDTOSchema,
  registerWithoutRoleDTOSchema,
} from "./util/auth.schema";
import { authService as authServicee, AuthService } from "./auth.service";
import { HttpErrorStatus } from "../../utils/util.types";
import {
  LoginDto,
  LoginResponseDTOWithJWT,
  RegisterDTO,
  RegisterResponseDTO,
  RegisterWithoutRoleDTO,
} from "./types/auth.dto";
import { RolesEnum } from "../user/enums/Roles.enum";

export class AuthController {
  constructor(private readonly authService: AuthService = authServicee) {}
  async login(
    req: Request<{}, LoginResponseDTOWithJWT, LoginDto>,
    res: Response<LoginResponseDTOWithJWT | string>,
    next: NextFunction
  ) {
    try {
      const payLoad = zodValidation(loginDTOSchema, req.body, "AUTH");
      const data = await this.authService.login(payLoad);
      if (!data) {
        res.status(HttpErrorStatus.BadRequest).send("wrong credentials");
        return;
      }
      res.ok(data);
    } catch (error) {
      next(error);
    }
  }

  register(
    req: Request<{}, RegisterResponseDTO, RegisterWithoutRoleDTO>,
    res: Response<RegisterResponseDTO | string>,
    next: NextFunction
  ) {
    try {
      const payLoad = zodValidation(
        registerWithoutRoleDTOSchema,
        req.body,
        "AUTH"
      );
      (payLoad as RegisterDTO).role = RolesEnum.STUDENT; //defualt register
      const user = this.authService.register(payLoad as RegisterDTO);
      if (!user) {
        res.status(HttpErrorStatus.BadRequest).send("some thing went wrong");
        return;
      }
      res.create(user);
    } catch (error) {
      next(error);
    }
  }

  // registerCoatch(
  //   req: Request<{}, RegisterResponseDTO, RegisterDTO>,
  //   res: Response<RegisterResponseDTO | string>,
  //   nex: NextFunction
  // ) {
  //   const payLoad = zodValidation(registerDTOSchema, req.body, "AUTH");
  //   payLoad.role = RolesEnum.COACH;
  //   const user = this.authService.register(payLoad);
  //   if (!user) {
  //     res.status(HttpErrorStatus.BadRequest).send("some thing went wrong");
  //     return;
  //   }
  //   res.create(user);
  // }
}
export const authController = new AuthController();
