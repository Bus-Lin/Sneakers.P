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
```

---

## Seguridad, Roles y Reglas de Negocio

* **Autenticación (`401 Unauthorized`):** Todas las rutas bajo `/api/disenos` y `/api/pedidos` exigen un encabezado `Authorization: Bearer <JWT>` válido emitido por Supabase Auth.
* **Autorización RBAC (`403 Forbidden`):**
  * **Operador (por defecto):** Puede consultar (`GET`), crear (`POST`) y actualizar (`PUT`) diseños y pedidos.
  * **Administrador (`app_metadata.role = "admin"`):** Único rol autorizado para ejecutar operaciones de eliminación (`DELETE`).
* **Integridad Referencial (`409 Conflict`):** El sistema impide eliminar un diseño del catálogo si existen pedidos vinculados a su `diseno_id`.
* **Validación de Negocio (`400 Bad Request`):** No se permite registrar pedidos asociados a un diseño cuyo estado sea `inactivo`.

---

## Instalación y Ejecución Local

### 1. Clonar el repositorio
```bash
git clone https://github.com/Mente-Universitaria/Sneakers.P.git
cd Sneakers.P/sneakers-fullstack
```

### 2. Configurar y levantar el Backend
Abre una terminal en la carpeta `backend`:
```bash
cd backend
npm install
```
Crea el archivo `.env` a partir de `.env.example` y completa tus credenciales de Supabase:
```env
PORT=3000
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_ANON_KEY=tu_clave_publica_anon
```
Inicia el servidor:
```bash
npm run dev
```
* **API Base:** `http://localhost:3000/api`
* **Documentación Swagger:** `http://localhost:3000/api-docs`

### 3. Configurar y levantar el Frontend
Abre una segunda terminal en la carpeta `frontend`:
```bash
cd frontend
npm install
```
Crea el archivo `.env` a partir de `.env.example`:
```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_clave_publica_anon
VITE_API_URL=http://localhost:3000/api
```
Inicia la aplicación web:
```bash
npm run dev
```
* **Aplicación Web:** `http://localhost:5173`