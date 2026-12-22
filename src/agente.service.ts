import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Anthropic from '@anthropic-ai/sdk';

const inventario = [
  { nombre: 'teclado', precio: 25, stock: 0 },
  { nombre: 'mouse', precio: 15, stock: 12 },
  { nombre: 'monitor', precio: 180, stock: 4 },
];

const herramientas: Anthropic.Tool[] = [
  {
    name: 'buscar_producto',
    description: 'Busca un producto en el inventario y devuelve su precio y su stock.',
    input_schema: {
      type: 'object',
      properties: {
        nombre: { type: 'string', description: 'Nombre del producto, por ejemplo "mouse"' },
      },
      required: ['nombre'],
    },
  },
];

@Injectable()
export class AgenteService {
  private client: Anthropic;

  constructor(config: ConfigService) {
    this.client = new Anthropic({ apiKey: config.get('ANTHROPIC_API_KEY') });
  }

  private ejecutarHerramienta(nombre: string, input: any): string {
    if (nombre === 'buscar_producto') {
      const q = String(input.nombre).toLowerCase();
      const p = inventario.find((x) => q.includes(x.nombre) || x.nombre.includes(q));
      return p ? JSON.stringify(p) : 'Producto no encontrado';
    }
    return 'Herramienta desconocida';
  }

  async preguntar(mensaje: string): Promise<string> {
    const mensajes: Anthropic.MessageParam[] = [{ role: 'user', content: mensaje }];

    for (let vuelta = 0; vuelta < 5; vuelta++) {
      const respuesta = await this.client.messages.create({
        model: 'claude-opus-5-6',
        max_tokens: 16000,
        system: 'Eres el asistente de una tienda en línea de tecnología. Responde corto y en español.',
        tools: herramientas,
        messages: mensajes,
      });

      if (respuesta.stop_reason !== 'tool_use') {
        return respuesta.content
          .filter((b): b is Anthropic.TextBlock => b.type === 'text')
          .map((b) => b.text)
          .join('');
      }

      mensajes.push({ role: 'assistant', content: respuesta.content });
      const resultados: Anthropic.ToolResultBlockParam[] = [];
      for (const bloque of respuesta.content) {
        if (bloque.type === 'tool_use') {
          console.log('🔧', bloque.name, bloque.input);
          resultados.push({
            type: 'tool_result',
            tool_use_id: bloque.id,
            content: this.ejecutarHerramienta(bloque.name, bloque.input),
          });
        }
      }
      mensajes.push({ role: 'user', content: resultados });
    }
    return 'No pude terminar la tarea.';
  }
}