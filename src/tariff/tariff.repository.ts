import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Knex } from 'knex';
import { DatabaseService } from 'src/database/database.service';
import { Tariff } from 'src/database/models/tariff.model';
import { Warehouse } from 'src/database/models/warehouse.model';
import { TariffEntity } from './entities/tariff.entity';
import { WarehouseEntity } from './entities/warehouse.entity';

@Injectable()
export class TariffRepository {
	constructor(private readonly databaseService: DatabaseService) {}

	async saveActualTariff(tariff: TariffEntity): Promise<void> {
		await this.databaseService.client.transaction(async (trx) => {
			const tariffId = await this.getOrCreateTariff(trx, tariff.date);
			await this.upsertWarehouses(
				trx,
				tariff.warehouseList.map((w) => w.setTariffId(tariffId))
			);
		});
	}

	private async getOrCreateTariff(trx: Knex.Transaction, date: string): Promise<string> {
		const existingTariff = await trx<{ id: string }>(Tariff.tableName).select('id').where('date', date).first();
		if (existingTariff) {
			return existingTariff.id;
		}

		const tariffId = randomUUID();
		await trx(Tariff.tableName).insert({ id: tariffId, date });
		return tariffId;
	}

	private async upsertWarehouses(trx: Knex.Transaction, warehouseList: WarehouseEntity[]): Promise<void> {
		if (warehouseList.length === 0) {
			return;
		}

		await trx<Warehouse.Type>(Warehouse.tableName)
			.insert(
				warehouseList.map((w) => ({
					id: randomUUID(),
					tariffId: w.tariffId,
					boxDeliveryBase: w.boxDeliveryBase,
					boxDeliveryCoefExpr: w.boxDeliveryCoefExpr,
					boxDeliveryLiter: w.boxDeliveryLiter,
					boxDeliveryMarketplaceBase: w.boxDeliveryMarketplaceBase,
					boxDeliveryMarketplaceCoefExpr: w.boxDeliveryMarketplaceCoefExpr,
					boxDeliveryMarketplaceLiter: w.boxDeliveryMarketplaceLiter,
					boxStorageBase: w.boxStorageBase,
					boxStorageCoefExpr: w.boxStorageCoefExpr,
					boxStorageLiter: w.boxStorageLiter,
					geoName: w.geoName,
					warehouseName: w.warehouseName
				}))
			)
			.onConflict(['tariffId', 'warehouseName'])
			.merge([
				'tariffId',
				'boxDeliveryBase',
				'boxDeliveryCoefExpr',
				'boxDeliveryLiter',
				'boxDeliveryMarketplaceBase',
				'boxDeliveryMarketplaceCoefExpr',
				'boxDeliveryMarketplaceLiter',
				'boxStorageBase',
				'boxStorageCoefExpr',
				'boxStorageLiter',
				'geoName'
			]);

		const tariffId = warehouseList[0].tariffId;
		await trx<Tariff.Type>(Tariff.tableName).where('id', tariffId).update({ updatedAt: new Date().toISOString() });
	}
}
