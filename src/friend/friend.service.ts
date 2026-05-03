import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';
import { UserService } from 'src/user/user.service';

@Injectable()
export class FriendService {
  constructor(
    private readonly userService: UserService,
    private readonly helloService: HelloService,
  ) {}

  getAllFriend() {
    return [
      { id: 1, name: `modi` },
      { id: 2, name: `trump` },
      { id: 3, name: `miloni` },
      { id: 4, name: `macron` },
      { id: 5, name: `scott` },
    ];
  }

  getFriendById(id: number) {
    const friend = this.getAllFriend().find((fri) => fri.id === id);
    return friend;
  }

  getFriendWithWelcome(id: number) {
    const user = this.getFriendById(id);
    if (!user) {
      return `user not found! try again...`;
    }
    return this.helloService.getHelloWithName(user.name);
  }
}
