import { HttpModuleAsyncOptions } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';

export const getWbHttpClientConfig = (): HttpModuleAsyncOptions => ({
	imports: [ConfigModule],
	inject: [ConfigService],
	useFactory: (config: ConfigService) => ({
		baseURL: config.getOrThrow('WB_BASE_URL'),
		headers: { Authorization: config.getOrThrow('WB_TOKEN') }
	})
});
