# Personalizaci-n-de-Sneakers
# Personalizaci-n-de-Sneakers
# Sneakers Custom — Sistema Full-Stack de Gestión de Personalización

Aplicación web full-stack para la administración de un catálogo de diseños de calzado personalizado y la gestión de pedidos asociados. Implementa una arquitectura desacoplada con **React + Vite** en el frontend, **Node.js + Express + SQLite** en el backend, autenticación mediante **Supabase Auth (JWT)**, control de acceso basado en roles (**RBAC**) y documentación interactiva **OpenAPI / Swagger**.

---

## Arquitectura y Stack Tecnológico

| Capa | Tecnologías | Responsabilidad |
| :--- | :--- | :--- |
| **Frontend** | React, Vite, React Router DOM, Bootstrap 5.3, `@supabase/supabase-js` | Interfaz de usuario responsive, manejo de sesiones, rutas protegidas y vistas CRUD. |
| **Backend** | Node.js, Express, SQLite (`sqlite` / `sqlite3`), CORS, `dotenv` | API RESTful, validaciones de negocio, integridad referencial y middlewares de seguridad. |
| **Seguridad** | Supabase Auth (JWT Bearer Token) + Middleware RBAC | Autenticación (`401 Unauthorized`) y autorización por rol (`403 Forbidden`). |
| **Documentación** | Swagger UI (`swagger-ui-express`) | Especificación interactiva de endpoints y pruebas con soporte `BearerAuth`. |

---

## Estructura del Proyecto

```text
sneakers-fullstack/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                  # Conexión SQLite, esquema relacional y datos semilla
│   │   │   └── swagger.js             # Configuración OpenAPI 3.0
│   │   ├── controllers/
│   │   │   ├── disenosController.js   # Lógica CRUD e integridad referencial de diseños
│   │   │   └── pedidosController.js   # Lógica CRUD y validación de diseño activo en pedidos
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js      # Validación de token JWT con Supabase (401)
│   │   │   └── roleMiddleware.js      # Control de acceso para administradores (403)
│   │   ├── routes/
│   │   │   ├── disenosRoutes.js       # Rutas /api/disenos
│   │   │   └── pedidosRoutes.js       # Rutas /api/pedidos
│   │   └── app.js                     # Punto de entrada del servidor Express
│   ├── .env.example                   # Plantilla de variables de entorno del backend
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx             # Barra de navegación y cierre de sesión
│   │   │   └── ProtectedRoute.jsx     # Protección de rutas privadas
│   │   ├── config/
│   │   │   └── supabaseClient.js      # Cliente de autenticación Supabase
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx          # Inicio de sesión, registro y recuperación de clave
│   │   │   ├── UpdatePasswordPage.jsx # Actualización de contraseña
│   │   │   ├── DisenosPage.jsx        # Gestión del catálogo de diseños
│   │   │   └── PedidosPage.jsx        # Gestión de pedidos personalizados
│   │   ├── services/
│   │   │   └── apiService.js          # Cliente HTTP con inyección automática de Bearer Token
│   │   ├── App.jsx                    # Configuración de rutas
│   │   └── main.jsx                   # Punto de entrada React
│   ├── .env.example                   # Plantilla de variables de entorno del frontend
│   └── package.json
├── .gitignore
└── README.md