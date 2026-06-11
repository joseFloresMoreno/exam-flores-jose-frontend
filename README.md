# LicitaSeguro — Portal de Licitaciones Públicas Chile

**Examen Final — Desarrollo Frontend**  
**Instituto Profesional San Sebastián**  
**Integrante:** Flores José  
**Fecha:** Junio 2025

---

## Descripción del Proyecto

LicitaSeguro es un portal web público que facilita el acceso a información transparente sobre licitaciones públicas en Chile. Consume directamente la API oficial de **Mercado Público (ChileCompra)** y presenta los datos de forma clara, accesible y responsiva.

### Módulos implementados

| Módulo | Ruta | Descripción |
|--------|------|-------------|
| Homepage | `/` | Presentación corporativa de LicitaSeguro |
| Licitaciones | `/licitaciones` | Listado con filtros por fecha y estado |
| Detalle | `/licitaciones/[codigo]` | Información completa de una licitación |
| Proveedores | `/proveedores` | Búsqueda de empresas por RUT |

---

## Tecnologías Utilizadas

| Tecnología | Versión | Uso |
|------------|---------|-----|
| Next.js | 16.2.9 | Framework principal (App Router) |
| React | 19 | Biblioteca de UI |
| TypeScript | 5 | Tipado estático |
| Tailwind CSS | 4 | Estilos y diseño responsivo |
| next-themes | 0.4.6 | Modo oscuro / claro |

---

## Instalación y Ejecución

### Requisitos previos

- Node.js v18 o superior
- npm v9 o superior

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev

# 3. Abrir en el navegador
http://localhost:3000
```

> **Nota:** El archivo `.env.local` contiene el ticket de autenticación para la API de Mercado Público y debe estar presente en la raíz del proyecto.

---

## Estructura del Proyecto

```
exam-flores-jose/
├── .env.local                          # Variables de entorno (ticket API)
├── next.config.ts                      # Configuración Next.js
├── app/
│   ├── layout.tsx                      # Layout global (Navbar, Footer, ThemeProvider)
│   ├── globals.css                     # Estilos globales + configuración dark mode
│   ├── page.tsx                        # Homepage corporativo
│   ├── api/
│   │   ├── licitaciones/route.ts       # Proxy → listado de licitaciones
│   │   ├── licitaciones/[codigo]/      # Proxy → detalle de licitación
│   │   └── proveedores/route.ts        # Proxy → búsqueda de proveedor
│   ├── licitaciones/
│   │   ├── page.tsx                    # Vista listado con filtros
│   │   └── [codigo]/page.tsx           # Vista detalle
│   └── proveedores/
│       └── page.tsx                    # Vista búsqueda por RUT
├── components/
│   ├── Navbar.tsx                      # Barra de navegación responsiva
│   ├── Footer.tsx                      # Pie de página
│   ├── ThemeProvider.tsx               # Proveedor de tema (claro/oscuro)
│   ├── ThemeToggle.tsx                 # Botón de cambio de tema
│   ├── LicitacionCard.tsx              # Tarjeta de licitación
│   ├── Pagination.tsx                  # Paginación de resultados
│   ├── Loader.tsx                      # Indicador de carga
│   └── ErrorMessage.tsx                # Mensaje de error con reintentar
└── lib/
    ├── mercadopublico.ts               # Tipos TypeScript + funciones de la API
    └── validators.ts                   # Validación y formato de RUT chileno
```

---

## Endpoints de la API

La aplicación consume la API pública de Mercado Público. Las peticiones se realizan desde el servidor (API Routes de Next.js) para evitar problemas de CORS.

### 1. Listado de Licitaciones

```
GET /api/licitaciones?fecha=DDMMYYYY&estado=nombre
```

Internamente llama a:
```
https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json
  ?fecha=10062025&estado=adjudicada&ticket=TOKEN
```

**Parámetros:**

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `fecha` | string | Fecha en formato DDMMYYYY |
| `estado` | string | `adjudicada`, `cerrada`, `desierta`, `publicada`, `revocada`, `suspendida`, `vigente` |

---

### 2. Detalle de Licitación

```
GET /api/licitaciones/[codigo]
```

Internamente llama a:
```
https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json
  ?codigo=1057539-17-LR25&ticket=TOKEN
