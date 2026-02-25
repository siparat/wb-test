import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckResult, HealthCheckService, HealthIndicatorResult } from '@nestjs/terminus';
import { DatabaseHealthIndicator } from './database/database.health';

@Controller()
export class AppController {
	constructor(
		private readonly healthService: HealthCheckService,
		private readonly databaseHealthIndicator: DatabaseHealthIndicator
	) {}

	@Get('health')
	@HealthCheck()
	health(): Promise<HealthCheckResult> {
		return this.healthService.check([
			(): Promise<HealthIndicatorResult> => this.databaseHealthIndicator.isHealthy('database')
		]);
	}
}
