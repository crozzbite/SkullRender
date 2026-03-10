---
name: database-guardian
description: Especialista en la Médula Espinal (Base de Datos). Maneja migraciones con Alembic, integrando SQLModel y convenciones de nombres estrictas.
version: 1.0.0
---

# Database Guardian (Alembic Specialist)

Este Skill gestiona la evolución de la "Médula Espinal" técnica de SkullRender, asegurando que cada cambio en la base de datos sea rastreable, reversible y profesional.

## Flujos de Trabajo Principales

### 1. Inicialización de Alembic (Init)
Si el proyecto no tiene migraciones, usa:
```bash
alembic init -t async alembic
```
*Nota: Siempre usamos el template `async` para compatibilidad con SQLModel/FastAPI.*

### 2. Configuración de Metadatos (env.py)
Para que `autogenerate` funcione, el archivo `env.py` debe apuntar a los modelos de SkullRender:
```python
from app.core.db import Base # O el MetaData de tus modelos
target_metadata = Base.metadata
```

### 3. Generación Automática (Autogenerate)
Cuando cambies un modelo en `SQLModel`, genera la revisión:
```bash
alembic revision --autogenerate -m "Descripción del cambio"
```
> [!IMPORTANT]
> **Revisión Manual Obligatoria:** Autogenerate no detecta cambios de nombre de tablas o columnas (los ve como drop/add). Siempre revisa el archivo generado en `alembic/versions/`.

### 4. Aplicación de Cambios (Upgrade/Stamp)
- Para subir a la última versión: `alembic upgrade head`
- Para marcar una DB existente como al día (basado en `create_all()`): `alembic stamp head`

## Reglas de SkullRender para DB

1.  **Naming Conventions:** Siempre configura una convención de nombres en el `MetaData` para evitar nombres de constraints aleatorios (especialmente en SQLite/Postgres).
    ```python
    convention = {
      "ix": "ix_%(column_0_label)s",
      "uq": "uq_%(table_name)s_%(column_0_name)s",
      "ck": "ck_%(table_name)s_%(constraint_name)s",
      "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
      "pk": "pk_%(table_name)s"
    }
    ```
2.  **Batch Mode (SQLite):** Si usas SQLite, activa `render_as_batch=True` en `env.py` para permitir migraciones de ALTER TABLE.
3.  **No Any:** Todos los campos de los modelos deben estar tipados.
4.  **Migrations as Code:** Los archivos de migración son parte del código fuente y deben commitearse.

## Instrucciones para el Agente
1. Verifica si existe `alembic.ini`. Si no, sugiere inicializar.
2. Antes de aplicar una migración en producción, realiza un `alembic check` para ver si hay cambios pendientes no registrados.
3. Usa `alembic history` para auditar la línea de tiempo de la base de datos.
