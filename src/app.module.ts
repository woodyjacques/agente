import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AgenteService } from './agente.service.js';
import { AgenteController } from './agente.controller.js';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AppController, AgenteController],
  providers: [AppService, AgenteService],
})
export class AppModule {}