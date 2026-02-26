import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TerminusModule } from '@nestjs/terminus';
import { AppController } from './app.controller';
import { getDatabaseConfig } from './configs/database.config';
import { DatabaseModule } from './database/database.module';
import { TariffModule } from './tariff/tariff.module';
import { ScheduleModule } from '@nestjs/schedule';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { GoogleSheetsModule } from './integrations/google-sheets/google-sheets.module';

@Module({
	imports: [
		TariffModule,
		GoogleSheetsModule,
		ScheduleModule.forRoot(),
		EventEmitterModule.forRoot(),
		TerminusModule.forRoot(),
		ConfigModule.forRoot({ isGlobal: true }),
		DatabaseModule.forRootAsync(getDatabaseConfig())
	],
	controllers: [AppController]
})
export class AppModule {}
