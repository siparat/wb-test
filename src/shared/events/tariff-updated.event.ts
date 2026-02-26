import { TariffEntity } from 'src/tariff/entities/tariff.entity';

export namespace TariffUpdatedEvent {
	export const topic = 'tariff.updated.event';

	export type Payload = TariffEntity;
}
