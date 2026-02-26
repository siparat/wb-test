import { Injectable } from '@nestjs/common';
import { WbClient } from 'src/integrations/wb/wb.client';
import { TariffEntity } from './entities/tariff.entity';
import { TariffRepository } from './tariff.repository';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { TariffUpdatedEvent } from 'src/shared/events/tariff-updated.event';

@Injectable()
export class TariffService {
	constructor(
		private wbClient: WbClient,
		private tariffRepository: TariffRepository,
		private eventEmitter: EventEmitter2
	) {}

	async updateActualTariffs(): Promise<void> {
		const tariffDto = await this.wbClient.getActualTariffs();
		if (!tariffDto) {
			return;
		}

		const tariff: TariffUpdatedEvent.Payload = TariffEntity.fromDto(new Date(), tariffDto);
		await this.tariffRepository.saveActualTariff(tariff);

		this.eventEmitter.emit(TariffUpdatedEvent.topic, tariff);
	}
}
