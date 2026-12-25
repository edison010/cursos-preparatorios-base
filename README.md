<p align="center">
  <img src="./docs/banner.svg" width="100%" alt="Cursos Preparatorios base: seguimiento de postulantes a maestrías" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-producción-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Zod-validación-3E67B1?style=flat-square&logo=zod&logoColor=white" alt="Zod" />
  <img src="https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind" />
</p>

# Cursos Preparatorios · base pública

Plataforma para gestionar los **cursos preparatorios de quienes postulan a una maestría**: el postulante sube sus evidencias, el tutor las revisa y registra cada seguimiento, y la coordinación ve en un tablero quién va al día y quién está en riesgo.

Este repositorio es **la base pública**: el modelo de datos, los roles y la lógica que calcula el avance y el riesgo. Los datos reales de postulantes, la configuración institucional y las credenciales no están aquí.

## Roles

| Rol | Qué hace |
| :--- | :--- |
| 🎓 Postulante | Ve sus actividades, fechas límite y avance; sube certificados y proyectos |
| 🧑‍🏫 Tutor | Revisa evidencias, registra seguimientos (llamada, correo, WhatsApp, videollamada) y compromisos |
| 📋 Coordinación | Ve el tablero de avance por curso, los casos en riesgo y la carga de cada tutor |
| ⚙️ Administración | Programas, convocatorias, cursos, usuarios y auditoría |

## Cómo se calcula el riesgo

```mermaid
flowchart LR
    A[Actividades del curso<br/>con ponderación] --> B[Avance ponderado<br/>de evidencias aprobadas]
    F[Fechas límite] --> C[Actividades vencidas<br/>sin entregar]
    S[Seguimientos del tutor] --> D[Días sin contacto]
    B & C & D --> R{Riesgo}
    R -->|ALTO| X[Alerta a coordinación]
    R -->|MEDIO| Y[Recordatorio al tutor]
    R -->|BAJO| Z[Sin acción]
```

La regla vive en `src/lib/avance.ts` y tiene pruebas.

## Estructura

```
cursos-preparatorios-base/
├─ prisma/schema.prisma      # usuarios, programas, cursos, actividades, inscripciones, evidencias, seguimientos
├─ src/
│  ├─ app/
│  │  ├─ login/
│  │  └─ (app)/              # vistas por rol: postulante, tutor, coordinador
│  └─ lib/
│     ├─ avance.ts           # avance ponderado y nivel de riesgo
│     └─ esquemas.ts         # validación de formularios con Zod
└─ test/                     # pruebas con node:test
```

## Cómo correrlo

```bash
git clone https://github.com/edison010/cursos-preparatorios-base.git
cd cursos-preparatorios-base
cp .env.example .env
npm install
npx prisma db push      # crea la base SQLite local
npm test
npm run dev             # http://localhost:3000
```

## Seguridad

Sin datos de postulantes, usuarios de prueba, contraseñas ni la configuración de la universidad. `AUTH_SECRET` y la URL de la base van en variables de entorno.

---

<sub>Quito, Ecuador · <a href="https://github.com/edison010">@edison010</a></sub>
