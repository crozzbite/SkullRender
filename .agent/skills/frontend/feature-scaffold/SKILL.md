---
name: feature-scaffold
description: Genera una nueva Feature de Angular completa (Smart/Dumb components, Routes, Services) siguiendo la arquitectura SkullRender.
version: 1.0.0
---

# Feature Scaffold Generator

Este Skill automatiza la creación de una nueva funcionalidad ("Feature") en `src/app/features/`, asegurando que se cumplan todas las reglas de arquitectura desde el inicio.

## Estructura Generada
El skill creará la siguiente estructura para una feature llamada `[feature-name]`:

```
src/app/features/[feature-name]/
├── [feature-name].routes.ts       (Rutas lazy-loaded)
├── [feature-name].component.ts    (Smart Component / Container)
├── [feature-name].component.html  (Template)
├── services/
│   └── [feature-name].service.ts  (Lógica de negocio y HTTP)
├── interfaces/
│   └── [feature-name].model.ts    (Modelos estrictos)
└── components/                    (Dumb Components específicos)
```

## Reglas Aplicadas Automáticamente
1.  **Standalone:** Todos los componentes son `standalone: true`.
2.  **Signals:** Usa `signal()` para estado local.
3.  **Strict Typing:** Interfaces predefinidas, nada de `any`.
4.  **OnPush:** `changeDetection: ChangeDetectionStrategy.OnPush` por defecto.

## Instrucciones para el Agente
1.  Solicita el nombre de la feature al usuario si no lo proporcionó.
2.  Genera los archivos basándote en los templates de "The Angular Way" (v17+).
3.  Registra la nueva ruta en `app.routes.ts` (lazy loading).
