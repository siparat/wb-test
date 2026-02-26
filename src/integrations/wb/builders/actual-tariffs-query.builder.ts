import dayjs from 'dayjs';

export class ActualTariffsQueryBuilder {
	private query = new URLSearchParams();

	date(date: Date | 'now'): this {
		this.query.set('date', dayjs(date == 'now' ? undefined : date).format('YYYY-MM-DD'));
		return this;
	}

	build(): URLSearchParams {
		return this.query;
	}
}
