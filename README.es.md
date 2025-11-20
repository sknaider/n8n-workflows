# 🚀 Colección de Workflows de n8n

<div align="center">

![n8n Workflows](https://img.shields.io/badge/n8n-Workflows-orange?style=for-the-badge&logo=n8n)
![Workflows](https://img.shields.io/badge/Workflows-4343+-blue?style=for-the-badge)
![Integraciones](https://img.shields.io/badge/Integraciones-365+-green?style=for-the-badge)
![Licencia](https://img.shields.io/badge/Licencia-MIT-purple?style=for-the-badge)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/zie619)

### 🌟 La Colección Definitiva de Workflows de Automatización n8n

**[🔍 Explorar en Línea](https://zie619.github.io/n8n-workflows)** • **[📚 Documentación](#documentación)** • **[🤝 Contribuir](#contribuir)** • **[📄 Licencia](#licencia)**

**🌐 Idiomas:** [English](README.md) | **Español** | [中文](CLAUDE_ZH.md)

</div>

---

## ✨ Novedades

### 🎉 Últimas Actualizaciones (Noviembre 2025)
- **🔒 Seguridad Mejorada**: Auditoría de seguridad completa, todas las CVEs resueltas
- **🐳 Soporte Docker**: Compilaciones multi-plataforma para linux/amd64 y linux/arm64
- **📊 GitHub Pages**: Interfaz de búsqueda en vivo en [zie619.github.io/n8n-workflows](https://zie619.github.io/n8n-workflows)
- **⚡ Rendimiento**: Búsqueda 100x más rápida con integración SQLite FTS5
- **🎨 Interfaz Moderna**: Interfaz completamente rediseñada con modo oscuro/claro

---

## 🌐 Acceso Rápido

### 🔥 Usar en Línea (Sin Instalación)
Visita **[zie619.github.io/n8n-workflows](https://zie619.github.io/n8n-workflows)** para acceso instantáneo a:
- 🔍 **Búsqueda Inteligente** - Encuentra workflows al instante
- 📂 **Más de 15 Categorías** - Navega por caso de uso
- 📱 **Compatible con Móviles** - Funciona en cualquier dispositivo
- ⬇️ **Descargas Directas** - Obtén los JSONs de workflows al instante

---

## 🚀 Características

<table>
<tr>
<td width="50%">

### 📊 En Números
- **4,343** Workflows Listos para Producción
- **365** Integraciones Únicas
- **29,445** Nodos Totales
- **15** Categorías Organizadas
- **100%** Tasa de Éxito en Importación

</td>
<td width="50%">

### ⚡ Rendimiento
- **< 100ms** Respuesta de Búsqueda
- **< 50MB** Uso de Memoria
- **700x** Más Pequeño que v1
- **10x** Tiempos de Carga Más Rápidos
- **40x** Menos Uso de RAM

</td>
</tr>
</table>

---

## 💻 Instalación Local

### Requisitos Previos
- Python 3.9+
- pip (gestor de paquetes de Python)
- 100MB de espacio libre en disco

### Inicio Rápido
```bash
# Clonar el repositorio
git clone https://github.com/Zie619/n8n-workflows.git
cd n8n-workflows

# Instalar dependencias
pip install -r requirements.txt

# Iniciar el servidor
python run.py

# Abrir en el navegador
# http://localhost:8000
```

### 🐳 Instalación con Docker
```bash
# Usando Docker Hub
docker run -p 8000:8000 zie619/n8n-workflows:latest

# O compilar localmente
docker build -t n8n-workflows .
docker run -p 8000:8000 n8n-workflows
```

---

## 📚 Documentación

### Endpoints de la API

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/` | GET | Interfaz web |
| `/api/search` | GET | Buscar workflows |
| `/api/stats` | GET | Estadísticas del repositorio |
| `/api/workflow/{id}` | GET | Obtener JSON del workflow |
| `/api/categories` | GET | Listar todas las categorías |
| `/api/export` | GET | Exportar workflows |

### Funcionalidades de Búsqueda
- **Búsqueda de texto completo** en nombres, descripciones y nodos
- **Filtrado por categoría** (Marketing, Ventas, DevOps, etc.)
- **Filtrado por complejidad** (Baja, Media, Alta)
- **Filtrado por tipo de trigger** (Webhook, Programado, Manual, etc.)
- **Filtrado por servicio** (más de 365 integraciones)

---

## 🏗️ Arquitectura

```mermaid
graph LR
    A[Usuario] --> B[Interfaz Web]
    B --> C[Servidor FastAPI]
    C --> D[SQLite FTS5]
    D --> E[Base de Datos de Workflows]
    C --> F[Archivos Estáticos]
    F --> G[JSONs de Workflows]
```

### Stack Tecnológico
- **Backend**: Python, FastAPI, SQLite con FTS5
- **Frontend**: Vanilla JS, Tailwind CSS
- **Base de Datos**: SQLite con Búsqueda de Texto Completo
- **Despliegue**: Docker, GitHub Actions, GitHub Pages
- **Seguridad**: Escaneo Trivy, protección CORS, validación de entrada

---

## 📂 Estructura del Repositorio

```
n8n-workflows/
├── workflows/           # 4,343 archivos JSON de workflows
│   └── [categoría]/    # Organizados por integración
├── docs/               # Sitio de GitHub Pages
├── src/                # Código fuente de Python
├── scripts/            # Scripts de utilidad
├── api_server.py       # Aplicación FastAPI
├── run.py              # Lanzador del servidor
├── workflow_db.py      # Gestor de base de datos
└── requirements.txt    # Dependencias de Python
```

---

## 🤝 Contribuir

¡Nos encantan las contribuciones! Aquí está cómo puedes ayudar:

### Formas de Contribuir
- 🐛 **Reportar bugs** vía [Issues](https://github.com/Zie619/n8n-workflows/issues)
- 💡 **Sugerir características** en [Discussions](https://github.com/Zie619/n8n-workflows/discussions)
- 📝 **Mejorar la documentación**
- 🔧 **Enviar correcciones de workflows**
- ⭐ **Dar estrella al repositorio**

### Configuración de Desarrollo
```bash
# Fork y clonar
git clone https://github.com/TU_USUARIO/n8n-workflows.git

# Crear rama
git checkout -b feature/caracteristica-increible

# Hacer cambios y probar
python run.py --debug

# Commit y push
git add .
git commit -m "feat: añadir característica increíble"
git push origin feature/caracteristica-increible

# Abrir PR
```

---

## 🔒 Seguridad

### Características de Seguridad
- ✅ **Protección contra path traversal**
- ✅ **Validación y sanitización de entrada**
- ✅ **Protección CORS**
- ✅ **Limitación de tasa**
- ✅ **Hardening de seguridad de Docker**
- ✅ **Usuario de contenedor sin root**
- ✅ **Escaneo de seguridad regular**

### Reportar Problemas de Seguridad
Por favor reporta vulnerabilidades de seguridad a los mantenedores vía [Security Advisory](https://github.com/Zie619/n8n-workflows/security/advisories/new).

Más detalles en [SECURITY.es.md](SECURITY.es.md)

---

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - consulta el archivo [LICENSE](LICENSE) para más detalles.

```
Licencia MIT

Copyright (c) 2025 Zie619

Se concede permiso, de forma gratuita, a cualquier persona que obtenga una copia
de este software y archivos de documentación asociados (el "Software"), para usar
el Software sin restricciones...
```

---

## 💖 Apoyo

Si este proyecto te resulta útil, por favor considera:

<div align="center">

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/zie619)
[![Star on GitHub](https://img.shields.io/badge/Star%20on%20GitHub-181717?style=for-the-badge&logo=github)](https://github.com/Zie619/n8n-workflows)
[![Follow](https://img.shields.io/badge/Follow-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/zie619)

</div>

---

## 📊 Estadísticas e Insignias

<div align="center">

![GitHub stars](https://img.shields.io/github/stars/Zie619/n8n-workflows?style=social)
![GitHub forks](https://img.shields.io/github/forks/Zie619/n8n-workflows?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/Zie619/n8n-workflows?style=social)
![GitHub issues](https://img.shields.io/github/issues/Zie619/n8n-workflows)
![GitHub pull requests](https://img.shields.io/github/issues-pr/Zie619/n8n-workflows)
![GitHub last commit](https://img.shields.io/github/last-commit/Zie619/n8n-workflows)
![GitHub repo size](https://img.shields.io/github/repo-size/Zie619/n8n-workflows)

</div>

---

## 🙏 Agradecimientos

- **n8n** - Por crear una plataforma de automatización increíble
- **Contribuidores** - Todos los que han ayudado a mejorar esta colección
- **Comunidad** - Por sus comentarios y apoyo
- **Tú** - ¡Por usar y apoyar este proyecto!

---

<div align="center">

### ⭐ Danos una estrella en GitHub — ¡nos motiva mucho!

Hecho con ❤️ por [Zie619](https://github.com/Zie619) y [contribuidores](https://github.com/Zie619/n8n-workflows/graphs/contributors)

</div>
