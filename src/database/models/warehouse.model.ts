export namespace Warehouse {
	export const tableName = 'warehouse';

	export interface Type {
		id: string;
		tariffId: string;
		boxDeliveryBase?: number;
		boxDeliveryCoefExpr?: number;
		naboxDeliveryLiterme?: number;
		boxDeliveryMarketplaceBase?: number;
		boxDeliveryMarketplaceCoefExpr?: number;
		boxDeliveryMarketplaceLiter?: number;
		boxStorageBase?: number;
		boxStorageCoefExpr?: number;
		boxStorageLiter?: number;
		geoName?: number;
		warehouseName?: number;
	}
}
