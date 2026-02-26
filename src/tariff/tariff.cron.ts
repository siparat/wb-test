import { Controller, Post } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { TariffService } from './tariff.service';

@Controller('tariff')
export class TariffCron {
	constructor(private tariffService: TariffService) {}

	@Post('update')
	@Cron(CronExpression.EVERY_HOUR)
	async updateActualTariffs(): Promise<any> {
		await this.tariffService.updateActualTariffs();
		return { success: true };
	}
}
