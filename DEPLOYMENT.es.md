# Plataforma de Documentación de Workflows de N8N - Guía de Despliegue

**🌐 Idiomas:** [English](DEPLOYMENT.md) | **Español**

Esta guía cubre el despliegue de la Plataforma de Documentación de Workflows de N8N en varios entornos.

## Inicio Rápido (Docker)

### Entorno de Desarrollo
```bash
# Clonar repositorio
git clone <repository-url>
cd n8n-workflows

# Iniciar entorno de desarrollo
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

### Entorno de Producción
```bash
# Despliegue en producción
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build

# Con monitoreo
docker compose --profile monitoring up -d
```

## Opciones de Despliegue

### 1. Docker Compose (Recomendado)

#### Desarrollo
```bash
# Iniciar entorno de desarrollo con auto-recarga
docker compose -f docker-compose.yml -f docker-compose.dev.yml up

# Con herramientas de desarrollo adicionales (admin DB, file watcher)
docker compose --profile dev-tools up
```

#### Producción
```bash
# Despliegue básico de producción
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# Con proxy inverso y SSL
docker compose --profile production up -d

# Con stack de monitoreo
docker compose --profile monitoring up -d
```

### 2. Docker Standalone

```bash
# Construir imagen
docker build -t workflows-doc:latest .

# Ejecutar contenedor
docker run -d \
  --name n8n-workflows-docs \
  -p 8000:8000 \
  -v $(pwd)/database:/app/database \
  -v $(pwd)/logs:/app/logs \
  -e ENVIRONMENT=production \
  workflows-doc:latest
```

### 3. Despliegue Directo con Python

#### Requisitos Previos
- Python 3.11+
- pip

#### Instalación
```bash
# Instalar dependencias
pip install -r requirements.txt

# Modo desarrollo
python run.py --dev

# Modo producción
python run.py --host 0.0.0.0 --port 8000
```

#### Producción con Gunicorn
```bash
# Instalar gunicorn
pip install gunicorn

# Iniciar con gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000 api_server:app
```

### 4. Despliegue en Kubernetes

#### Despliegue Básico
```bash
# Aplicar manifiestos de Kubernetes
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```

#### Helm Chart
```bash
# Instalar con Helm
helm install n8n-workflows-docs ./helm/workflows-docs
```

## Configuración de Entorno

### Variables de Entorno

| Variable | Descripción | Por Defecto | Requerida |
|----------|-------------|-------------|-----------|
| `ENVIRONMENT` | Entorno de despliegue | `development` | No |
| `LOG_LEVEL` | Nivel de logging | `info` | No |
| `HOST` | Host de enlace | `127.0.0.1` | No |
| `PORT` | Puerto de enlace | `8000` | No |
| `DATABASE_PATH` | Ruta de base de datos SQLite | `database/workflows.db` | No |
| `WORKFLOWS_PATH` | Directorio de workflows | `workflows` | No |
| `ENABLE_METRICS` | Habilitar métricas Prometheus | `false` | No |
| `MAX_WORKERS` | Máx. procesos worker | `1` | No |
| `DEBUG` | Habilitar modo debug | `false` | No |
| `RELOAD` | Habilitar auto-recarga | `false` | No |

### Archivos de Configuración

Crear configuración específica por entorno:

#### `.env` (Desarrollo)
```bash
ENVIRONMENT=development
LOG_LEVEL=debug
DEBUG=true
RELOAD=true
```

#### `.env.production` (Producción)
```bash
ENVIRONMENT=production
LOG_LEVEL=warning
ENABLE_METRICS=true
MAX_WORKERS=4
```

## Configuración de Seguridad

### 1. Configuración de Proxy Inverso (Traefik)

```yaml
# traefik/config/dynamic.yml
http:
  middlewares:
    auth:
      basicAuth:
        users:
          - "admin:$2y$10$..."  # Generar con htpasswd
    security-headers:
      headers:
        customRequestHeaders:
          X-Forwarded-Proto: "https"
        customResponseHeaders:
          X-Frame-Options: "DENY"
          X-Content-Type-Options: "nosniff"
        sslRedirect: true
```

### 2. Configuración SSL/TLS

#### Let's Encrypt (Automático)
```yaml
# En docker-compose.prod.yml
command:
  - "--certificatesresolvers.myresolver.acme.tlschallenge=true"
  - "--certificatesresolvers.myresolver.acme.email=admin@tudominio.com"
```

#### Certificado SSL Personalizado
```yaml
volumes:
  - ./ssl:/ssl:ro
```

### 3. Autenticación Básica

```bash
# Generar entrada htpasswd
htpasswd -nb admin tupassword

# Agregar a etiquetas de Traefik
- "traefik.http.middlewares.auth.basicauth.users=admin:$$2y$$10$$..."
```

## Optimización de Rendimiento

### 1. Límites de Recursos

```yaml
# docker-compose.prod.yml
deploy:
  resources:
    limits:
      memory: 512M
      cpus: '0.5'
    reservations:
      memory: 256M
      cpus: '0.25'
```

### 2. Optimización de Base de Datos

```bash
# Forzar reindexación para mejor rendimiento
python run.py --reindex

