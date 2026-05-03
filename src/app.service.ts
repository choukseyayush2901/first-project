import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  //accessing .env file here
  constructor(private configService: ConfigService) {}

  getHello(): string {
    const appName = this.configService.get<string>(`APP_NAME`);
    return `hello this is app name .env variable ${appName}`;
  }
}
