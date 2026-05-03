import { Module } from '@nestjs/common';
import { HelloController } from './hello.controller';
import { HelloService } from './hello.service';

@Module({
  controllers: [HelloController],
  providers: [HelloService],
  // exporting helloService
  exports: [HelloService],
})
export class HelloModule {}

// aab jo bhe module iss hellomodule ko import karega wo hello module
// ki service helloservice ko use kar payega
// abhi hm usermodule me hellomodule ko import karne vale hai
