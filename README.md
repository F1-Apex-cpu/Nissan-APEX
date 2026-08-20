# Nissan APEX

Portal de aprendizaje estilo Duolingo para consultores de venta Nissan.

## Stack
- Frontend: HTML + Tailwind CDN + JS vanilla (sin build step)
- Backend: Supabase (Auth + Postgres + RLS)
- Hosting: Netlify (auto-deploy desde GitHub)

## Estructura
- `login.html` — inicio de sesión / registro
- `index.html` — panel del estudiante (dashboard)
- `catalogo.html` — catálogo de cursos
- `curso.html?id=...` — reproductor de lecciones (módulos, XP, progreso)
- `ranking.html` — tabla de clasificación
- `perfil.html` — perfil del usuario
- `admin.html` — panel de administrador (estadísticas, cursos, estudiantes)
- `admin-curso.html?id=...` — editor de módulos por curso
- `js/supabase-client.js` — cliente Supabase + helpers de sesión
- `js/tailwind-config.js` — tema de diseño compartido

## Configurar el primer administrador
1. Regístrate normalmente desde `login.html` (quedará como "student").
2. En el SQL Editor de Supabase, ejecuta:
   ```sql
   update profiles set role = 'admin' where id = (select id from auth.users where email = 'tu-correo@ejemplo.com');
   ```
3. Refresca la página — ahora verás el enlace "Admin" en la navegación.
