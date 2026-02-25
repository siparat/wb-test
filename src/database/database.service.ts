import { Inject, Injectable } from '@nestjs/common';
import { Knex } from 'knex';
import { KNEX_PROVIDER } from './constants/knex.constants';

@Injectable()
export class DatabaseService {
	constructor(@Inject(KNEX_PROVIDER) public readonly client: Knex) {}
}
