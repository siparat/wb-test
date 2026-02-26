import { WbTariffDto } from 'src/integrations/wb/dto/wb-tariff.dto';

export class WarehouseEntity {
	constructor(
		public boxDeliveryBase: number | null,
		public boxDeliveryCoefExpr: number | null,
		public boxDeliveryLiter: number | null,
		public boxDeliveryMarketplaceBase: number | null,
		public boxDeliveryMarketplaceCoefExpr: number | null,
		public boxDeliveryMarketplaceLiter: number | null,
		public boxStorageBase: number | null,
		public boxStorageCoefExpr: number | null,
		public boxStorageLiter: number | null,
		public geoName: string | null,
		public warehouseName: string,
		public tariffId: string
	) {}

	static fromTariffDto(
		warehouse: WbTariffDto['response']['data']['warehouseList'][number],
		tariffId?: string
	): WarehouseEntity {
		return new WarehouseEntity(
			WarehouseEntity.parseBoxNumber(warehouse.boxDeliveryBase),
			WarehouseEntity.parseBoxNumber(warehouse.boxDeliveryCoefExpr),
			WarehouseEntity.parseBoxNumber(warehouse.boxDeliveryLiter),
			WarehouseEntity.parseBoxNumber(warehouse.boxDeliveryMarketplaceBase),
			WarehouseEntity.parseBoxNumber(warehouse.boxDeliveryMarketplaceCoefExpr),
			WarehouseEntity.parseBoxNumber(warehouse.boxDeliveryMarketplaceLiter),
			WarehouseEntity.parseBoxNumber(warehouse.boxStorageBase),
			WarehouseEntity.parseBoxNumber(warehouse.boxStorageCoefExpr),
			WarehouseEntity.parseBoxNumber(warehouse.boxStorageLiter),
			WarehouseEntity.parseNullableString(warehouse.geoName),
			warehouse.warehouseName,
			tariffId || ''
		);
	}

	setTariffId(tariffId: string): this {
		this.tariffId = tariffId;
		return this;
	}

	private static parseNullableString(value: string): string | null {
		const normalized = value.trim();
		if (normalized === '' || normalized === '-') {
			return null;
		}

		return normalized;
	}

	private static parseBoxNumber(value: string): number | null {
		const sanitized = WarehouseEntity.parseNullableString(value);
		if (sanitized === null) {
			return null;
		}

		const parsed = Number.parseFloat(sanitized.replace(',', '.'));
		return Number.isFinite(parsed) ? parsed : null;
	}
}
