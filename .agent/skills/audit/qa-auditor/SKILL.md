---
name: qa-auditor
description: Audita un archivo o conjunto de archivos buscando violaciones a las reglas de SkullRender. No modifica código, solo reporta.
version: 1.0.0
---

# QA Auditor

Este Skill actúa como un linter semántico avanzado. Revisa el código contra las 14 reglas maestras.

## Checklist de Auditoría
- [ ] ¿Usa `any`? (Violación: Rule 03)
- [ ] ¿Tiene lógica compleja en el template? (Violación: Rule 02)
- [ ] ¿Usa colores hardcodeados en lugar de Tailwind? (Violación: Rule 09)
- [ ] ¿Faltan tipos de retorno en métodos públicos? (Violación: Rule 13)
- [ ] ¿Hay credenciales visibles? (Violación CRÍTICA: Rule 06)

## Salida
Genera un reporte Markdown con:
1.  ⚠️ **Advertencias:** Mejoras sugeridas.
2.  🚫 **Errores:** Violaciones directas de reglas.
3.  ✅ **Aprobado:** Puntos fuertes.