```

---

### 3. Búsqueda de Proveedor

```
GET /api/proveedores?rut=77.653.382-3
```

Internamente llama a:
```
https://api.mercadopublico.cl/servicios/v1/Publico/Empresas/BuscarProveedor
  ?rutempresaproveedor=77.653.382-3&ticket=TOKEN
```

---

## Tarea 1 — Principios UI/UX

### Paleta de colores

| Elemento | Modo Claro | Modo Oscuro | Propósito |
|----------|-----------|-------------|-----------|
| Navbar / Footer | `#1e3a5f` (blue-900) | `#030712` (gray-950) | Identidad corporativa |
| Fondo de página | `#f9fafb` (gray-50) | `#030712` (gray-950) | Descanso visual |
| Tarjetas | `#ffffff` (white) | `#111827` (gray-900) | Contenedor de contenido |
| Acento principal | `#facc15` (yellow-400) | `#facc15` (yellow-400) | CTA y elementos destacados |
| Texto principal | `#111827` (gray-900) | `#f3f4f6` (gray-100) | Legibilidad — contraste WCAG AA |
| Texto secundario | `#4b5563` (gray-600) | `#9ca3af` (gray-400) | Información de apoyo |
| Error | `#dc2626` (red-600) | `#f87171` (red-400) | Mensajes de error |
| Éxito / Adjudicada | `#16a34a` (green-700) | badge verde | Estado positivo |

### Tipografía

- **Sans-serif**: Geist Sans — texto general, títulos, labels
- **Monospace**: Geist Mono — códigos de licitación, RUT, datos técnicos

### Decisiones de diseño

- **Jerarquía visual clara**: H1 (32px bold) → H2 (24px) → H3 (18px) → texto base (14-16px)
- **Estados de licitación con colores semánticos**: verde = adjudicada, rojo = revocada, amarillo = desierta
- **Modo oscuro completo**: toggle persistente en navbar, respeta preferencia del sistema operativo

---

## Tarea 2 — Diseño Responsivo

El diseño se adapta a tres breakpoints principales usando las utilidades responsivas de Tailwind CSS:

| Componente | Móvil (< 640px) | Tablet (640px–1024px) | Laptop (> 1024px) |
|------------|----------------|----------------------|-------------------|
| Navbar | Menú hamburguesa colapsable | Menú hamburguesa | Links horizontales + toggle |
| Grilla licitaciones | 1 columna | 2 columnas | 3 columnas |
| Formulario filtros | Campos apilados | 3 columnas en fila | 3 columnas en fila |
| Tabla ítems | Sin columna Categoría | Todas las columnas | Todas las columnas |
| Módulos home | 1 columna | 2 columnas | 2 columnas |
| Cards de proveedor | Etiqueta sobre valor | Etiqueta al lado del valor | Etiqueta al lado del valor |

---

## Tarea 3 — Validaciones, Loader y Paginación

### Validaciones del formulario de licitaciones

| Campo | Regla | Mensaje de error |
|-------|-------|-----------------|
| Fecha | Requerido | "La fecha es requerida." |
| Estado | Requerido | "Seleccione un estado." |

Los campos inválidos muestran borde rojo, fondo rosado y mensaje con ícono `⚠`.

### Loader

El componente `Loader.tsx` se muestra mientras se realiza la petición a la API:
- Spinner animado con `animate-spin`
- Texto descriptivo del estado actual
- `role="status"` y `aria-live="polite"` para lectores de pantalla

### Paginación

El componente `Pagination.tsx` se activa automáticamente cuando hay **más de 10 resultados**:
- Muestra botones Anterior / Número de página / Siguiente
- El estado de página se resetea al realizar una nueva búsqueda
- Al cambiar de página hace scroll hacia arriba automáticamente

---

## Tarea 4 — Validación de RUT y Consumo de Endpoints

### Algoritmo de validación RUT (Módulo 11)

