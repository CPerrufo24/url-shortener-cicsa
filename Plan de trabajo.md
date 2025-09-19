#  PLAN_DE_TRABAJO.md

**Proyecto:** Acortador de URLs – Prueba Técnica Full-Stack  
**Desarrollador:** Carlos Alberto Presuel Marrufo  
**Duración estimada:** 4 horas  
**Fecha de ejecución:** Jueves 18 de septiembre de 2025  
**Ubicación:** Cd del Carmen, Campeche, México

---

##  Enfoque técnico

El proyecto se desarrollará en un monorepo con estructura modular, utilizando Next.js con App Router tanto para el frontend como para el backend. La base de datos será SQLite en memoria para facilitar la ejecución sin configuración adicional. Se priorizará la claridad del código, la documentación precisa y la funcionalidad completa.

---

## ⏱️ Cronograma por horas

| **Hora** | **Actividad** | **Objetivo** |
|----------|----------------|--------------|
| 00:00 – 00:30 | Setup del proyecto | Inicializar monorepo, configurar Next.js con App Router, instalar dependencias |
| 00:30 – 01:30 | Desarrollo del Backend | Crear endpoints `/api/shorten` y `/api/redirect`, integrar SQLite, validar URLs |
| 01:30 – 02:30 | Desarrollo del Frontend | Crear interfaz con campo de entrada, botón y visualización del enlace corto |
| 02:30 – 03:00 | Documentación y pruebas | Redactar README con instrucciones, probar funcionalidad completa |
| 03:00 – 04:00 | Extras y refinamiento | Validación de URL, despliegue en Vercel, QR opcional, ESLint/Prettier, revisión final |

---

## 🧩 Roles y herramientas

- **Rol:** Full-Stack Developer
- **Frontend:** Next.js con App Router
- **Backend:** API REST con SQLite
- **Base de datos:** SQLite en memoria
- **Extras:** ESLint, Prettier, posible despliegue en Vercel, QR opcional


┌────────────────────────────┐
│        Usuario Final       	      │
│    (Interacción vía navegador)      |
└────────────┬───────────────┘
          	 │
            	 ▼
┌───────────────────────┐
│         Frontend             │
│      Next.js (App Router)    │
│ - Página principal           │
│ - Campo de entrada URL       │
│ - Botón “Acortar”            │
│ - Visualización del enlace   │
└────────────┬──────────┘
            	 │ API Request
          	 ▼
┌───────────────────────┐
│          Backend             │
│      Next.js API Routes      │
│ - POST /api/shorten          │
│   • Recibe URL larga         │
│   • Genera ID único          │
│   • Guarda en base de datos  │
│   • Devuelve URL corta       │
│                              │
│ - GET /api/redirect          │
│   • Recibe ID                │
│   • Busca en base de datos   │
│   • Redirige a URL original  │
└────────────┬──────────┘
            	 │
                 ▼
┌──────────────────────┐
│       Base de Datos         │
│         SQLite              │
│ - Tabla: urls               │
│   • id (clave)              │
│   • original_url            │
│   • short_id                │
└──────────────────────┘

