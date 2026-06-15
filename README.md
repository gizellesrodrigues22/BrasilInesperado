# 🌿 Brasil Inesperado

Revista digital sobre Brasil para hispanohablantes. Proyecto final del Bootcamp de Desarrollo Web Frontend — Eurofirms Institute 2026.

## 🚀 Tecnologías utilizadas

- React + Vite
- React Router DOM
- MockAPI (backend simulado)
- localStorage (autenticación)
- CSS personalizado

## ✨ Funcionalidades

- Navegación entre páginas con React Router
- Listado de posts con filtros por región
- Vista detalle de cada post
- Panel de administración con CRUD completo:
  - Crear posts
  - Leer posts
  - Editar posts
  - Eliminar posts
- Login con autenticación simulada via localStorage
- Protección de ruta `/admin`
- Conexión a API externa (MockAPI)

## 📁 Estructura del proyecto
src/

├── components/

│   ├── Navbar.jsx

│   ├── PostCard.jsx

│   ├── Footer.jsx

│   └── RegionesMenu.jsx

├── pages/

│   ├── Home.jsx

│   ├── Posts.jsx

│   ├── PostDetail.jsx

│   ├── Admin.jsx

│   └── Login.jsx

├── context/

├── data/

│   └── posts.js

├── App.jsx

└── index.css
## 🔐 Acceso al panel Admin

- Usuario: `admin`
- Contraseña: `1234`

## 🌐 API

MockAPI endpoint: `https://6a146e556c7db8aac054844f.mockapi.io/api/posts`

## 👩‍💻 Autora

**Gizelle SR** — Bootcamp Frontend · Eurofirms Institute · 2026