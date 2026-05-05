# 🎮 Pokédex Kanto — Gen I

> Pokédex interactiva de la Primera Generación construida con HTML, CSS y JavaScript puro. Sin frameworks, sin dependencias, sin build step.

![GitHub Pages](https://img.shields.io/badge/deploy-GitHub%20Pages-blue?logo=github)
![Gen I](https://img.shields.io/badge/Pokémon-Gen%20I%20%E2%80%94%20151-red)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 🚀 Demo

👉 [Ver en vivo](https://TU_USUARIO.github.io/TU_REPO/)

---

## ✨ Funcionalidades

- 📱 Diseño mobile-first optimizado
- 🔍 Búsqueda por nombre o número de Pokédex
- 🏷️ Filtro por tipo con iconos SVG oficiales
- 🎨 Tarjetas con gradiente dual-tipo
- 📊 Modal de detalle con stats, altura, peso y GIF animado (Gen V)
- ⚔️ Sistema de Equipo hasta 6 Pokémon
- 🎒 Pantalla "Mi Equipo" con 36 objetos equipables de batalla
- 🖱️ Drag & drop de objetos a Pokémon
- 💾 Persistencia de equipo y objetos en `localStorage`
- 🎬 Pantalla de carga animada

---

## 📁 Estructura

```
pokedex-kanto/
├── index.html          # Entrada principal
├── css/
│   └── main.css        # Estilos completos
├── js/
│   ├── config.js       # Constantes: tipos, colores, stats
│   └── app.js          # Lógica: filtros, modal, equipo, objetos
├── data/
│   └── pokemon.js      # Datos embebidos de los 151 Pokémon
├── .gitignore
└── README.md
```

---

## 🛠️ Instalación local

```bash
git clone https://github.com/TU_USUARIO/TU_REPO.git
cd TU_REPO
# Abre index.html en tu navegador
open index.html
```

No requiere `npm install`, servidor ni build. Funciona directamente.

---

## 🌐 Deploy en GitHub Pages

1. Sube el repositorio a GitHub
2. Ve a **Settings → Pages**
3. En **Source** selecciona `Deploy from a branch`
4. Selecciona la rama `main` y la carpeta `/ (root)`
5. Guarda — en unos minutos estará disponible en `https://TU_USUARIO.github.io/TU_REPO/`

---

## 📦 Fuentes de datos

| Recurso | Fuente |
|---|---|
| Datos Pokémon | Embebidos (extraídos de [PokéAPI](https://pokeapi.co)) |
| Sprites pixel art | [PokeAPI GitHub](https://github.com/PokeAPI/sprites) |
| GIFs animados | PokeAPI sprites Gen V BW |
| Iconos de tipo | [duiker101/pokemon-type-svg-icons](https://github.com/duiker101/pokemon-type-svg-icons) |
| Fuentes | Google Fonts (Press Start 2P + Exo 2) |

---

## 📄 Licencia

MIT — libre para usar, modificar y distribuir.
