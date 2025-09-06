import { RegisterResponseDTO } from "../../auth/types/auth.dto";
import { User } from "../user.entity";

export type updateUserDto = Partial<Pick<User, "name" | "email">>;

export type updateUserResponseDto = RegisterResponseDTO;
