import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Personalización de Sneakers',
      version: '1.0.0',
      description: 'API RESTful para la gestión de diseños de calzado y pedidos de personalización con autenticación Bearer (Supabase Auth).'
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor local de desarrollo'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Ingresa tu token JWT obtenido al iniciar sesión en Supabase'
        }
      },
      schemas: {
        Diseno: {
          type: 'object',
          required: ['nombre', 'estilo', 'colores', 'precio_base'],
          properties: {
            id: { type: 'integer', example: 1 },
            nombre: { type: 'string', example: 'Air Retro Kintsugi' },
            estilo: { type: 'string', example: 'Urbano' },
            colores: { type: 'string', example: 'Negro, Blanco, Dorado' },
            precio_base: { type: 'number', example: 180.0 },
            estado: { type: 'string', enum: ['activo', 'inactivo'], example: 'activo' }
          }
        },
        Pedido: {
          type: 'object',
          required: ['cliente', 'diseno_id', 'talla', 'fecha'],
          properties: {
            id: { type: 'integer', example: 1 },
            cliente: { type: 'string', example: 'Carlos Pérez' },
            diseno_id: { type: 'integer', example: 1 },
            talla: { type: 'number', example: 41 },
            fecha: { type: 'string', format: 'date', example: '2026-12-08' },
            estado: { type: 'string', enum: ['pendiente', 'en_proceso', 'entregado', 'cancelado'], example: 'pendiente' }
          }
        }
      }
    },
    security: [{ bearerAuth: [] }],
    paths: {
      '/api/disenos': {
        get: {
          tags: ['Diseños'],
          summary: 'Listar todos los diseños',
          responses: {
            200: { description: 'Lista de diseños obtenida correctamente' },
            401: { description: 'No autorizado (token faltante o inválido)' }
          }
        },
        post: {
          tags: ['Diseños'],
          summary: 'Crear un nuevo diseño',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Diseno' }
              }
            }
          },
          responses: {
            201: { description: 'Diseño creado exitosamente' },
            400: { description: 'Datos inválidos o precio_base <= 0' },
            401: { description: 'No autorizado' }
          }
        }
      },
      '/api/disenos/{id}': {
        get: {
          tags: ['Diseños'],
          summary: 'Obtener un diseño por ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Diseño encontrado' },
            404: { description: 'Diseño no encontrado' },
            401: { description: 'No autorizado' }
          }
        },
        put: {
          tags: ['Diseños'],
          summary: 'Actualizar un diseño existente',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Diseno' }
              }
            }
          },
          responses: {
            200: { description: 'Diseño actualizado' },
            400: { description: 'Validación fallida' },
            404: { description: 'Diseño no encontrado' },
            401: { description: 'No autorizado' }
          }
        },
        delete: {
          tags: ['Diseños'],
          summary: 'Eliminar un diseño (si no tiene pedidos asociados)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Diseño eliminado' },
            404: { description: 'Diseño no encontrado' },
            409: { description: 'Conflicto: el diseño tiene pedidos asociados' },
            401: { description: 'No autorizado' }
          }
        }
      },
      '/api/pedidos': {
        get: {
          tags: ['Pedidos'],
          summary: 'Listar todos los pedidos con el nombre del diseño',
          responses: {
            200: { description: 'Lista de pedidos' },
            401: { description: 'No autorizado' }
          }
        },
        post: {
          tags: ['Pedidos'],
          summary: 'Crear un pedido (solo si el diseño está activo)',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Pedido' }
              }
            }
          },
          responses: {
            201: { description: 'Pedido registrado' },
            400: { description: 'Diseño inactivo o datos inválidos' },
            404: { description: 'Diseño no existe' },
            401: { description: 'No autorizado' }
          }
        }
      },
      '/api/pedidos/{id}': {
        get: {
          tags: ['Pedidos'],
          summary: 'Obtener un pedido por ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Pedido encontrado' },
            404: { description: 'Pedido no encontrado' },
            401: { description: 'No autorizado' }
          }
        },
        put: {
          tags: ['Pedidos'],
          summary: 'Actualizar un pedido existente',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Pedido' }
              }
            }
          },
          responses: {
            200: { description: 'Pedido actualizado' },
            400: { description: 'Nuevo diseño inactivo o datos inválidos' },
            404: { description: 'Pedido o diseño no encontrado' },
            401: { description: 'No autorizado' }
          }
        },
        delete: {
          tags: ['Pedidos'],
          summary: 'Eliminar un pedido',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
          responses: {
            200: { description: 'Pedido eliminado' },
            404: { description: 'Pedido no encontrado' },
            401: { description: 'No autorizado' }
          }
        }
      }
    }
  },
  apis: []
};

export const swaggerSpec = swaggerJsdoc(options);