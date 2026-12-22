import { Body, Controller, Post } from '@nestjs/common';
import { AgenteService } from './agente.service.js';

@Controller('agente')
export class AgenteController {
  constructor(private readonly agente: AgenteService) {}

  @Post()
  async preguntar(@Body('mensaje') mensaje: string) {
    return { respuesta: await this.agente.preguntar(mensaje) };
  }
}