# 🦊 Babymetal Radio — Página Oficial

Sitio web moderno para **Babymetal Radio**, listo para publicar en **GitHub Pages**.

## Características

- 🔴 Reproductor en vivo con stream de Zeno.fm
- 📱 Diseño responsive (móvil, tablet y desktop)
- 🎨 Tema oscuro estilo Kawaii Metal (negro + rojo)
- 👥 Sección de locutores
- 📅 Programación
- 🌐 Enlaces a directorios de radio y redes sociales
- ⚡ HTML + CSS + JS puro (sin dependencias de build)

## Cómo publicarlo en GitHub Pages

### 1. Crea un repositorio en GitHub

1. Entra a [github.com](https://github.com) e inicia sesión
2. Haz clic en **New repository**
3. Nombre recomendado: `babymetal-radio` (o `tuusuario.github.io` si quieres el dominio principal)
4. Déjalo **público**
5. **No** marques "Add a README" (ya lo tenemos)
6. Crea el repositorio

### 2. Sube los archivos

**Opción A — Desde la web de GitHub (más fácil):**

1. Entra al repositorio vacío
2. Haz clic en **uploading an existing file**
3. Arrastra **todos** los archivos y carpetas de esta carpeta (`index.html`, `css/`, `js/`, `README.md`)
4. Escribe un mensaje de commit (ej: "Primera versión del sitio")
5. Haz clic en **Commit changes**

**Opción B — Con Git (terminal):**

```bash
git clone https://github.com/TU-USUARIO/babymetal-radio.git
cd babymetal-radio
# Copia aquí todos los archivos de esta carpeta
git add .
git commit -m "Primera versión del sitio Babymetal Radio"
git push origin main
```

### 3. Activa GitHub Pages

1. En el repositorio ve a **Settings** → **Pages**
2. En **Source** elige **Deploy from a branch**
3. Branch: `main` (o `master`) y carpeta `/ (root)`
4. Guarda
5. Espera 1–2 minutos

Tu página estará en:

```
https://TU-USUARIO.github.io/babymetal-radio/
```

(Si el repo se llama `tuusuario.github.io`, estará en `https://tuusuario.github.io/`)

## Personalización rápida

| Qué quieres cambiar | Archivo | Dónde |
|---------------------|---------|-------|
| Stream URL | `index.html` | Busca `stream.zeno.fm` |
| Nombre / slogan | `index.html` | Sección hero |
| Locutores | `index.html` | Sección `#locutores` |
| Programación | `index.html` | Sección `#programacion` |
| Email / WhatsApp | `index.html` | Sección `#contacto` |
| Colores | `css/style.css` | Variables al inicio (`:root`) |

## Stream actual

```
https://stream.zeno.fm/fvqayaa0k2zuv
```

Si cambias de proveedor de streaming, solo actualiza esa URL en el `<audio>` de `index.html`.

## Notas

- Esta es una radio de fans no oficial.
- Babymetal y sus marcas pertenecen a sus respectivos dueños.
- El diseño es original y no copia el layout de Weebly.

---

**Babymetal Radio | Siempre a tu lado** 🦊
