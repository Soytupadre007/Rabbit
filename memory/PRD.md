# Interman - Versión Animada · PRD

## Problema original
> "crear una version mas divertida y animada de esta pagina www.interman.com.mx"

Interman es un ISP (Internet Service Provider) inalámbrico en Manzanillo, Colima (México). Sitio en español.

## User choices
- Estilo: Mucha animación, colores vibrantes, elementos juguetones
- Secciones: Todas (Hero, Beneficios, Planes, Equipos, Cobertura, Contacto)
- Backend: Sí — formulario de contacto funcional con BD
- Paleta: amarillos (#FFDE00), azules (#06B6D4), negros (#0A0A0A), rojos (#EF4444)

## Personas
- Familias / estudiantes / comercios de Manzanillo y zonas conurbadas sin servicio de las grandes compañías.

## Arquitectura
- Frontend: React + Tailwind + framer-motion + react-fast-marquee + shadcn (Toaster)
- Backend: FastAPI + Motor (Mongo)
- DB: colecciones `contacts`, `status_checks`

## Implementado (Dic 2025)
- Neo-brutalism + tropical-tech con tipografías Bebas Neue + Outfit
- Navbar con scroll-spy + mobile menu
- Marquee ticker animado (negro + amarillo)
- Hero: olas WiFi animadas, imagen 3D flotante, stats (365 días, +1K clientes)
- 6 cards de Beneficios con hover wobble
- 3 cards de Planes (Escuela $350, Hogar $400, Negocio $450) con CTA que pre-llena el formulario
- Sección Equipos con 3 tiers de precios ($2,100/$2,800/$3,800)
- Sección Cobertura con 10 colonias de Manzanillo + ilustración 3D
- Formulario de Contacto funcional → POST /api/contact (Mongo)
- Botón flotante WhatsApp (wa.me/523141214165)
- Footer
- 100% tests pasados (backend + frontend)

## Backlog (P1/P2)
- P1: Página de FAQ / Términos
- P1: Test de velocidad embebido
- P1: Validación custom con toast Sonner para form vacío (actualmente usa HTML5 nativo)
- P2: Multi-idioma EN
- P2: Panel admin para ver leads del formulario
- P2: Integración con WhatsApp Business API para auto-reply
- P2: Animación al hacer scroll con IntersectionObserver más fina

## Endpoints
- `GET  /api/` → mensaje de bienvenida
- `POST /api/contact` → crea lead `{name, phone, email?, plan?, message}`
- `GET  /api/contact` → lista leads (ordenado por created_at desc)
