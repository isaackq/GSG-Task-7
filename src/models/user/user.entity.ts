import { RolesEnum } from "./enums/Roles.enum";

export interface User {
  id: string;
  name: string;
  email: string;
  role: RolesEnum;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}
