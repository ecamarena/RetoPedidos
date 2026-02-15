-- =============================================
-- Script para PedidosAppDb (PostgreSQL)
-- =============================================

CREATE TABLE IF NOT EXISTS "Usuarios" (
    "Id"           SERIAL PRIMARY KEY,
    "Email"        VARCHAR(256) NOT NULL,
    "Password"     VARCHAR(256) NOT NULL,
    "Nombre"       VARCHAR(256) NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS "IX_Usuarios_Email"
    ON "Usuarios" ("Email");

CREATE TABLE IF NOT EXISTS "Pedidos" (
    "Id"            SERIAL PRIMARY KEY,
    "NumeroPedido"  VARCHAR(50)    NOT NULL,
    "Cliente"       VARCHAR(256)   NOT NULL,
    "Fecha"         TIMESTAMP      NOT NULL,
    "Total"         DECIMAL(18,2)  NOT NULL,
    "Estado"        VARCHAR(50)    NOT NULL DEFAULT 'Pendiente',
    "Activo"        BOOLEAN        NOT NULL DEFAULT TRUE
);

CREATE UNIQUE INDEX IF NOT EXISTS "IX_Pedidos_NumeroPedido"
    ON "Pedidos" ("NumeroPedido");

-- Datos iniciales

-- Password en texto plano (sin hashing)
INSERT INTO "Usuarios" ("Email", "Password", "Nombre")
VALUES (
    'admin@pedidos.com',
    'Admin123!',
    'Administrador'
)
ON CONFLICT ("Email") DO NOTHING;

INSERT INTO "Pedidos" ("NumeroPedido", "Cliente", "Fecha", "Total", "Estado", "Activo")
VALUES
    ('PED-001', 'Juan Pérez',    '2024-01-15', 150.50, 'Completado', TRUE),
    ('PED-002', 'María López',   '2024-02-20', 320.00, 'Pendiente',  TRUE),
    ('PED-003', 'Carlos García', '2024-03-10',  75.25, 'Enviado',    TRUE)
ON CONFLICT ("NumeroPedido") DO NOTHING;
