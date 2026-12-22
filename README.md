# Landing de Placet (v1.0)

Sitio estático: HTML, CSS y un script mínimo. Sin build, sin dependencias y sin servicios externos. La fuente Inter va empaquetada en `fonts/`.

## Ver el sitio
Abre `index.html` con doble clic, o desde una terminal: `python3 -m http.server 8080` y entra a http://localhost:8080.

## Cambiar lo provisorio
Todo en `config.js`:
- `nombre`: hoy «Placet» (provisorio). Se cambia aquí y se refleja en todo el sitio.
- `contactoCorreo`: hoy `null`, y el sitio muestra «Escríbenos a [por definir]» marcado como provisorio. Al poner un correo, el botón pasa a ser un enlace de correo.

## Publicar
Es una carpeta estática: sirve en Netlify, Vercel, Cloudflare Pages o GitHub Pages apuntando a la raíz de este repositorio, sin comando de build.

## Diseño
Toda la paleta (azul marino + grafito) está en las variables de `:root` de `styles.css`. Las animaciones respetan `prefers-reduced-motion`.

## Pendiente antes de hacerlo público
- Definir el correo de contacto y el nombre definitivo.
- Que un abogado valide las citas normativas que aparecen en las maquetas del motor de permisos.
- La promesa «reduce el tiempo de tramitación» aún no está medida con un cliente.
