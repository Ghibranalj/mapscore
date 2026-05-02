import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { HelloService } from './hello.service';

@Controller('hello')
export class HelloController {

    constructor(
        private readonly helloer: HelloService
    ) {}

    @Get()
    getHello(): { message: string } {
        return {
            message: this.helloer.getHello(),
        };
    }
}
