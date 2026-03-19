# Sinag — Sistema de gestión de clientes

Sistema interno de gestión de clientes con flujo de onboarding automatizado para Sinag Agency.

## Stack

- **Next.js 14** (App Router)
- **Firebase** (Firestore + Authentication)
- **Tailwind CSS**
- **Resend** (envío de emails)
- **TypeScript**

---

## Instalación

```bash
cd sinag
npm install
```

---

## Configuración

### 1. Firebase

1. Ve a [console.firebase.google.com](https://console.firebase.google.com) y crea un nuevo proyecto.
2. En **Authentication** → **Sign-in method**, activa **Email/Password**.
3. En **Authentication** → **Users**, crea manualmente los usuarios del equipo de Sinag (email + contraseña).
4. En **Firestore Database**, crea una base de datos en modo **producción** (o test para desarrollo).
5. En **Configuración del proyecto** → **Tus apps** → añade una app web. Copia las credenciales.

**Reglas de Firestore recomendadas** (en Firebase Console → Firestore → Reglas):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /clientes/{clienteId} {
      // Solo usuarios autenticados pueden leer y crear
      allow read, create: if request.auth != null;
      // Actualizar: autenticados O actualizaciones limitadas al briefing (formulario público)
      allow update: if request.auth != null
                    || (request.resource.data.diff(resource.data).affectedKeys()
                        .hasOnly(['briefing', 'estado', 'fechaBriefing']));
    }
  }
}
```

### 2. Resend

1. Crea una cuenta en [resend.com](https://resend.com).
2. Añade y verifica tu dominio (ej. `sinag.agency`) en **Domains**.
3. Genera una **API Key** en la sección correspondiente.
4. En `app/api/clientes/route.ts`, el campo `from` usa `onboarding@sinag.agency`. Cámbialo por una dirección de tu dominio verificado.

### 3. Variables de entorno

Rellena el archivo `.env.local` con los valores reales:

```env
# Firebase (desde Configuración del proyecto → SDK)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu-proyecto
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc...

# Resend
RESEND_API_KEY=re_...

# URL de la app (sin barra final)
NEXT_PUBLIC_BASE_URL=https://tudominio.com
```

---

## Arrancar en desarrollo

```bash
npm run dev
```

La app estará en [http://localhost:3000](http://localhost:3000).

---

## Estructura del proyecto

```
sinag/
├── app/
│   ├── page.tsx                        # Login (redirige a /dashboard si autenticado)
│   ├── dashboard/
│   │   └── page.tsx                    # Dashboard principal (protegido)
│   ├── briefing/
│   │   └── [clienteId]/
│   │       └── page.tsx                # Formulario público de briefing
│   └── api/
│       ├── clientes/
│       │   └── route.ts                # POST: crear cliente + enviar email
│       └── briefing/
│           └── [clienteId]/
│               └── route.ts            # POST: guardar briefing
├── components/
│   ├── LoginForm.tsx
│   ├── ProtectedRoute.tsx
│   ├── DashboardHeader.tsx
│   ├── ClienteCard.tsx
│   ├── NuevoClienteModal.tsx
│   ├── BriefingForm.tsx
│   ├── BriefingConfirmacion.tsx
│   ├── BriefingNotFound.tsx
│   └── modal/
│       ├── Paso1DatosBasicos.tsx
│       ├── Paso2Equipo.tsx
│       └── Paso3Onboarding.tsx
├── contexts/
│   └── AuthContext.tsx
├── lib/
│   ├── firebase.ts
│   ├── types.ts
│   └── emailTemplate.ts
└── .env.local
```

---

## Flujo de uso

1. El equipo accede a `/` e inicia sesión con su cuenta de Firebase Auth.
2. Desde `/dashboard`, pulsa **Nuevo cliente** y completa el formulario en 3 pasos.
3. Al confirmar, se crea el cliente en Firestore (estado `briefing_pendiente`) y se envía un email de bienvenida.
4. El cliente recibe el email con un enlace único a `/briefing/[id]`.
5. El cliente rellena el briefing; al enviarlo, el estado cambia a `briefing_recibido`.

---

## Personalización

### Miembros del equipo
Edita la constante `EQUIPO_MIEMBROS` en `lib/types.ts` con los nombres reales del equipo.

### Email remitente
En `app/api/clientes/route.ts`, cambia el campo `from`:
```ts
from: 'Sinag Agency <hola@tudominio.com>',
```

### Colores de marca
El color principal `#1D9E75` está configurado en `tailwind.config.ts` como `sinag.green`.

---

## Despliegue en Vercel

```bash
npm run build   # Verificar que compila sin errores
```

1. Conecta el repositorio en [vercel.com](https://vercel.com).
2. Añade todas las variables de entorno de `.env.local` en la configuración de Vercel.
3. Actualiza `NEXT_PUBLIC_BASE_URL` con la URL de producción.
4. Despliega.