Implementado en `lib/validators.ts`:

```typescript
// Ejemplo de uso
validateRut("77.653.382-3") // → true
validateRut("77.653.382-9") // → false (dígito verificador incorrecto)
```

**Mensajes de error por caso:**

| Caso | Mensaje |
|------|---------|
| Campo vacío | "El RUT es requerido." |
| Formato inválido (letras, menos de 7 dígitos, etc.) | "Formato de RUT inválido. Debe tener entre 7 y 8 dígitos más dígito verificador. Ejemplo: 77.653.382-3" |
| Dígito verificador incorrecto | "El dígito verificador del RUT es incorrecto. Verifique el número ingresado." |

El campo también **formatea el RUT automáticamente** mientras el usuario escribe, agregando puntos y guión.

---

## Tarea 5 — Accesibilidad (ARIA, Labels, Tabindex)

### Labels

Todos los campos de formulario tienen `<label>` con `htmlFor` apuntando al `id` del input correspondiente.

### Atributos ARIA aplicados

| Atributo | Elemento | Propósito |
|----------|----------|-----------|
| `aria-required="true"` | Inputs obligatorios | Indica campo requerido a lectores |
| `aria-invalid` | Inputs con error | Informa estado de validación |
| `aria-describedby` | Inputs con error | Asocia el mensaje de error al campo |
| `aria-live="polite"` | Resultados, loader | Anuncia cambios sin interrumpir |
| `aria-live="assertive"` | Errores de API | Anuncia errores inmediatamente |
| `role="alert"` | ErrorMessage | Identifica zona de alertas |
| `role="status"` | Loader | Identifica zona de estado |
| `role="navigation"` + `aria-label` | Navbar | Identifica navegación principal |
| `role="contentinfo"` | Footer | Identifica pie de página |
| `aria-current="page"` | Link activo navbar | Indica página actual |
| `aria-label` | Botones icon-only, links "Ver detalle →" | Descripción para lectores |
| `aria-expanded` | Botón menú hamburguesa | Estado abierto/cerrado |
| `aria-controls` | Botón menú hamburguesa | Asocia botón con menú |

### Navegación por teclado

- `tabIndex={0}` en todos los elementos interactivos (botones, links, inputs)
- **Skip link** visible al recibir foco: `"Saltar al contenido principal"` que lleva directo al `<main>`
- Estados `:focus` visibles con anillos de color en todos los elementos interactivos

---

## Tarea 6 — Renderizado y Limpieza de Respuestas

### Formato de datos

| Dato | Formato original API | Formato mostrado |
|------|---------------------|-----------------|
| Fechas | `"2025-05-27T15:01:00"` | `"27/05/2025, 15:01"` |
| Montos | `11385960` (número) | `"$11.385.960"` (pesos chilenos) |
| RUT | `"77.653.382-3"` | Se muestra tal cual con fuente monoespaciada |
| Tildes y ñ | UTF-8 nativo | Correctamente renderizados por el navegador |

### Manejo de errores de API

| Situación | Comportamiento |
|-----------|---------------|
| Servidor no disponible | Muestra `ErrorMessage` con mensaje descriptivo + botón "Reintentar" |
| Respuesta vacía (0 resultados) | Mensaje informativo: "No se encontraron licitaciones..." |
| Error HTTP (4xx/5xx) | Se captura el mensaje de error de la respuesta JSON |
| Error de red (sin conexión) | Catch genérico con mensaje "No se pudo conectar con el servidor." |

---

## Tarea 7 — Instrucciones para ejecutar el proyecto

```bash
# Clonar / descomprimir el proyecto
cd exam-flores-jose

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# La aplicación estará disponible en:
http://localhost:3000
```

### Páginas disponibles

```
http://localhost:3000/              → Homepage
http://localhost:3000/licitaciones  → Listado de licitaciones
http://localhost:3000/proveedores   → Búsqueda de proveedor
```

### Variables de entorno

El archivo `.env.local` debe contener:

```env
MERCADOPUBLICO_TICKET=TU_TICKET_AQUI
```
