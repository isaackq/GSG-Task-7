import { ZodType } from "zod";
import { LoginDto, RegisterDTO, RegisterWithoutRoleDTO } from "../types/auth.dto";
import { userSchema } from "../../user/util/user.schema";

export const registerDTOSchema = userSchema.pick({
  email: true,
  name: true,
  role: true,
  password: true,
}) satisfies ZodType<RegisterDTO>;

export const registerWithoutRoleDTOSchema = userSchema.pick({
  email: true,
  name: true,
  password: true,
}) satisfies ZodType<RegisterWithoutRoleDTO>;

export const loginDTOSchema = userSchema.pick({
  email: true,
  password: true,
}) satisfies ZodType<LoginDto>;
