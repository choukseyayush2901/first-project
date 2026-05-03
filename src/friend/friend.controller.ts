import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { FriendService } from './friend.service';

@Controller('friend')
export class FriendController {
  constructor(private readonly friendService: FriendService) {}

  @Get()
  getAllFriend() {
    return this.friendService.getAllFriend();
  }

  @Get(`:id`)
  getFriendById(@Param(`id`, ParseIntPipe) id: number) {
    return this.friendService.getFriendById(id);
  }

  @Get(`:id/welcome`)
  getFriendWithWelcome(@Param(`id`, ParseIntPipe) id: number) {
    return this.friendService.getFriendWithWelcome(id);
  }
}
