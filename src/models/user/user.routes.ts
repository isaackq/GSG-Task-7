import { Router } from "express";
import { isAuthenticated } from "../../middlewares/isAuthenticated.middleware";
import { userController } from "./user.controller";
import { RolesEnum } from "./enums/Roles.enum";
import { authorize } from "../../middlewares/authorize.middleware";

const router = Router();

router.get(
  "/me",
  isAuthenticated,
  userController.getCurrentUser.bind(userController)
);

router.post(
  "/me",
  isAuthenticated,
  userController.updateUser.bind(userController)
);

router.post(
  "/coach",
  isAuthenticated,
  authorize([RolesEnum.ADMIN]),
  userController.registerCoatch.bind(userController)
);

export const userRouter = router;
