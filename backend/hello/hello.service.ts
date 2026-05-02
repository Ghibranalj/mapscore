import { Inject, Injectable } from '@nestjs/common';
import { DB, Database } from '../db.module';
import { users } from '../schema';

@Injectable()
export class HelloService {

	constructor(@Inject(DB) private db: Database) {}

	getHello(): string {
		return "hello world";
	}

	async listUsers() {
		return this.db.select().from(users);
	}

}
