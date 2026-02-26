import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
	await knex.schema.createTable('tariff', (table) => {
		table.uuid('id').primary(),
		table.date('date').notNullable()
		table.timestamp('updatedAt', { useTz: true }).defaultTo(knex.fn.now()).notNullable()
	})

	await knex.schema.createTable('warehouse', (table) => {
		table.uuid('id').primary(),
		table.uuid('tariffId').references('id').inTable('tariff').onDelete('CASCADE').notNullable()
		table.float('boxDeliveryBase'),
		table.float('boxDeliveryCoefExpr'),
		table.float('boxDeliveryLiter'),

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
	await knex.schema.dropTableIfExists('warehouse');
	await knex.schema.dropTableIfExists('tariff');
}

