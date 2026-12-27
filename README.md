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

## Repos movidos a la organización Tinto-y-Codigo (2026-12-17)

Estos repos pasaron a `github.com/Tinto-y-Codigo`, así que su página ahora está en
`tinto-y-codigo.github.io/<repo>/`. El `404.html` reenvía `bayronlondonoc.github.io/<repo>/…` allá
(lista `movidos`). Los nombres viejos de la tabla de arriba también van directo a la organización.

`tinto-y-codigo`, `hotel-mint-medellin`, `hotel-el-nido-acacias`, `glamping-trekker`, `hotel-azulado`,
`hotel-tres-altares`, `hotel-portal-central`, `hotel-eden-parque-del-cafe`, `hotel-moet-medellin`,
`rios-de-agua-living`, `cafe-conexion`, `propuesta-biclak-inmobiliaria`, `propuesta-canal-unico`,
`propuesta-tomas-marulanda`, `barber-saas`, `olive-spa-rediseno`, `propuesta-skin-celle`,
`jhoana-osorio-arquitecta`.

Sin página (privados, también movidos): `cafe-conexion-web`, `hero-cafe-conexion`, `veta-rediseno`,
`canal-unico`, `spa-medellin`.

`madame-web` estuvo unas horas como `senorita-y-web` el 2026-12-17 y volvió a `madame-web`: `/senorita-y-web/…` va a `/madame-web/…`.

## `cafe-conexion/`: borra la carta vieja de los teléfonos (2026-12-27)

La carta de Café Conexión vivía en `bayronlondonoc.github.io/cafe-conexion/menu/` y guardaba una
copia en el teléfono de quien la abría (un service worker). Desde la mudanza esa dirección no
existe, así que la copia vieja se quedaba para siempre. `cafe-conexion/menu/sw.js` y
`cafe-conexion/menu-vereda/sw.js` la reemplazan: borran lo guardado, se dan de baja y recargan, y
el `404.html` reenvía a la dirección nueva. **No borrarlos**, ni aunque la página se vuelva a
encender: no estorban al reenvío (es la única ruta de `cafe-conexion/` que atiende este repo).
