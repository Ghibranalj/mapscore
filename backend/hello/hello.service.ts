import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {

	constructor(){}

	getHello(): string{
		return "hello world"
	}
}
