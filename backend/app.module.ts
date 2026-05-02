import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { HelloService } from './hello/hello.service';
import { HelloController } from './hello/hello.controller';

@Module({
  imports: [],
  controllers: [AppController, HelloController],
  providers: [HelloService],
})
export class AppModule {}