# O vía API
curl -X POST http://localhost:8000/api/reindex
```

### 3. Headers de Caché

```yaml
# Middleware de Traefik para archivos estáticos
http:
  middlewares:
    cache-headers:
      headers:
        customResponseHeaders:
          Cache-Control: "public, max-age=31536000"
```

## Monitoreo y Logging

### 1. Health Checks

```bash
# Health check de Docker
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8000/api/stats || exit 1

# Health check manual
curl http://localhost:8000/api/stats
```

### 2. Logs

```bash
# Ver logs de la aplicación
docker compose logs -f workflows-docs

# Ver logs de servicio específico
docker logs n8n-workflows-docs

# Ubicación de logs en el contenedor
/app/logs/app.log
```

### 3. Métricas (Prometheus)

```bash
# Iniciar stack de monitoreo
docker compose --profile monitoring up -d

# Acceder a Prometheus
http://localhost:9090
```

## Respaldo y Recuperación

### 1. Respaldo de Base de Datos

```bash
# Respaldar base de datos SQLite
cp database/workflows.db database/workflows.db.backup

# O usando docker
docker exec n8n-workflows-docs cp /app/database/workflows.db /app/database/workflows.db.backup
```

### 2. Respaldo de Configuración

```bash
# Respaldar configuración completa
tar -czf n8n-workflows-backup-$(date +%Y%m%d).tar.gz \
  database/ \
  logs/ \
  docker-compose*.yml \
  .env*
```

### 3. Restauración

```bash
# Detener servicios
docker compose down

# Restaurar base de datos
cp database/workflows.db.backup database/workflows.db

# Iniciar servicios
docker compose up -d
```

## Escalado y Balanceo de Carga

### 1. Múltiples Instancias

```yaml
# docker-compose.scale.yml
services:
  workflows-docs:
    deploy:
      replicas: 3
```

```bash
# Escalar
docker compose up --scale workflows-docs=3
```

### 2. Configuración de Balanceador de Carga

```yaml
# Balanceo de carga con Traefik
labels:
  - "traefik.http.services.workflows-docs.loadbalancer.server.port=8000"
  - "traefik.http.services.workflows-docs.loadbalancer.sticky=true"
```

## Solución de Problemas

### Problemas Comunes

1. **Error de base de datos bloqueada**
   ```bash
   # Verificar permisos de archivo
   ls -la database/

   # Arreglar permisos
   chmod 664 database/workflows.db
   ```

2. **Puerto ya en uso**
   ```bash
   # Verificar qué está usando el puerto
   lsof -i :8000

   # Usar puerto diferente
   docker compose up -d -p 8001:8000
   ```

3. **Sin memoria**
   ```bash
   # Verificar uso de memoria
   docker stats

   # Aumentar límite de memoria
   # Editar recursos en docker-compose.prod.yml
   ```

### Logs y Depuración

```bash
# Logs de aplicación
docker compose logs -f workflows-docs

# Logs del sistema
docker exec workflows-docs tail -f /app/logs/app.log

# Logs de base de datos
docker exec workflows-docs sqlite3 /app/database/workflows.db ".tables"
```

## Migración y Actualizaciones

### 1. Actualizar Aplicación

```bash
# Obtener últimos cambios
git pull origin main

# Reconstruir y reiniciar
docker compose down
docker compose up -d --build
```

### 2. Migración de Base de Datos

```bash
# Respaldar base de datos actual
cp database/workflows.db database/workflows.db.backup

# Forzar reindexación con nuevo esquema
python run.py --reindex
```

### 3. Actualizaciones Sin Downtime

```bash
# Despliegue blue-green
docker compose -p n8n-workflows-green up -d --build

# Cambiar tráfico (actualizar balanceador de carga)
# Verificar nuevo despliegue
# Apagar despliegue antiguo
docker compose -p n8n-workflows-blue down
```

## Checklist de Seguridad

- [ ] Usar usuario sin root en contenedor Docker
- [ ] Habilitar HTTPS/SSL en producción
- [ ] Configurar reglas de firewall apropiadas
- [ ] Usar credenciales de autenticación fuertes
- [ ] Actualizaciones de seguridad regulares
- [ ] Habilitar logs de acceso y monitoreo
- [ ] Respaldar datos sensibles de forma segura
- [ ] Revisar y auditar configuraciones regularmente

## Soporte y Mantenimiento

### Tareas Regulares

1. **Diarias**
   - Monitorear salud de la aplicación
   - Verificar logs de error
   - Verificar completitud de respaldos

2. **Semanales**
   - Revisar métricas de rendimiento
   - Actualizar dependencias si es necesario
   - Probar procedimientos de recuperación ante desastres

3. **Mensuales**
   - Auditoría de seguridad
   - Optimización de base de datos
   - Actualizar documentación

## Recursos Adicionales

- [Documentación Completa](README.es.md)
- [Política de Seguridad](SECURITY.es.md)
- [GitHub Issues](https://github.com/Zie619/n8n-workflows/issues)
- [Documentación de n8n](https://docs.n8n.io)
