# bayronlondonoc.github.io

Sitio de usuario de GitHub Pages que **solo sirve para no romper links viejos**.

GitHub Pages no redirige cuando se renombra un repositorio. Cuando una dirección como
`bayronlondonoc.github.io/<nombre-viejo>/...` ya no existe, GitHub muestra el `404.html`
de este repositorio, que reenvía a `bayronlondonoc.github.io/<nombre-nuevo>/...`
(con la misma subpágina, `?…` y `#…`).

| Nombre viejo | Nombre nuevo | Fecha |
|---|---|---|
| `propuesta-hotel-azulado` | `hotel-azulado` | 2026-12-17 |
| `propuesta-trekker-glamping` | `glamping-trekker` | 2026-12-17 |
| `propuesta-el-nido-acacias` | `hotel-el-nido-acacias` | 2026-12-17 |
| `mint-medellin` | `hotel-mint-medellin` | 2026-12-17 |

Al renombrar otro repositorio con GitHub Pages, agrega la pareja en `renombrados` dentro de
`404.html` y una fila en esta tabla.

También cubre repositorios borrados:

| Ruta vieja | Va a |
|---|---|
| `websites-examples/<proyecto>/…` | `/<proyecto>/…` (hotel-eden-parque-del-cafe, hotel-portal-central, hotel-tres-altares, pos-restaurantes) |
| `websites-examples/` | Lista de las propuestas |
| `invita/…` | `https://detalles-iota.vercel.app/…` (repo privado `detalles`), conservando la clave del `#` |

Mientras un repositorio viejo exista con GitHub Pages, sus rutas las atiende él y estas reglas no se usan.
