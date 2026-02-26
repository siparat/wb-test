import { Module } from '@nestjs/common';
import { WbModule } from 'src/integrations/wb/wb.module';
import { TariffCron } from './tariff.cron';
import { TariffRepository } from './tariff.repository';
import { TariffService } from './tariff.service';

@Module({ imports: [WbModule], controllers: [TariffCron], providers: [TariffService, TariffRepository] })
export class TariffModule {}
