# 📝 Guía de Desarrollo - Rutas del Sabor

## ✅ Cambios Realizados para Node 24

### 1. **Compatibilidad con Node 24**
- ✅ Actualizado `package.json` con `engines: { "node": ">=18.0.0" }`
- ✅ Compatible con Node 18, 20, 22 y 24

### 2. **Archivos JSX**
Todos los componentes React ahora usan extensión `.jsx`:

**Páginas** (`/frontend/src/pages/`):
- ✅ `Home.jsx`
- ✅ `Login.jsx`
- ✅ `LocalDetail.jsx`
- ✅ `DishDetail.jsx`
- ✅ `CreateForm.jsx`
- ✅ `UserProfile.jsx`

**Componentes** (`/frontend/src/components/`):
- ✅ `Navbar.jsx`
- ✅ `EstablishmentCard.jsx`
- ✅ `DishCard.jsx`

**Contexts** (`/frontend/src/contexts/`):
- ✅ `AuthContext.jsx`

**Archivos principales**:
- ✅ `App.jsx`
- ✅ `index.jsx`

**Archivos que permanecen con .js** (no son componentes React):
- `api.js` - Funciones de API
- `utils.js` - Utilidades
- `use-toast.js` - Hook personalizado

### 3. **Sistema de Importaciones**

Todas las importaciones de componentes React ahora incluyen la extensión `.jsx`:

```jsx
// ✅ Correcto
import { Navbar } from '@/components/Navbar.jsx';
import Home from '@/pages/Home.jsx';

// ❌ Incorrecto (ya no funciona)
import { Navbar } from '@/components/Navbar';
import Home from '@/pages/Home';
```

## 🚀 Ejecutar el Proyecto Localmente

### Con Node 24:

```bash
# 1. Verificar versión de Node
node --version  # Debe mostrar v24.x.x o v18+

# 2. Instalar dependencias
cd frontend
yarn install

# 3. Iniciar el servidor
yarn start
```

### Si tienes problemas:

1. **Limpiar cache**:
```bash
cd frontend
rm -rf node_modules
rm yarn.lock
yarn install
```

2. **Verificar Node**:
```bash
node --version
# Si es menor a v18, actualiza Node:
# https://nodejs.org/en/download/
```

3. **Reinstalar dependencias globales**:
```bash
npm install -g yarn
```

## 📁 Estructura de Archivos JSX

```
frontend/src/
├── pages/               # Páginas (.jsx)
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── LocalDetail.jsx
│   ├── DishDetail.jsx
│   ├── CreateForm.jsx
│   └── UserProfile.jsx
├── components/          # Componentes (.jsx)
│   ├── Navbar.jsx
│   ├── EstablishmentCard.jsx
│   ├── DishCard.jsx
│   └── ui/             # Componentes Shadcn
├── contexts/           # Contexts (.jsx)
│   └── AuthContext.jsx
├── lib/                # Utilidades (.js)
│   ├── api.js
│   └── utils.js
├── hooks/              # Custom hooks (.js)
│   └── use-toast.js
├── App.jsx             # App principal
└── index.jsx           # Punto de entrada
```

## 🎯 Convenciones de Código

### Componentes React (.jsx):
- Siempre usar extensión `.jsx`
- Exportar como `export default ComponentName`
- Incluir `.jsx` en las importaciones

### Utilidades (.js):
- Funciones puras sin JSX
- Hooks personalizados
- Configuraciones y helpers

## 🐛 Solución de Problemas Comunes

### Error: "Cannot find module"
**Solución**: Verifica que las importaciones incluyan `.jsx`:
```jsx
// ✅ Correcto
import Home from '@/pages/Home.jsx';

// ❌ Incorrecto
import Home from '@/pages/Home';
```

### Error: "Module parse failed"
**Solución**: Asegúrate de que los archivos React tengan extensión `.jsx`

### El sitio no carga
1. Verifica que el backend esté corriendo en puerto 8001
2. Verifica que el frontend esté corriendo en puerto 3000
3. Revisa los logs: `tail -f /var/log/supervisor/frontend.err.log`

## 📦 Scripts Útiles

```bash
# Desarrollo
yarn start

# Build de producción
yarn build

# Limpiar y reinstalar
rm -rf node_modules yarn.lock && yarn install

# Verificar errores de sintaxis
yarn lint
```

## ✨ Características del Proyecto

- ✅ React 19 con JSX
- ✅ Compatible con Node 18, 20, 22 y 24
- ✅ Tailwind CSS para estilos
- ✅ Framer Motion para animaciones
- ✅ Shadcn/UI components
- ✅ React Router para navegación
- ✅ Axios para peticiones HTTP
- ✅ Sistema de autenticación JWT
- ✅ Responsive design
- ✅ Backend proxy para evitar CORS

## ✅ Estado del Proyecto (Testing Completo)

**Última actualización:** Marzo 2026

### Resultados de Testing:
- **Backend:** 100% funcional ✅
- **Frontend UI:** 95% funcional ✅  
- **Frontend Integration:** 90% funcional ✅
- **API Externa:** 100% funcional ✅
- **Autenticación:** 100% funcional ✅ (issue de persistencia corregido)

### Funcionalidades Testeadas:
✅ Registro y login de usuarios  
✅ Listado de 126+ establecimientos  
✅ Listado de 45+ platos  
✅ Creación de establecimientos (requiere auth)  
✅ Creación de platos (requiere auth y localId)  
✅ Sistema de reseñas (1-5 estrellas + comentario)  
✅ Filtros avanzados (tipo, precio, ciudad, zona, categoría)  
✅ Navegación entre páginas  
✅ Detalles de establecimientos y platos  
✅ Perfil de usuario  

Ver reporte completo en: `/app/test_reports/iteration_2.json`

## 🎨 Paleta de Colores

```css
/* Colores principales */
--primary: #E85D04;        /* Naranja vibrante */
--secondary: #4A5D23;      /* Verde salvia */
--accent: #FFBA08;         /* Mostaza */
--background: #FDFBF7;     /* Beige claro */
```

## 📞 Soporte

Si tienes problemas al ejecutar el proyecto:
1. Verifica que Node sea v18 o superior
2. Verifica que todas las dependencias estén instaladas
3. Revisa que los puertos 3000 y 8001 estén libres
4. Revisa los logs de error en la consola

---

**Nota**: Este proyecto fue actualizado para ser totalmente compatible con Node 24 y usa archivos `.jsx` para todos los componentes React.
