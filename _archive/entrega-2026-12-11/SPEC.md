# SPEC.md — Especificación Técnica y Funcional
**Proyecto:** La historia que Japón no debe ocultar  
**Tipo:** Plataforma web multilingüe de investigación histórica, documentación y memoria pública.  
**Autoría:** Proyecto independiente (sin nombre personal).  
**Idiomas soportados:** Español (`es`), Inglés (`en`), Chino Simplificado (`zh`), Coreano (`ko`), Japonés (`ja`).

---

## 1. Stack Tecnológico
- **Framework:** Next.js (App Router, SSG/ISR para rendimiento máximo y SEO multilingüe).
- **Lenguaje:** TypeScript (strict mode).
- **Estilos:** Tailwind CSS.
- **Contenido:** MDX local (`next-mdx-remote` o `@next/mdx` + `gray-matter` + `rehype`/`remark` plugins para notas al pie y tablas).
- **Internacionalización (`i18n`):** Enrutamiento basado en subrutas (`/es`, `/en`, `/zh`, `/ko`, `/ja`) con diccionarios JSON para la UI y carpetas separadas para el contenido MDX.
- **Despliegue:** Vercel (CI/CD automático desde GitHub).

---

## 2. Arquitectura de Carpetas Propuesta

```text
/
├── content/
│   ├── es/                  # Artículos MDX en español
│   │   ├── historia-cultural/
│   │   ├── colonialismo/
│   │   ├── nankin/
│   │   ├── unidad-731/
│   │   ├── mujeres-de-consuelo/
│   │   ├── historia-y-educacion/
│   │   └── japon-contemporaneo/
│   ├── en/                  # Réplica exacta de estructura por idioma
│   ├── zh/
│   ├── ko/
│   ├── ja/
│   └── data/
│       └── bibliografia.json # Base estructurada de fuentes y archivos (para /biblioteca)
├── src/
│   ├── app/
│   │   └── [lang]/
│   │       ├── layout.tsx
│   │       ├── page.tsx                 # 1. Inicio (Manifiesto + Destacados)
│   │       ├── [categoria]/
│   │       │   ├── page.tsx             # Índice de eje temático
│   │       │   └── [slug]/page.tsx      # Vista de artículo histórico
│   │       └── biblioteca/
│   │           └── page.tsx             # 9. Directorio filtrable de fuentes y metodología
│   ├── components/
│   │   ├── layout/          # Header, LanguageSwitcher, Footer, Navigation
│   │   ├── mdx/             # Componentes custom incrustables en los textos
│   │   └── ui/              # Badges de estado, filtros, modales
│   ├── dictionaries/        # Textos de interfaz (es.json, en.json, zh.json, ko.json, ja.json)
│   └── lib/
│       ├── mdx.ts           # Lectura, parseo de frontmatter y validación de esquemas
│       └── i18n.ts          # Configuración de locales y fallbacks
├── SPEC.md
└── DESIGN.md