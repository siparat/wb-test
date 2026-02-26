import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
	await knex.schema.alterTable('warehouse', (table) => {
		table.unique(['warehouseName', 'tariffId'], {
			indexName: 'warehouse_warehouseName_tariffId_unique'
		});
	});
}


export async function down(knex: Knex): Promise<void> {
	await knex.schema.alterTable('warehouse', (table) => {
		table.dropUnique(['warehouseName', 'tariffId'], 'warehouse_warehouseName_tariffId_unique');
	});
}

