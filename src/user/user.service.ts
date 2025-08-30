import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  private users: User[] = [];
  private lastId = 0;

  create(createUserInput: CreateUserInput) {
    const newUser = {
      ID: ++this.lastId,
      ...createUserInput,
    };
    this.users.push(newUser);
    return newUser;
  }

  findAll() {
    return this.users;
  }

  findOne(id: number): User {
    let user = this.users.find((p) => p.ID == id);
    if (!user) {
      throw new NotFoundException(`User not found`);
    }
    return user;
  }
  findUserFilter(id: number): User[] {
    let user = this.users.filter((p) => p.ID == id);
    if (!user) {
      throw new NotFoundException(`User not found`);
    }
    return user;
  }
  // update(id: number,) {
  //   return `This action updates a #${id} user`;
  // }

  remove(id: number) {
    let userIndex = this.users.findIndex((p) => p.ID == id);
    let removed = this.users.splice(userIndex, 1)[0];
    return removed;
  }
}
