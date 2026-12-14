# Fitness FM

Aplicación frontend para consultar entrenamientos y organizar un plan de entrenamiento personal.

## Funcionalidades

- Catálogo de entrenamientos cargado mediante una API REST simulada con MSW
- Detalle de cada entrenamiento consultado con Apollo Client y GraphQL
- Agregar entrenamientos a “Mi plan”, marcarlos como completados y quitarlos
- Persistencia de “Mi plan” en `localStorage`

## Tecnologías

React, Vite, Tailwind CSS, React Router, Apollo Client, GraphQL, MSW, Vitest, React Testing Library y
Cypress.

## Instalación y ejecución

```bash
npm install
npm run dev
```

## Pruebas

```bash
npm run lint
npm run build
npm run test:coverage
npm run test:e2e
```

`npm run test:e2e` inicia Vite automáticamente y ejecuta Cypress en modo headless.
Para abrir el Test Runner de Cypress:

`npm run test:e2e:open`

## Cobertura

Vitest y React Testing Library se utilizan para probar componentes, interacciones y datos. La
configuración establece un mínimo de 90% en statements, functions y lines.

Captura de pantalla actualizada con cobertura tras ejecutar los tests (13-12-2026):
![Reporte de cobertura pruebas unitarias](docs/imagenes/coverage_131226.png)

# Pruebas E2E

Cypress cubre estos seis casos:

1. Consultar el catálogo y abrir un detalle
2. Agregar una sesión a “Mi plan”
3. Marcar una sesión como completada
4. Quitar una sesión del plan
5. Recuperarse de un error transitorio de REST
6. Recuperarse de un error transitorio de GraphQL