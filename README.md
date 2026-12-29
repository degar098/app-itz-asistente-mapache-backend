# Asistente Mapache · API REST

API de **Asistente Mapache**, una aplicación de productividad para estudiantes con gestión de tareas y sesiones Pomodoro.

**Frontend:** [degar098/app-itz-asistente-mapache-frontend](https://github.com/degar098/app-itz-asistente-mapache-frontend)

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?logo=mongodb&logoColor=white)
![Auth0](https://img.shields.io/badge/Auth0-EB5424?logo=auth0&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?logo=cloudinary&logoColor=white)

## Funcionalidades

- **Autenticación con Auth0:** la API valida los tokens JWT (RS256) en todas las rutas de `/api`.
- **Tareas por usuario** con estado, categoría, orden e imagen opcional (máximo 5 MB) almacenada en Cloudinary.
- **Categorías** con color. Al eliminar una, sus tareas se conservan.
- **Sesiones Pomodoro** ligadas a una tarea, que se pueden pausar y retomar, con historial filtrable por fecha y tipo.
- **Datos aislados:** cada consulta se filtra por el usuario del token, y no se pueden ligar tareas o categorías ajenas.
- **Validación** de los datos de entrada con express-validator.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Servidor | Node.js, Express 5, TypeScript |
| Base de datos | MongoDB Atlas, Mongoose |
| Autenticación | Auth0, express-oauth2-jwt-bearer |
| Validación | express-validator |
| Imágenes | Multer, Cloudinary |

## Endpoints

Todas las rutas de `/api` requieren el encabezado `Authorization: Bearer <token>`.

| Método | Ruta | Descripción |
| --- | --- | --- |
| POST | `/api/user` | Registrar al usuario después del inicio de sesión |
| GET | `/api/user` | Obtener el perfil |
| PUT | `/api/user` | Actualizar nombre y número de control |
| GET | `/api/task` | Listar tareas (`estatus`, `categorias_id`, `pagina`, `limite`) |
| POST | `/api/task` | Crear tarea (`multipart/form-data`, imagen en `imageFile`) |
| PATCH | `/api/task/orden` | Guardar el orden de la lista (`ids`) |
| PATCH | `/api/task/:id` | Actualizar título, estado, categoría u orden |
| DELETE | `/api/task/:id` | Eliminar tarea |
| GET | `/api/categories` | Listar categorías |
| POST | `/api/categories` | Crear categoría (`nombre`, `color`) |
| DELETE | `/api/categories/:id` | Eliminar categoría |
| GET | `/api/sessions` | Historial de sesiones (`from`, `to`, `type`) |
| POST | `/api/sessions` | Iniciar una sesión Pomodoro (`tareas_id` opcional) |
| PATCH | `/api/sessions/:id` | Pausar, retomar, completar o cancelar |
| GET | `/health` | Comprobar que el servicio está en línea (sin token) |

## Estructura

```
src/
├── controllers/  # Lógica de usuarios, tareas, categorías y sesiones
├── middleware/   # Autenticación y validación
├── models/       # Esquemas de Mongoose
├── routes/       # Definición de rutas
└── index.ts      # Punto de entrada
```

## Ejecutar en local

Requisitos: Node.js 22 o superior, una base de datos MongoDB, una API en Auth0 y una cuenta de Cloudinary.

```bash
git clone https://github.com/degar098/app-itz-asistente-mapache-backend.git
cd app-itz-asistente-mapache-backend
npm install
```

Copia `.env.example` como `.env`, completa los valores y ejecuta:

```bash
npm run dev     # servidor con recarga automática
npm run build   # compila TypeScript a dist/
npm start       # ejecuta la versión compilada
```

La API queda disponible en `http://localhost:3000`.

## Autor

**Edgar De León Ortega** · Ingeniería en Sistemas Computacionales, Instituto Tecnológico de Zacatecas
[GitHub](https://github.com/degar098)
