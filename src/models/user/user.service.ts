import { RegisterDTO } from "../auth/types/auth.dto";
import { createArgonHash } from "../auth/util/argon.util";
import { RolesEnum } from "./enums/Roles.enum";
import { updateUserDto } from "./types/user.dto";
import { User } from "./user.entity";
import {
  UserRepository,
  userRepository as userRepositoryy,
} from "./user.repository";

export class UserService {
  constructor(
    private readonly userRepository: UserRepository = userRepositoryy
  ) {}

  async findeByEmail(email: string) {
    // return this.userRepository.findBy({ email: email });
    return this.userRepository.findByEmail(email);
  }

  async findOne(id: string): Promise<User | undefined> {
    return await this.userRepository.getOne(id);
  }

  async updateUserInfo(currentUser: User, updateUser: updateUserDto) {
    if (updateUser.email) {
      currentUser.email = updateUser.email;
    }
    if (updateUser.name) {
      currentUser.name = updateUser.name;
    }
    return this.userRepository.update(currentUser);
  }

  async create(payLoad: RegisterDTO): Promise<User> {
    const { role, email, password, name } = payLoad;
    const hashedPassword = await createArgonHash(password);
    const user: Omit<User, "id"> = {
      name,
      role,
      email,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return this.userRepository.create(user);
  }

  async getUsers() {
    return this.userRepository.getAll();
  }
}

export const userService = new UserService();
