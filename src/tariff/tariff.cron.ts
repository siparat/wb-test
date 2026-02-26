import { Controller, Get } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { TariffService } from './tariff.service';

@Controller()
export class TariffCron {
	constructor(private tariffService: TariffService) {}

	@Get()
	@Cron(CronExpression.EVERY_HOUR)
	async updateActualTariffs(): Promise<any> {
		this.tariffService.updateActualTariffs();
	}
}
