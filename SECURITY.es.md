# Política de Seguridad

**🌐 Idiomas:** [English](SECURITY.md) | **Español**

## Reportar Vulnerabilidades de Seguridad

Si descubres una vulnerabilidad de seguridad en este proyecto, por favor repórtala de forma responsable enviando un email directamente a los mantenedores. No crees issues públicos para vulnerabilidades de seguridad.

## Correcciones de Seguridad Aplicadas (Noviembre 2025)

### 1. Vulnerabilidad de Path Traversal (Corregida)
**Issue #48**: Anteriormente, el servidor API era vulnerable a ataques de path traversal en sistemas Windows.

**Corrección Aplicada**:
- Se agregó validación completa de nombres de archivo con la función `validate_filename()`
- Bloquea todos los patrones de path traversal incluyendo:
  - Referencias a directorios padre (`..`, `../`, `..\\`)
  - Intentos de traversal codificados en URL (`..%5c`, `..%2f`)
  - Rutas absolutas y letras de unidad
  - Caracteres especiales de shell y comodines
- Usa `Path.resolve()` y `relative_to()` para defensa en profundidad
- Aplicado a todos los endpoints de acceso a archivos:
  - `/api/workflows/{filename}`
  - `/api/workflows/{filename}/download`
  - `/api/workflows/{filename}/diagram`

### 2. Configuración CORS Incorrecta (Corregida)
**Anteriormente**: CORS estaba configurado con `allow_origins=["*"]`, permitiendo que cualquier sitio web accediera a la API.

**Corrección Aplicada**:
- Se restringieron los orígenes CORS a dominios específicos permitidos:
  - Puertos de desarrollo local (3000, 8000, 8080)
  - GitHub Pages (`https://zie619.github.io`)
  - Despliegue comunitario (`https://n8n-workflows-1-xxgm.onrender.com`)
- Se restringieron los métodos permitidos solo a `GET` y `POST`
- Se restringieron los headers permitidos a `Content-Type` y `Authorization`

### 3. Endpoint de Reindexación Sin Autenticación (Corregido)
**Anteriormente**: El endpoint `/api/reindex` podía ser llamado por cualquiera, potencialmente causando DoS.

**Corrección Aplicada**:
- Se agregó requisito de autenticación vía parámetro `admin_token`
- El token debe coincidir con la variable de entorno `ADMIN_TOKEN`
- Si no se configura un token, el endpoint queda deshabilitado
- Se agregó limitación de tasa para prevenir abuso
- Se registran todos los intentos de reindexación con la IP del cliente

### 4. Limitación de Tasa (Agregada)
**Nueva Característica de Seguridad**:
- Se implementó limitación de tasa (60 peticiones por minuto por IP)
- Aplicada a todos los endpoints sensibles
- Previene ataques de fuerza bruta y DoS
- Retorna HTTP 429 cuando se excede el límite

## Configuración de Seguridad

### Variables de Entorno
```bash
# Requerida para el endpoint de reindexación
export ADMIN_TOKEN="tu-token-seguro-aleatorio"

# Opcional: Configurar limitación de tasa (default: 60)
# MAX_REQUESTS_PER_MINUTE=60
```

### Configuración CORS
Para agregar orígenes permitidos adicionales, modifica la lista `ALLOWED_ORIGINS` en `api_server.py`:

```python
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:8000",
    "https://tu-dominio.com",  # Agrega tu dominio de producción
]
```

## Mejores Prácticas de Seguridad

1. **Variables de Entorno**: Nunca hagas commit de tokens sensibles o credenciales al repositorio
2. **Solo HTTPS**: Siempre usa HTTPS en producción (HTTP es solo para desarrollo local)
3. **Actualizaciones Regulares**: Mantén todas las dependencias actualizadas para parchear vulnerabilidades conocidas
4. **Monitoreo**: Monitorea los logs en busca de patrones de actividad sospechosa
5. **Respaldo**: Respaldos regulares de la base de datos de workflows

## Checklist de Seguridad para Despliegue

- [ ] Configurar variable de entorno `ADMIN_TOKEN` fuerte
- [ ] Configurar orígenes CORS para tu dominio específico
- [ ] Usar HTTPS con certificado SSL válido
- [ ] Habilitar reglas de firewall para restringir acceso
- [ ] Configurar monitoreo y alertas
- [ ] Revisar y rotar tokens de admin regularmente
- [ ] Mantener Python y todas las dependencias actualizadas
- [ ] Usar un proxy inverso (nginx/Apache) con headers de seguridad adicionales

## Headers de Seguridad Adicionales (Recomendados)

Al desplegar detrás de un proxy inverso, agrega estos headers:

```nginx
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
add_header Content-Security-Policy "default-src 'self'";
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";
```

## Línea de Tiempo de Divulgación de Vulnerabilidades

| Fecha | Problema | Estado | Versión Corregida |
|-------|----------|--------|-------------------|
| Oct 2025 | Path Traversal (#48) | Corregido | 2.0.1 |
| Nov 2025 | Configuración CORS Incorrecta | Corregido | 2.0.1 |
| Nov 2025 | Reindexación Sin Autenticación | Corregido | 2.0.1 |

## Créditos

Problemas de seguridad reportados por:
- Path Traversal: Contribuidor de la comunidad vía Issue #48

## Contacto

Para preocupaciones de seguridad, por favor contacta a los mantenedores de forma privada.
