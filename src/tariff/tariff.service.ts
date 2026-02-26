import { Injectable } from '@nestjs/common';
import { WbClient } from 'src/integrations/wb/wb.client';
import { TariffEntity } from './entities/tariff.entity';
import { TariffRepository } from './tariff.repository';

@Injectable()
export class TariffService {
	constructor(
		private wbClient: WbClient,
		private tariffRepository: TariffRepository
	) {}

	async updateActualTariffs(): Promise<void> {
		const tariffDto = await this.wbClient.getActualTariffs();
		if (!tariffDto) {
			return;
		}

		const tariff = TariffEntity.fromDto(new Date(), tariffDto);
		await this.tariffRepository.saveActualTariff(tariff);
	}
}
