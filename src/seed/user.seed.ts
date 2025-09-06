import { RolesEnum } from "../models/user/enums/Roles.enum";
import { User } from "../models/user/user.entity";

export const userSeed: User[] = [
  {
    id: "1",
    name: "admin",
    email: "admin@no.com",
    password: "admin123",
    role: RolesEnum.ADMIN,
    updatedAt: new Date(),
    createdAt: new Date(),
  },
];
