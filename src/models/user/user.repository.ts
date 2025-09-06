import { userSeed } from "../../seed/user.seed";
import { BaseRepository } from "../../shared/base.repository";
import { User } from "./user.entity";

export class UserRepository extends BaseRepository<User> {
  private idCounter: number = 2;

  constructor(data: User[]) {
    super(data);
  }

  async create(user: Omit<User, "id">): Promise<User> {
    const newUser: User = {
      ...user,
      id: String(this.idCounter++),
    };

    return await super.create(newUser);
  }

  async findByEmail(email: string): Promise<User | undefined> {
    const user = this.data.find((user) => user.email === email);
    if (!user) {
      return undefined;
    }
    return user;
  }
}

export const userRepository = new UserRepository(userSeed);
