import { loadEnv, defineConfig } from '@medusajs/framework/utils'

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

// Proveedores de autenticación.
// - emailpass: siempre (lo usan el admin y los clientes con email/contraseña).
// - google: SOLO si hay credenciales configuradas, así el backend no falla
//   mientras todavía no las has creado en Google Cloud.
const authProviders: Record<string, unknown>[] = [
  { resolve: "@medusajs/auth-emailpass", id: "emailpass" },
]

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  authProviders.push({
    resolve: "@medusajs/auth-google",
    id: "google",
    options: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackUrl: process.env.GOOGLE_CALLBACK_URL,
    },
  })
}

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET,
      cookieSecret: process.env.COOKIE_SECRET,
    }
  },
  admin: {
    // Permite servir el panel admin a través del dominio local (reverse proxy).
    // Sin esto, el dev server de Vite bloquea hosts != localhost con un 403.
    vite: () => ({
      server: {
        allowedHosts: ["api.detodounpoco.com", "admin.detodounpoco.com"],
      },
    }),
  },
  modules: [
    {
      resolve: "@medusajs/auth",
      options: {
        providers: authProviders,
      },
    },
  ],
})
