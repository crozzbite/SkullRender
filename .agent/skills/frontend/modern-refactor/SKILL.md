---
name: modern-refactor
description: Refactoriza un componente legado o "sucio" para cumplir con los estándares Modern Angular (Signals, Standalone, Control Flow).
version: 1.0.0
---

# Modern Angular Refactor

Este Skill toma código existente y lo transforma quirúrgicamente para elevarlo al estándar SkullRender.

## Objetivos de Transformación
1.  **RxJS -> Signals:** Convierte `BehaviorSubject` y suscripciones manuales a `signal()`, `computed()` y `effect()`.
2.  **Module -> Standalone:** Elimina dependencias de `NgModule` y convierte a `standalone: true`.
3.  **NgIf/NgFor -> Control Flow:** Reemplaza `*ngIf` con `@if` y `*ngFor` con `@for`.
4.  **Leak Check:** Asegura que no queden suscripciones abiertas (`DestroyRef` o `takeUntilDestroyed`).

## Proceso
1.  Analiza el archivo objetivo.
2.  Detecta deuda técnica (patrones antiguos).
3.  Reescribe el código aplicando las reglas `04_frontend_angular` y `03_typing_strict`.
4.  Verifica que no se rompa la lógica de negocio original.
