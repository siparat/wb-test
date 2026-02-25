import { FactoryProvider, ModuleMetadata } from '@nestjs/common';
import { Knex } from 'knex';

export interface IDatabaseModuleAsyncOptions
	extends Pick<FactoryProvider<Knex.Config<any>>, 'inject' | 'useFactory'>, Pick<ModuleMetadata, 'imports'> {}
