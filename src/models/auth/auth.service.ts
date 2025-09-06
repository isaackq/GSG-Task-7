import { removeFields } from "../../utils/object.util";
import { User } from "../user/user.entity";
import { userService as userServicee, UserService } from "../user/user.service";
import {
  LoginDto,
  LoginResponseDTOWithJWT,
  RegisterDTO,
  RegisterResponseDTO,
} from "./types/auth.dto";
import { verifyArgonHash } from "./util/argon.util";
import { SignJwt } from "./util/jwt.util";

export class AuthService {
  constructor(private readonly userService: UserService = userServicee) {}

  async login(payLoad: LoginDto): Promise<LoginResponseDTOWithJWT | null> {
    const user = await this.userService.findeByEmail(payLoad.email);
    if (!user) {
      return null;
    }
    const isPasswordmatch: boolean = await verifyArgonHash(
      payLoad.password,
      user.password
    );
    if (!isPasswordmatch) {
      return null;
    }

    const token = SignJwt({ sup: user.id, email: user.email, role: user.role });

    return {
      data: removeFields(user, ["password"]),
      token,
    };
  }

  async register(payLoad: RegisterDTO): Promise<RegisterResponseDTO | null> {
    const user = await this.userService.create(payLoad);
    // if (!user) {
    //   return null;
    // }
    return removeFields(user, ["password"]);
  }
}
export const authService = new AuthService();
