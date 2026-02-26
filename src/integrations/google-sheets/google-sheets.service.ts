import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OnEvent } from '@nestjs/event-emitter';
import { google, sheets_v4 } from 'googleapis';
import { TariffUpdatedEvent } from 'src/shared/events/tariff-updated.event';
import { TariffEntity } from 'src/tariff/entities/tariff.entity';

@Injectable()
export class GoogleSheetsService implements OnModuleInit {
	private readonly logger = new Logger(GoogleSheetsService.name);
	private sheets: sheets_v4.Sheets;
	private sheetIds: string[] = [];

	constructor(private configService: ConfigService) {}

	onModuleInit(): void {
		const email = this.configService.get<string>('GOOGLE_SERVICE_ACCOUNT_EMAIL');
		const privateKey = this.configService.get<string>('GOOGLE_PRIVATE_KEY');
		const sheetIdsRaw = this.configService.get<string>('GOOGLE_SHEET_IDS');

		if (!email || !privateKey || !sheetIdsRaw) {
			this.logger.warn('Конфигурация Google Sheets отсутствует');
			return;
		}

		this.sheetIds = sheetIdsRaw.split(',').map((id) => id.trim());

		const auth = new google.auth.JWT({
			email,
			key: privateKey,
			scopes: ['https://www.googleapis.com/auth/spreadsheets']
		});

		this.sheets = google.sheets({ version: 'v4', auth });
	}

	@OnEvent(TariffUpdatedEvent.topic)
	async handleTariffsUpdated(tariff: TariffEntity): Promise<void> {
		if (this.sheetIds.length === 0 || !this.sheets) {
			return;
		}

		this.logger.log('Обновление Google Sheets новыми тарифами');

		const sortedWarehouses = [...tariff.warehouseList].sort((a, b) => {
			const coefA = a.boxDeliveryCoefExpr ?? Number.MAX_SAFE_INTEGER;
			const coefB = b.boxDeliveryCoefExpr ?? Number.MAX_SAFE_INTEGER;
			return coefA - coefB;
		});

		const header = [
			'Warehouse Name',
			'Geo Name',
			'Box Delivery Base',
			'Box Delivery Coef',
			'Box Delivery Liter',
			'Box Storage Base',
			'Box Storage Coef',
			'Box Storage Liter',
			'Box Delivery Marketplace Base',
			'Box Delivery Marketplace Coef Expr',
			'Box Delivery Marketplace Liter'
		];

		const rows = sortedWarehouses.map((w) => [
			w.warehouseName,
			w.geoName || '-',
			w.boxDeliveryBase ?? '-',
			w.boxDeliveryCoefExpr ?? '-',
			w.boxDeliveryLiter ?? '-',
			w.boxStorageBase ?? '-',
			w.boxStorageCoefExpr ?? '-',
			w.boxStorageLiter ?? '-',
			w.boxDeliveryMarketplaceBase ?? '-',
			w.boxDeliveryMarketplaceCoefExpr ?? '-',
			w.boxDeliveryMarketplaceLiter ?? '-'
		]);

		const values = [header, ...rows];

		for (const spreadsheetId of this.sheetIds) {
			try {
				await this.updateSheet(spreadsheetId, 'stocks_coefs', values);
				this.logger.log(`Таблица успешно обновлена: ${spreadsheetId}`);
			} catch (error) {
				this.logger.error(`Ошибка при обновлении таблицы ${spreadsheetId}: ${error.message}`);
			}
		}
	}

	private async updateSheet(spreadsheetId: string, range: string, values: any[][]): Promise<void> {
		await this.sheets.spreadsheets.values.update({
			spreadsheetId,
			range: `'${range}'!A1`,
			valueInputOption: 'RAW',
			requestBody: {
				values
			}
		});
	}
}
