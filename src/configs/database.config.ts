import { ConfigModule, ConfigService } from '@nestjs/config';
import { IDatabaseModuleAsyncOptions } from '../database/interfaces/knex.interface';

export const getDatabaseConfig = (): IDatabaseModuleAsyncOptions => ({
	imports: [ConfigModule],
	inject: [ConfigService],
	useFactory: (config: ConfigService) => ({
		client: 'pg',
		connection: {
			host: config.getOrThrow<string>('DB_HOST'),
			port: config.getOrThrow<number>('DB_PORT'),
			user: config.getOrThrow<string>('DB_USER'),
			password: config.getOrThrow<string>('DB_PASSWORD'),
			database: config.getOrThrow<string>('DB_NAME')
		},
		migrations: {
			directory: './src/database/migrations'
		}
	})
});
