---
name: epn-ui-branding
description: "Personaliza solo la interfaz visual de la app con colores institucionales de la Escuela Politecnica Nacional. Usar cuando se pida cambiar tema, paleta, colores de botones, tabs, fondos, textos o estados sin modificar logica de negocio."
argument-hint: "Indica pantallas/componentes y paleta institucional (hex) a aplicar"
user-invocable: true
disable-model-invocation: false
---

# EPN UI Branding

## Objetivo
Aplicar identidad visual institucional EPN en la app React Native, limitando el alcance a estilos, tema y componentes visuales.

## Alcance Permitido
- Cambiar colores en tema global y estilos de interfaz.
- Ajustar contraste, legibilidad y estados visuales (normal, foco, error, disabled).
- Mantener consistencia visual entre pantallas y componentes.

## Alcance Prohibido
- No modificar logica de negocio, validaciones, servicios ni contexto de datos.
- No cambiar navegacion ni comportamiento funcional.
- No agregar dependencias para tareas de color/tema si no son necesarias.

## Paleta Institucional EPN (Oficial Por Defecto)
Usar esta paleta por defecto cuando no se indique una variacion explicita:
- `primary`: `#001A35`
- `secondary`: `#F56954`
- `accent`: `#5A6E82`
- `background`: `#FFFFFF`
- `surface`: `#FFFFFF`
- `textPrimary`: `#000000`
- `textOnPrimary`: `#FFFFFF`
- `error`: `#F56954`

Si el usuario solicita otra paleta, confirmar que sea una variante institucional valida antes de aplicarla.

## Flujo de Trabajo
1. Revisar alcance: confirmar que el pedido es solo visual.
2. Identificar archivos de tema/estilo a editar primero (por ejemplo `constants/theme.ts`).
3. Definir tokens de color claros (nombres semanticos, no nombres por color fisico).
4. Aplicar cambios de tema base y luego propagar a componentes clave.
5. Verificar contraste minimo recomendado para texto interactivo y texto principal.
6. Revisar estados visuales: botones, inputs, tabs, mensajes de error.
7. Confirmar que no hubo cambios funcionales ni de datos.
8. Entregar resumen con archivos tocados, tokens finales y notas de accesibilidad.

## Criterios de Calidad
- Coherencia visual en todas las pantallas afectadas.
- Contraste suficiente para lectura y accion.
- Nombres de tokens mantenibles y reutilizables.
- Cero cambios de logica funcional.

## Modo Revision (Opcional)
Si se pide review:
1. Detectar colores hardcodeados repetidos.
2. Sugerir centralizacion en tema.
3. Reportar inconsistencias de contraste y estados visuales.
4. Verificar que los cambios respetan el alcance solo-UI.

