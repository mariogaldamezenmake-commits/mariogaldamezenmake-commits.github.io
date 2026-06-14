import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // URL pública actual: GitHub Pages en repo usuario.github.io → sirve en raíz
  // (base '/'), así los enlaces absolutos /receta, /recetas, /chopper funcionan.
  // Cuando haya dominio propio: cambiar a 'https://kitchenbangerzz.com',
  // actualizar public/robots.txt y añadir public/CNAME con el dominio.
  site: 'https://mariogaldamezenmake-commits.github.io',
  vite: {
    plugins: [tailwindcss()]
  }
});
