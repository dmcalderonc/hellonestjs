import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): any {
    return {
      "service":"Hello Nestjs Service",
      "version": "0.0.1"
    };

  }
}
