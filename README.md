# Tienda de ropa — Medusa v2 + Next.js

Tienda online (e-commerce) para potenciar las ventas que hoy se hacen por live de TikTok.
Catálogo completo de productos, con espacio para visor 3D (react-three-fiber) en productos
destacados más adelante.

## Stack

| Capa | Tecnología |
|------|-----------|
| Commerce (backend) | **Medusa v2** (Node + TypeScript) en `tienda-ropa/apps/backend` |
| Storefront | **Next.js 15** (Turbopack) en `tienda-ropa/apps/storefront` |
| Base de datos | **PostgreSQL 16** (en Docker, puerto host `5433`) |
| Reverse proxy / DNS local | **Apache** → `detodounpoco.com` |
| Monorepo | Turborepo (`tienda-ropa/`) |

```
Navegador → http://detodounpoco.com → Apache (proxy) → Next.js :8000 → Medusa :9000 → Postgres :5433
```

## Requisitos

- Node.js 20+ (probado con v22)
- Docker + Docker Compose
- Apache (para el dominio local; opcional si usas los puertos directo)

## Cómo levantar el proyecto

### 1. Base de datos (PostgreSQL en Docker)
Desde la raíz del repo (`DetodounPoco/`):
```bash
docker compose up -d
```

### 2. Backend (Medusa, puerto 9000)
```bash
cd tienda-ropa/apps/backend
npm run dev
# si "medusa: command not found", usa el binario directo:
# node ../../node_modules/@medusajs/cli/cli.js develop
```

### 3. Storefront (Next.js, puerto 8000)
```bash
cd tienda-ropa/apps/storefront
npm run dev
```

## URLs

| Qué | URL |
|-----|-----|
| Tienda (storefront) | http://detodounpoco.com  ·  http://localhost:8000 |
| Admin de Medusa | http://admin.detodounpoco.com  ·  http://localhost:9000/app |
| API de la tienda | http://localhost:9000/store |
| Health check | http://localhost:9000/health |

### Credenciales del admin
- **Email:** `admin@detodounpoco.com`
- **Password:** `Detodo2026!`  *(cámbiala cuando quieras)*

## DNS local (dominio detodounpoco.com)

El dominio se resuelve vía `/etc/hosts` + un virtual host de Apache que hace reverse proxy.
Para (re)instalarlo:
```bash
sudo bash deploy/setup-dns.sh
```
Archivos: [deploy/detodounpoco.apache.conf](deploy/detodounpoco.apache.conf) y [deploy/setup-dns.sh](deploy/setup-dns.sh).

> Para usar `.test` en vez de `.com` (no eclipsa el dominio real), cambia `.com` por `.test`
> en el `ServerName` del `.conf` y en la variable `HOSTS` del script.

## Comandos útiles (backend)

Desde `tienda-ropa/apps/backend` (usa `node ../../node_modules/@medusajs/cli/cli.js <cmd>` si no tienes el binario `medusa`):

```bash
# Migraciones
npx medusa db:migrate

# Crear un usuario admin
npx medusa user -e correo@ejemplo.com -p TuPassword

# Re-sembrar datos demo (si aplica)
npm run seed
```

## Login con Google (clientes)

El módulo `@medusajs/auth-google` ya está configurado (condicional: se activa solo
cuando hay credenciales). Para habilitarlo:

1. Ve a [Google Cloud Console](https://console.cloud.google.com) → crea/usa un proyecto.
2. **APIs y servicios → Pantalla de consentimiento OAuth**: tipo *External*, completa nombre y correo.
3. **Credenciales → Crear credenciales → ID de cliente de OAuth → Aplicación web**.
4. En **URIs de redireccionamiento autorizados** agrega exactamente:
   ```
   http://localhost:8000/es/auth/google/callback
   ```
5. Copia el **Client ID** y **Client Secret** al `.env` del backend:
   ```
   GOOGLE_CLIENT_ID=...
   GOOGLE_CLIENT_SECRET=...
   ```
6. Reinicia el backend.

> ⚠️ Google solo acepta `https://` o `localhost` como redirect. En desarrollo prueba el
> flujo desde **http://localhost:8000** (no desde `detodounpoco.com`). Para producción con
> el dominio real necesitarás HTTPS.

Implementación: botón en [login](tienda-ropa/apps/storefront/src/modules/account/components/login/index.tsx),
acciones `googleLogin`/`loginGoogleCallback` en [customer.ts](tienda-ropa/apps/storefront/src/lib/data/customer.ts),
y el callback en [route.ts](tienda-ropa/apps/storefront/src/app/[countryCode]/auth/google/callback/route.ts).

## Notas / pendientes

- **Redis** es opcional en dev (Medusa usa módulos en memoria). Para producción, descoméntalo
  en `docker-compose.yml` y configúralo en `medusa-config.ts`.
- **Pagos**: falta integrar pasarela (Stripe / Mercado Pago) según el país del cliente.
- **3D**: para los productos destacados, agregar `@react-three/fiber` + `@react-three/drei`
  al storefront (modelos `.glb`).
- **react-aria**: al compilar el panel admin aparecen warnings de `react-aria` (hoisting de
  npm en monorepo); no impiden que el admin funcione.
- Los 4 productos actuales son **datos demo** de Medusa — reemplázalos por el catálogo real
  del cliente desde el admin.

## Roadmap sugerido

1. **Fase 1** — Catálogo real con fotos (Cloudinary), pasarela de pago, listo para vender.
2. **Fase 2** — Visor 3D en productos estrella.
3. **Fase 3** — Integración con TikTok (link-in-bio, "drops" durante los lives).
