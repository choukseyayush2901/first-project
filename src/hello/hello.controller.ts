import { Controller, Get, Param, Query } from '@nestjs/common';
import { HelloService } from './hello.service';

@Controller('hello')
export class HelloController {
  constructor(private readonly helloService: HelloService) {}

  @Get()
  getHello(): string {
    return this.helloService.getHello();
  }

  @Get(`first`)
  getHelloFirst(): string {
    return this.helloService.getHelloFirst();
  }

  // now we have 2 ways to pass name

  // 1 way
  @Get(`second/:name`)
  getHelloWithName(@Param(`name`) name: string): string {
    return this.helloService.getHelloWithName(name);
  }

  // passing as a query
  @Get(`query`)
  getHelloWithQuery(@Query(`name`) name: string): string {
    return this.helloService.getHelloWithName(name || `ayushJi`);
  }
}
