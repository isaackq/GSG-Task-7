import { Router } from "express";
import { authController } from "./auth.controller";
import { isAuthenticated } from "../../middlewares/isAuthenticated.middleware";
import { authorize } from "../../middlewares/authorize.middleware";
import { RolesEnum } from "../user/enums/Roles.enum";

const router = Router();

router.post("/login", authController.login.bind(authController));

router.post("/register", authController.register.bind(authController));

// router.post(
//   "/register-coatch",
//   isAuthenticated,
//   authorize([RolesEnum.ADMIN]),
//   authController.registerCoatch.bind(authController)
// );

export const authRouter = router;
