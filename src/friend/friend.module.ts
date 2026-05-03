import { Module } from '@nestjs/common';
import { FriendService } from './friend.service';
import { FriendController } from './friend.controller';
import { UserModule } from 'src/user/user.module';
import { HelloModule } from 'src/hello/hello.module';

@Module({
  imports: [UserModule, HelloModule],
  providers: [FriendService],
  controllers: [FriendController],
})
export class FriendModule {}
