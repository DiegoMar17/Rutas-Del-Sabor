# 🍽️ Rutas del Sabor

Aplicación web para descubrir, compartir y reseñar lugares gastronómicos (restaurantes, cafeterías, food trucks, bares).

## 🚀 Requisitos

- **Node.js**: v18.0.0 o superior (compatible con Node 24)
- **Python**: 3.11 o superior
- **Yarn**: 1.22.22 o superior

## 📦 Instalación Local

### 1. Clonar el repositorio
```bash
git clone <tu-repositorio>
cd rutas-del-sabor
```

### 2. Configurar el Backend

```bash
cd backend

# Crear entorno virtual (recomendado)
python3 -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Configurar variables de entorno
# Crear archivo .env con:
# MONGO_URL="mongodb://localhost:27017"
# DB_NAME="test_database"
# CORS_ORIGINS="http://localhost:3000"

# Ejecutar el servidor
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

### 3. Configurar el Frontend

```bash
cd frontend

# Instalar dependencias
yarn install

# Configurar variables de entorno
# Crear archivo .env con:
# REACT_APP_BACKEND_URL=http://localhost:8001

# Ejecutar el servidor de desarrollo
yarn start
```

## 🎯 Características

- ✅ Autenticación de usuarios (registro/login)
- ✅ Listado y búsqueda de establecimientos
- ✅ Listado y búsqueda de platos
- ✅ Filtros avanzados (tipo, precio, ubicación, categoría)
- ✅ Sistema de reseñas con calificaciones
- ✅ Creación de establecimientos y platos
- ✅ Perfil de usuario

## 🎨 Tecnologías

**Frontend:**
- React 19
- Tailwind CSS
- Framer Motion
- Axios
- React Router DOM
- Shadcn/UI Components

**Backend:**
- FastAPI
- Python 3.11
- Requests (proxy para API externa)

**API Externa:**
- https://api-react-taller-production.up.railway.app

## 📱 URLs

- **Frontend local**: http://localhost:3000
- **Backend local**: http://localhost:8001
- **Documentación API**: http://localhost:8001/docs

## 🎨 Paleta de Colores

- **Primary (Naranja)**: #E85D04
- **Secondary (Verde Salvia)**: #4A5D23
- **Accent (Mostaza)**: #FFBA08
- **Background**: #FDFBF7

## 📝 Estructura del Proyecto

```
/app
├── backend/
│   ├── server.py          # Servidor FastAPI con proxy
│   ├── requirements.txt   # Dependencias Python
│   └── .env              # Variables de entorno
├── frontend/
│   ├── src/
│   │   ├── components/   # Componentes React
│   │   ├── pages/        # Páginas
│   │   ├── contexts/     # Context API (Auth)
│   │   └── lib/          # Utilidades (API)
│   ├── package.json
│   └── .env
└── README.md
```

## 🔧 Scripts Útiles

### Backend
```bash
# Desarrollo con hot reload
uvicorn server:app --reload

# Producción
uvicorn server:app --host 0.0.0.0 --port 8001
```

### Frontend
```bash
# Desarrollo
yarn start

# Build de producción
yarn build

# Ejecutar tests
yarn test
```

## 📄 Licencia

Este proyecto fue desarrollado como parte del Taller Frontend React 2026.
