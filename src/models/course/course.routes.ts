import { Router } from "express";
import { isAuthenticated } from "../../middlewares/isAuthenticated.middleware";
import { authorize } from "../../middlewares/authorize.middleware";
import { RolesEnum } from "../user/enums/Roles.enum";
import { CourseController } from "./course.controller";
import { authorizeOwnerOrAdmin } from "../../middlewares/authorize-owner-or-admin.middleware";

const router = Router();
const _courseController = new CourseController();

router.post(
  "/create",
  isAuthenticated,
  authorize([RolesEnum.ADMIN, RolesEnum.COACH]),
  _courseController.create
);

router.get("/courses", isAuthenticated, _courseController.getAll);

router.get("/courses/:id", isAuthenticated, _courseController.getOne);

router.put(
  "/courses/:id",
  isAuthenticated,
  authorize([RolesEnum.ADMIN, RolesEnum.COACH]),
  authorizeOwnerOrAdmin,
  _courseController.update
);

router.delete(
  "/courses/:id",
  isAuthenticated,
  authorize([RolesEnum.ADMIN, RolesEnum.COACH]),
  authorizeOwnerOrAdmin,
  _courseController.update
);

export const courseRouter = router;
