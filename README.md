# PedidosApp

Este es el proyecto fullstack de gestión de pedidos que construí para el reto. Lo desarrollé utilizando .NET 8 para el backend y React + TypeScript para el frontend, priorizando un enfoque de código limpio y una arquitectura ordenada.

Mi objetivo fue crear una solución robusta pero sencilla, evitando dependencias innecesarias y manteniendo el control total sobre la lógica del negocio y la base de datos.

---

## Despliegue en Producción

Puedes probar la aplicación en vivo en los siguientes enlaces:

- Frontend (Vercel): [https://pedidos-app-front.vercel.app/login](https://pedidos-app-front.vercel.app/login)
- Backend API & Swagger: [https://pedidosappback-nutu.onrender.com/swagger/index.html](https://pedidosappback-nutu.onrender.com/swagger/index.html)

---


## Tecnologías que utilicé

- Backend: .NET 8 con Clean Architecture (Domain, Application, Infrastructure, API).
- Frontend: React 18, TypeScript y CSS.
- Base de Datos: PostgreSQL.
- Seguridad: Autenticación JWT con hashing BCrypt.

---

## Cómo ejecutar mi proyecto

Sigue estos pasos para levantarlo en tu entorno local.

## Base de Datos (Supabase vs Local)
 
 Actualmente, el proyecto está configurado para conectarse a Supabase. La cadena de conexión en appsettings.json apunta a esta instancia, por lo que no necesitas instalar PostgreSQL localmente para probar la aplicación.
 
 Sin embargo, si prefieres ejecutar la base de datos en tu entorno local, sigue estos pasos:
 
 ### Configuración Local (Opcional)
 
 1. Crea una base de datos vacía llamada PedidosAppDb en tu servidor PostgreSQL local.
 2. Ejecuta el script SQL ubicado en Backend/Scripts/seed_data.sql.
 3. Actualiza la cadena de conexión DefaultConnection en Backend/PedidosApp.API/appsettings.json para que apunte a tu base de datos local.
 
 Este script contiene las tablas y datos de prueba (usuario admin y pedidos) iniciales.

### 2. Backend (.NET)

Desde la terminal, en la carpeta Backend:

```bash
cd Backend
dotnet restore
dotnet run --project PedidosApp.API
```

La API quedará escuchando en http://localhost:5286.

Nota: La cadena de conexión está en appsettings.json. Si usas credenciales diferentes a postgres/postgres, ajústalo ahí.

### 3. Frontend (React)

En otra terminal, ve a la carpeta Front:

```bash
cd Front
npm install
npm start
```

El navegador se abrirá automáticamente en http://localhost:3000.

---

## Credenciales de Acceso

Puedes usar el usuario administrador que incluí en el script de base de datos:

- Email: admin@pedidos.com
- Password: Admin123!

---

## Endpoints Principales

La API expone los siguientes endpoints (protegidos por JWT):

- POST /auth/login - Autenticación.
- GET /api/pedidos - Listado de pedidos.
- POST /api/pedidos - Crear nuevo pedido.
- PUT /api/pedidos/{id} - Modificar pedido.
- DELETE /api/pedidos/{id} - Eliminar pedido.

Cualquier duda sobre la implementación o la estructura del código, estoy a disposición.
