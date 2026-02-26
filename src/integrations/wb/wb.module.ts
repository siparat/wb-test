import { Module } from '@nestjs/common';
import { WbClient } from './wb.client';
import { HttpModule } from '@nestjs/axios';
import { getWbHttpClientConfig } from 'src/configs/wb-http-client.config';

@Module({ imports: [HttpModule.registerAsync(getWbHttpClientConfig())], providers: [WbClient], exports: [WbClient] })
export class WbModule {}
