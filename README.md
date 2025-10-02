# 🦷 Consultorio Dental - Frontend

Sistema de gestión web para consultorio dental desarrollado con React y Vite.

## 📋 Descripción del Proyecto

Este es el frontend del Sistema de Información Web para el Consultorio Dental "Tu Clínica". El sistema permite gestionar usuarios, roles, pacientes y citas de manera eficiente y moderna.

### 🎯 Características Principales

- **Autenticación JWT** - Sistema seguro de login/logout
- **Gestión de Usuarios** - CRUD completo para usuarios del sistema
- **Gestión de Roles** - Administración de roles y permisos
- **Gestión de Pacientes** - Registro completo de pacientes e historias clínicas
- **Gestión de Citas** - Programación y seguimiento de citas médicas
- **Dashboard Interactivo** - Estadísticas y resumen en tiempo real
- **Interfaz Responsiva** - Diseño moderno y adaptable a todos los dispositivos

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de JavaScript para interfaces de usuario
- **Vite** - Herramienta de construcción rápida
- **React Router** - Navegación entre páginas
- **Axios** - Cliente HTTP para comunicación con la API
- **Tailwind CSS** - Framework de CSS para diseño
- **React Icons** - Iconografía moderna
- **React Hot Toast** - Notificaciones elegantes
- **React Hook Form** - Manejo de formularios

## 📁 Estructura del Proyecto

```
Consultorio-Frontend/
├── public/
│   ├── vite.svg
│   └── logo.jpg
├── src/
│   ├── api/                    # Servicios de API
│   │   ├── axiosConfig.js
│   │   ├── authService.js
│   │   ├── usuarioService.js
│   │   ├── rolService.js
│   │   ├── pacienteService.js
│   │   ├── citaService.js
│   │   └── atencionService.js
│   ├── assets/
│   │   └── images/
│   │       └── logo.jpg
│   ├── components/             # Componentes reutilizables
│   │   ├── Layout.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StyledForm.jsx
│   │   ├── Button.jsx
│   │   ├── SearchBar.jsx
│   │   └── CustomTable.jsx
│   ├── hooks/                  # Hooks personalizados
│   │   ├── useAuth.jsx
│   │   └── useApi.jsx
│   ├── pages/                  # Páginas de la aplicación
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── usuarios/
│   │   │   ├── UsuariosList.jsx
│   │   │   ├── UsuarioForm.jsx
│   │   │   └── UsuariosPage.jsx
│   │   ├── roles/
│   │   │   ├── RolesList.jsx
│   │   │   ├── RolForm.jsx
│   │   │   └── RolesPage.jsx
│   │   ├── pacientes/
│   │   │   ├── PacientesList.jsx
│   │   │   ├── PacienteForm.jsx
│   │   │   └── PacientesPage.jsx
│   │   └── citas/
│   │       ├── CitasList.jsx
│   │       ├── CitaForm.jsx
│   │       └── CitasPage.jsx
│   ├── routers/                # Configuración de rutas
│   │   └── AppRouter.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── env.example
└── README.md
```

## 🚀 Cómo empezar

Sigue estos pasos para instalar y correr el proyecto en tu máquina local.

### 1. Clonar el repositorio:
```bash
git clone [repository url]
```

### 2. Navegar al directorio del proyecto:
```bash
cd Consultorio-Frontend
```

### 3. Instalar las dependencias:
```bash
npm install
```

### 4. Configurar variables de entorno:
```bash
# Copiar el archivo de ejemplo
copy env.example .env
```

Editar el archivo `.env` con tu configuración:
```env
VITE_API_URL=http://127.0.0.1:8000/api
VITE_APP_NAME=Consultorio Dental Tu Clínica
```

### 5. Correr el proyecto:
```bash
npm run dev
```

El servidor de desarrollo estará disponible en: `http://localhost:3000`

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter de código

## 🌐 Funcionalidades Implementadas

### 🔐 Autenticación
- Login con JWT
- Logout seguro
- Protección de rutas
- Gestión de sesiones

### 👥 Gestión de Usuarios
- Lista de usuarios con búsqueda
- Crear/Editar/Eliminar usuarios
- Cambio de estado (Activo/Inactivo)
- Encriptación de contraseñas

### 🎭 Gestión de Roles
- CRUD completo de roles
- Asignación de permisos
- Búsqueda y filtrado

### 🏥 Gestión de Pacientes
- Registro completo de pacientes
- Búsqueda por CI, nombre o correo
- Gestión de historias clínicas
- Información médica detallada

### 📅 Gestión de Citas
- Programación de citas
- Estados de citas (Agendada, Confirmada, Completada, Cancelada)
- Filtros por fecha, estado, paciente, odontólogo
- Estadísticas en tiempo real

### 📊 Dashboard
- Estadísticas generales
- Citas del día
- Resumen de actividades
- Indicadores visuales

## 🔌 Integración con Backend

El frontend se conecta con el backend Django a través de la API REST configurada en `VITE_API_URL`. Los endpoints principales son:

- **Autenticación**: `/api/auth/token/`
- **Usuarios**: `/api/usuarios/usuarios/`
- **Roles**: `/api/usuarios/roles/`
- **Pacientes**: `/api/pacientes/pacientes/`
- **Citas**: `/api/citas/citas/`

## 🎨 Diseño y UX

- **Interfaz Moderna**: Diseño limpio y profesional
- **Responsive**: Adaptable a móviles, tablets y desktop
- **Accesibilidad**: Cumple estándares de accesibilidad web
- **Feedback Visual**: Notificaciones y estados de carga
- **Navegación Intuitiva**: Sidebar colapsable y breadcrumbs

## 🔒 Seguridad

- **Autenticación JWT**: Tokens seguros con expiración
- **Protección de Rutas**: Acceso controlado por autenticación
- **Validación de Datos**: Validación tanto en frontend como backend
- **Headers de Seguridad**: Configuración segura de Axios

## 📱 Compatibilidad

- **Navegadores**: Chrome, Firefox, Safari, Edge (últimas versiones)
- **Dispositivos**: Móviles, tablets, desktop
- **Sistemas Operativos**: Windows, macOS, Linux

## 🚀 Despliegue

### Build para Producción:
```bash
npm run build
```

### Previsualizar Build:
```bash
npm run preview
```

Los archivos de producción se generan en la carpeta `dist/`.

## 🤝 Contribución

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crea un Pull Request

## 📄 Licencia

Este proyecto es desarrollado para fines académicos como parte del curso de Sistemas de Información 1.

## 👥 Autores

- [Tu Nombre] - Desarrollador Frontend

## 📞 Contacto

Para consultas o soporte, contacta a: [tu-email@ejemplo.com]

---

**¡Gracias por usar el Sistema de Consultorio Dental!** 🦷✨
