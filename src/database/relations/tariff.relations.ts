import { Tariff } from '../models/tariff.model';
import { Warehouse } from '../models/warehouse.model';

export interface TariffWithWarehouseList extends Tariff.Type {
	warehouseList: Warehouse.Type[];
}
