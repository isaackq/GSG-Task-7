import { User } from "../../user/user.entity";

export type LoginDto = {
  email: string;
  password: string;
};

export type LoginResponseDTO = Omit<User, "password">;

export type LoginResponseDTOWithJWT = {
  data: LoginResponseDTO;
  token: string;
};

export type RegisterDTO = Pick<User, "role" | "email" | "name" | "password">;
export type RegisterWithoutRoleDTO = Pick<User, "email" | "name" | "password">;
export type RegisterResponseDTO = LoginResponseDTO;
