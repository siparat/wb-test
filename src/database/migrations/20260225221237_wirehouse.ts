import type { Knex } from "knex";
import { Tariff } from '../models/tariff.model';
import { Warehouse } from '../models/warehouse.model';

export async function up(knex: Knex): Promise<void> {
	await knex.schema.createTable(Tariff.tableName, (table) => {
		table.uuid('id').primary(),
		table.date('date').notNullable()
		table.timestamp('updatedAt', { useTz: true }).defaultTo(knex.fn.now()).notNullable()
	})

	await knex.schema.createTable(Warehouse.tableName, (table) => {
		table.uuid('id').primary(),
		table.uuid('tariffId').references('id').inTable('tariff').onDelete('CASCADE').notNullable()
		table.float('boxDeliveryBase'),
		table.float('boxDeliveryCoefExpr'),
		table.float('naboxDeliveryLiterme'),

		table.float('boxDeliveryMarketplaceBase'),
		table.float('boxDeliveryMarketplaceCoefExpr'),
		table.float('boxDeliveryMarketplaceLiter'),

		table.float('boxStorageBase'),
		table.float('boxStorageCoefExpr'),
		table.float('boxStorageLiter'),

		table.text('geoName'),
		table.text('warehouseName')
	});
}


export async function down(knex: Knex): Promise<void> {
	await knex.schema.dropTableIfExists(Warehouse.tableName);
	await knex.schema.dropTableIfExists(Tariff.tableName);
}

