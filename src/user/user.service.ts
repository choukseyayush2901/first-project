import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
  // injecting helloService into userService
  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      { id: 1, name: `Ayush` },
      { id: 2, name: `Arjun` },
      { id: 3, name: `Ayushi` },
      { id: 4, name: `ModiJi` },
      { id: 5, name: `Trump` },
      { id: 6, name: `Macron` },
      { id: 7, name: `MiloniJi` },
    ];
  }

  getUserById(id: number) {
    const user = this.getAllUsers().find((user) => user.id === id);
    return user;
  }

  getWelcomeMessage(userId: number) {
    const user = this.getUserById(userId);
    if (!user) {
      return `user not found! try again...`;
    }
    return this.helloService.getHelloWithName(user?.name);
  }
}
