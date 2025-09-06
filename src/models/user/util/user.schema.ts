import z, { ZodType } from "zod";
import { RolesEnum } from "../enums/Roles.enum";
import { User } from "../user.entity";
import { updateUserDto } from "../types/user.dto";

export const userSchema = z.object({
  id: z.string(),
  name: z.string({ message: "name must be string" }),
  email: z.string(),
  role: z.enum(RolesEnum),
  createdAt: z.date(),
  updatedAt: z.date(),
  password: z.string().min(8), // hash value
}) satisfies ZodType<User>; //user schema matches User entity

export const updateUserSchema = userSchema.partial({
  name: true,
  email: true,
}) satisfies ZodType<updateUserDto>;
