import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TerminusModule } from '@nestjs/terminus';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { getDatabaseConfig } from './database/configs/database.config';
import { DatabaseModule } from './database/database.module';

@Module({
	imports: [TerminusModule.forRoot(), ConfigModule.forRoot(), DatabaseModule.forRootAsync(getDatabaseConfig())],
	controllers: [AppController],
	providers: [AppService]
})
export class AppModule {}
