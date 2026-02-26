import { Injectable, Logger } from '@nestjs/common';
import { WbTariffDto } from './dto/wb-tariff.dto';
import { HttpService } from '@nestjs/axios';
import { ActualTariffsQueryBuilder } from './builders/actual-tariffs-query.builder';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

@Injectable()
export class WbClient {
	private readonly logger = new Logger(WbClient.name);

	constructor(private http: HttpService) {}

	async getActualTariffs(): Promise<WbTariffDto | null> {
		try {
			const params = new ActualTariffsQueryBuilder().date('now').build();
			const result = await firstValueFrom(this.http.get<WbTariffDto>('tariffs/box', { params }));
			return result.data;
		} catch (error: unknown) {
			if (error instanceof AxiosError) {
				this.logger.error(
					`Не удалось получить актуальные тарифы WB: ${error.message}`,
					`status=${error.response?.status ?? 'unknown'} body=${JSON.stringify(error.response?.data)}`
				);
			} else if (error instanceof Error) {
				this.logger.error(`Не удалось получить актуальные тарифы WB: ${error.message}`, error.stack);
			} else {
				this.logger.error('Не удалось получить актуальные тарифы WB: неизвестная ошибка');
			}

			return null;
		}
	}
}
