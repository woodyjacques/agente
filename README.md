# Agente con NestJS y la API de Claude

Un agente construido con [NestJS](https://nestjs.com) y la [API de Claude](https://platform.claude.com) que responde preguntas sobre una tienda ficticia de tecnología. Claude usa una herramienta llamada `buscar_producto` que consulta un inventario en memoria con tres productos (teclado, mouse y monitor), cada uno con su precio y su stock.

## Requisitos

- [Node.js](https://nodejs.org) instalado
- Nest CLI:

```bash
npm i -g @nestjs/cli
```

- [Visual Studio Code](https://code.visualstudio.com) (editor y terminal)

## Pasos

### 1. Crear el proyecto

```bash
cd desktop
nest new agente
```

Respuestas del asistente de Nest:

- Gestor de paquetes: **npm**
- Observe: **No**
- Skills: **ninguna**
- Módulos: **ESM**

### 2. Instalar las librerías

Abre la carpeta `agente` en Visual Studio Code y, desde su terminal, instala el SDK de Anthropic y el módulo de configuración de Nest:

```bash
npm i @anthropic-ai/sdk @nestjs/config
```

### 3. Crear el controlador y el servicio del agente

```bash
nest g controller agente --flat --no-spec
nest g service agente --flat --no-spec
```

### 4. Crear el archivo `.env`

En la raíz del proyecto crea un archivo `.env` con tu clave de API:

```env
ANTHROPIC_API_KEY=tu_clave_aqui
```

La clave se crea en [platform.claude.com](https://platform.claude.com) → **Claves de API** → **Crear clave**.

> ⚠️ **Aviso:** el archivo `.env` no se sube a GitHub. Comprueba que `.env` esté en tu `.gitignore` antes de hacer commit.

### 5. Código

| Archivo | Qué hace |
| --- | --- |
| `src/agente.service.ts` | Define el inventario en memoria (teclado, mouse, monitor con precio y stock), declara la herramienta `buscar_producto` y ejecuta el bucle con Claude (modelo `claude-opus-5-6`): envía el mensaje, y mientras Claude pida usar la herramienta, la ejecuta y devuelve el resultado, hasta un máximo de 5 vueltas. |
| `src/agente.controller.ts` | Expone la ruta `POST /agente`. Recibe `{ "mensaje": "..." }` y responde `{ "respuesta": "..." }` con lo que contestó el agente. |
| `src/app.controller.ts` | Controlador de ejemplo que genera Nest. Responde `GET /` con un "Hello World!". |
| `src/app.module.ts` | Módulo raíz. Carga `ConfigModule.forRoot()` para leer el `.env` y registra `AgenteController` y `AgenteService`. |

### 6. Ejecutar

```bash
npm run start:dev
```

El servidor arranca en `http://localhost:3000`.

### 7. Probar desde otra terminal

```bash
curl -X POST localhost:3000/agente -H "Content-Type: application/json" -d '{"mensaje":"¿Tienen teclados? ¿Cuánto cuesta un mouse?"}'
```

Respuesta esperada (aproximada):

```json
{ "respuesta": "Los teclados están agotados por ahora (su precio es 25). El mouse cuesta 15 y tenemos 12 disponibles." }
```

En la terminal del servidor verás cada vez que Claude llama a la herramienta, por ejemplo:

```
🔧 buscar_producto { nombre: 'teclado' }
🔧 buscar_producto { nombre: 'mouse' }
```

## Video

📺 Enlace de YouTube: _(pendiente)_

## Autor

[@IngWoody](https://github.com/IngWoody)
