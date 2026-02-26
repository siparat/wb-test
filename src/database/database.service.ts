import { Inject, Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { Knex } from 'knex';
import { KNEX_PROVIDER } from './constants/knex.constants';

@Injectable()
export class DatabaseService implements OnModuleInit {
	private readonly logger = new Logger(DatabaseService.name);
	constructor(@Inject(KNEX_PROVIDER) public readonly client: Knex) {}

	async onModuleInit(): Promise<void> {
		this.logger.log('Запуск миграций...');
		try {
			await this.client.migrate.latest();
			this.logger.log('Миграции применены');
		} catch (error) {
			this.logger.error('Ошибки при применении миграций', error.stack);
		}
	}
}
