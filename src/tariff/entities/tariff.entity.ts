import { WbTariffDto } from 'src/integrations/wb/dto/wb-tariff.dto';
import { WarehouseEntity } from './warehouse.entity';
import dayjs from 'dayjs';

export class TariffEntity {
	constructor(
		public readonly date: string,
		public readonly warehouseList: WarehouseEntity[]
	) {}

	static fromDto(date: string | Date, dto: WbTariffDto): TariffEntity {
		const warehouseList = dto.response.data.warehouseList.map((warehouse): WarehouseEntity => {
			return WarehouseEntity.fromTariffDto(warehouse);
		});
		const normalizedDate = dayjs(date).format('YYYY-MM-DD');
		return new TariffEntity(normalizedDate, warehouseList);
	}
}
