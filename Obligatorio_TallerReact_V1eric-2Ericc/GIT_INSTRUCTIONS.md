# 📦 Cómo Subir este Proyecto a GitHub

## ✅ El repositorio Git local ya está listo

He creado un repositorio Git con todos los cambios. Ahora solo necesitas conectarlo con GitHub.

## 🚀 Pasos para Subir a GitHub:

### 1️⃣ **Crear un repositorio en GitHub**

1. Ve a [GitHub](https://github.com)
2. Click en el botón **"New"** (nuevo repositorio)
3. Nombre sugerido: `rutas-del-sabor`
4. **NO marques** "Initialize with README" (ya tenemos uno)
5. Click en **"Create repository"**

### 2️⃣ **Conectar tu repositorio local con GitHub**

Copia el comando que GitHub te muestra, será algo así:

```bash
# Opción 1: Si GitHub te da estos comandos (push an existing repository)
cd /ruta/al/proyecto
git remote add origin https://github.com/TU-USUARIO/rutas-del-sabor.git
git branch -M main
git push -u origin main
```

### 3️⃣ **Verificar que se subió correctamente**

Recarga la página de tu repositorio en GitHub y deberías ver todos los archivos.

## 📋 Resumen del Repositorio

### ✅ Lo que incluye:

- **Frontend completo** (React 19 con JSX)
  - Todos los componentes en `.jsx`
  - Compatible con Node 18, 20, 22 y 24
  - Tailwind CSS configurado
  - Framer Motion para animaciones
  
- **Backend completo** (FastAPI)
  - Proxy para API externa
  - Manejo de CORS
  - Python 3.11+

- **Documentación**
  - `README.md` - Instrucciones generales
  - `DESARROLLO.md` - Guía de desarrollo con JSX
  - `GIT_INSTRUCTIONS.md` - Este archivo

### ✅ Archivos importantes:

```
/app
├── frontend/
│   ├── src/
│   │   ├── pages/          # Páginas (.jsx)
│   │   ├── components/     # Componentes (.jsx)
│   │   ├── contexts/       # Contextos (.jsx)
│   │   ├── lib/            # Utilidades (.js)
│   │   ├── App.jsx
│   │   └── index.jsx
│   ├── package.json
│   └── .env (no incluido en Git)
├── backend/
│   ├── server.py
│   ├── requirements.txt
│   └── .env (no incluido en Git)
├── README.md
├── DESARROLLO.md
└── .gitignore
```

### ⚠️ Archivos NO incluidos (por seguridad):

- `.env` files (debes configurarlos manualmente)
- `node_modules/`
- `__pycache__/`
- `venv/`

## 🔐 Configurar Variables de Entorno

Después de clonar el repo, debes crear los archivos `.env`:

### Backend `.env`:
```bash
MONGO_URL="mongodb://localhost:27017"
DB_NAME="test_database"
CORS_ORIGINS="http://localhost:3000"
```

### Frontend `.env`:
```bash
REACT_APP_BACKEND_URL=http://localhost:8001
```

## 📦 Clonar y Ejecutar en Otra Máquina

```bash
# Clonar
git clone https://github.com/TU-USUARIO/rutas-del-sabor.git
cd rutas-del-sabor

# Configurar .env files (ver arriba)

# Instalar y ejecutar backend
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn server:app --reload

# En otra terminal - Instalar y ejecutar frontend
cd frontend
yarn install
yarn start
```

## 🎯 Commits Incluidos

El último commit incluye:
```
feat: Actualizar proyecto a JSX y Node 24 compatible

- Renombrar todos los componentes React de .js a .jsx
- Actualizar todas las importaciones para incluir extensión .jsx
- Agregar soporte para Node 18+ (compatible con Node 24)
- Crear documentación DESARROLLO.md con guía de JSX
- Actualizar README.md con nuevas instrucciones
```

## 🔄 Comandos Git Útiles

```bash
# Ver estado
git status

# Ver commits
git log --oneline

# Ver qué está en el repositorio
git ls-files

# Hacer un nuevo commit
git add .
git commit -m "tu mensaje"
git push

# Ver archivos ignorados
git status --ignored
```

## ✨ Branch Principal

El branch principal es `main` (no `master`).

## 📞 Ayuda

Si tienes problemas:

1. Verifica que Git esté instalado: `git --version`
2. Verifica tu configuración de Git:
   ```bash
   git config --global user.name "Tu Nombre"
   git config --global user.email "tu@email.com"
   ```
3. Si GitHub pide autenticación, considera usar SSH o Personal Access Token

---

**Nota**: Este proyecto está listo para ser compartido y es totalmente funcional con Node 24 y archivos JSX.
