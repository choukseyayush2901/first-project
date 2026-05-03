import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {
  getHello(): string {
    return `hello first `;
  }

  getHelloFirst(): string {
    return `this is first hello vello mello`;
  }

  getHelloWithName(name: string): string {
    return `hello ${name} Welocme `;
  }
}
