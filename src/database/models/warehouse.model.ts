export namespace Warehouse {
	export const tableName = 'warehouse';

	export interface Type {
		id: string;
		tariffId: string;
		boxDeliveryBase: number | null;
		boxDeliveryCoefExpr: number | null;
		boxDeliveryLiter: number | null;
		boxDeliveryMarketplaceBase: number | null;
		boxDeliveryMarketplaceCoefExpr: number | null;
		boxDeliveryMarketplaceLiter: number | null;
		boxStorageBase: number | null;
		boxStorageCoefExpr: number | null;
		boxStorageLiter: number | null;
		geoName: string | null;
		warehouseName: string;
	}
}
