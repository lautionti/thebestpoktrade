# 🚀 Cómo publicar TheBestPokTrade en internet

## Estructura de archivos
```
thebestpoktrade/
├── index.html          ← SEO completo (meta tags, Open Graph, Schema.org)
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx        ← Entry point de React
│   └── App.jsx         ← Tu aplicación completa
└── public/
    ├── robots.txt      ← Para que Google la indexe
    ├── sitemap.xml     ← Mapa del sitio para buscadores
    ├── site.webmanifest ← Para instalar como app en el celu
    └── favicon.svg     ← Ícono de la app
```

---

## OPCIÓN 1: Vercel (recomendado, gratis, más fácil)

### Paso 1 — Crear cuenta
1. Andá a **vercel.com**
2. Hacé click en "Sign Up" → "Continue with GitHub"
3. Creá una cuenta de GitHub si no tenés

### Paso 2 — Subir el código a GitHub
1. Andá a **github.com** → "New repository"
2. Nombre: `thebestpoktrade`
3. Público → "Create repository"
4. Subí todos los archivos de esta carpeta

### Paso 3 — Conectar con Vercel
1. En Vercel → "Add New Project"
2. Importá tu repo de GitHub `thebestpoktrade`
3. Framework: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. → "Deploy" ✅

### Resultado
Tu app va a estar en: `https://thebestpoktrade.vercel.app`

---

## OPCIÓN 2: Netlify (también gratis)

1. Andá a **netlify.com** → "Add new site"
2. "Import from Git" → conectá GitHub
3. Build command: `npm run build`
4. Publish directory: `dist`
5. → "Deploy site" ✅

URL: `https://thebestpoktrade.netlify.app`

---

## PASO 4: Dominio propio (opcional, ~$10/año)

Para tener **thebestpoktrade.com** en lugar de .vercel.app:

1. Comprá el dominio en **namecheap.com** o **godaddy.com**
   - Buscá: `thebestpoktrade.com` (~$10-15/año)
2. En Vercel → tu proyecto → "Domains" → "Add domain"
3. Ingresá `thebestpoktrade.com`
4. Seguí las instrucciones para apuntar el DNS

---

## PASO 5: Aparecer en Google 🔍

Una vez que la app esté publicada:

### Google Search Console
1. Andá a **search.google.com/search-console**
2. "Add property" → ingresá tu URL
3. Verificá que sos el dueño (Vercel/Netlify te dan un archivo de verificación)
4. Andá a "Sitemaps" → ingresá `https://tudominio.com/sitemap.xml`
5. Google empieza a indexarla en **24-72 horas**

### Bing / Yahoo / DuckDuckGo
1. Andá a **bing.com/webmasters**
2. Agregá tu sitio igual que Google
3. DuckDuckGo indexa automáticamente desde Bing

### Safari
Safari usa Google o DuckDuckGo como motor de búsqueda, así que si aparecés en Google, aparecés en Safari automáticamente.

---

## Lo que ya tiene tu app para SEO

✅ **Title tag** optimizado con palabras clave  
✅ **Meta description** descriptiva  
✅ **Keywords** relevantes (pokemon tcg, cartas, intercambio...)  
✅ **Open Graph** → se ve bien al compartir en WhatsApp/Discord  
✅ **Twitter Card** → se ve bien en X/Twitter  
✅ **Schema.org** → datos estructurados que Google entiende mejor  
✅ **robots.txt** → le dice a Google que indexe todo  
✅ **sitemap.xml** → mapa del sitio para los buscadores  
✅ **PWA manifest** → se puede instalar como app en el celu  
✅ **Favicon** personalizado  
✅ **Loading screen** → buena experiencia de usuario (mejora el SEO)  

---

## Tiempo estimado para aparecer en Google

| Acción | Tiempo |
|--------|--------|
| Publicar en Vercel | 2 minutos |
| Google Search Console | 5 minutos de setup |
| Primera indexación | 24-72 horas |
| Aparecer en búsquedas | 1-4 semanas |
| Buena posición | Depende del contenido y links |

---

## Tips para mejor posición en Google

1. **Compartí el link** en grupos de Pokémon TCG en Facebook, Reddit, Discord
2. **Publicá en redes sociales** con hashtags: #PokemonTCG #CartasPokemon #Trading
3. **Pedile a amigos** que compartan el link (más links = mejor posición)
4. Considerá agregar una **página de blog** con artículos sobre cartas Pokémon

---

*Generado por TheBestPokTrade — 2025*
