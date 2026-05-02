import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { HelloService } from './hello/hello.service';
import { HelloController } from './hello/hello.controller';
import { DbModule } from './db.module';

@Module({
  imports: [DbModule],
  controllers: [AppController, HelloController],
  providers: [HelloService],
})
export class AppModule {}
