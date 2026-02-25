import { DynamicModule, Module } from '@nestjs/common';
import knex from 'knex';
import { KNEX_OPTIONS, KNEX_PROVIDER } from './constants/knex.constants';
import { DatabaseHealthIndicator } from './database.health';
import { DatabaseService } from './database.service';
import { IDatabaseModuleAsyncOptions } from './interfaces/knex.interface';
import { TerminusModule } from '@nestjs/terminus';

@Module({})
export class DatabaseModule {
	static forRootAsync(options: IDatabaseModuleAsyncOptions): DynamicModule {
		return {
			global: true,
			module: DatabaseModule,
			imports: [...(options.imports || []), TerminusModule],
			providers: [
				DatabaseHealthIndicator,
				DatabaseService,
				{
					provide: KNEX_OPTIONS,
					inject: options.inject || [],
					useFactory: options.useFactory
				},
				{
					provide: KNEX_PROVIDER,
					inject: [KNEX_OPTIONS],
					useFactory: (options) => {
						return knex(options);
					}
				}
			],
			exports: [DatabaseService, KNEX_OPTIONS, KNEX_PROVIDER, DatabaseHealthIndicator]
		};
	}
}
