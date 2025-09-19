markdown
#  Acortador de URLs — Prueba Técnica Cicsa

Este proyecto es una solución full-stack desarrollada en tiempo limitado como parte de la prueba técnica de Cicsa. Permite acortar URLs largas y redirigir a su destino original mediante enlaces cortos generados dinámicamente.

---

##  Tecnologías utilizadas

- **Frontend:** Next.js 15 con App Router, TypeScript, Tailwind CSS
- **Backend:** SQLite en memoria o persistente (`better-sqlite3`)
- **Routing:** API Routes y páginas dinámicas con redirección
- **Estilo:** Tailwind CSS + estructura modular

---

##  Estructura del monorepo

url-shortener-cicsa/ 
├── frontend/ 
│ ├── src/
│ │ └── app/ 
│ │ ├── page.tsx # Formulario principal 
│ │ ├── [id]/page.tsx # Redirección por ID 
│ │ └── api/ 
│ │ ├── shorten/route.ts # Endpoint POST 
│ │ └── redirect/[id]/route.ts # Endpoint GET 
├── backend/ 
│ └── db.js # Base de datos SQLite

Código

---

##  Instalación y ejecución

1. Clona el repositorio localmente
2. Instala dependencias en `frontend/`:

```bash
cd frontend
npm install
Ejecuta el servidor de desarrollo:

bash
npm run dev
Accede a http://localhost:3000 en tu navegador

Cómo funciona
Ingresa una URL larga en el formulario

Haz clic en “Acortar”

Se genera una URL corta como http://localhost:3000/abc123

Al acceder a esa URL, el sistema redirige automáticamente a la original

 Endpoints
POST /api/shorten
json
// Body
{ "url": "https://ejemplo.com" }

// Response
{ "shortUrl": "http://localhost:3000/abc123" }
GET /api/redirect/:id
Redirige a la URL original si el ID existe

Devuelve 404 si no se encuentra

 Consideraciones técnicas
La base de datos puede ser en memoria (:memory:) o persistente (data.db)

El sistema es modular y fácilmente escalable

Se evita el uso de herramientas experimentales para garantizar estabilidad

El frontend valida errores y muestra mensajes claros

 Autor
Carlos Alberto Presuel Marrufo 
Arquitecto de chatbots, QA en formación, docente de robótica y desarrollador backend 
[Ciudad del Carmen, Campeche, México]