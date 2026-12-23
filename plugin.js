// desde AnimeAV1, MonosChinos y LataAnime, con extractores para todos sus servidores.
// Repositorio: https://github.com/Susejing/AniJing
// v0.9.50 «LA PUERTA DIRECTA»: el primer log real de EAS con la 0.9.49
// (16:06-16:08) sentenció tres cosas: los EPISODIOS sirven (8/8,
// 27/27, la ficha declara y la lista se genera) pero el RESOLVE no,
// porque la puerta del listado /ajax/v2/episode/list?id= responde
// 404 en el EAS real — la escuela Aniwatch del embudo 0.9.48 no vive
// aquí — y tras las dos capturas de 20 s sin nada jugable el error
// gritaba «ningún servidor ()». Además, el reintento de la ficha eas
// rebotó DENTRO del descanso del dique (16:07:44-48: tope a las
// :43, reintento a los 1,5 s, «no entregó la serie»... y 13 s
// después EAS servía 27/27). Cuatro remiendos:
// (1) LA PUERTA DIRECTA: si el listado no abre (404), el embudo
//     prueba servers?episodeId=<id de la página> DIRECTO — si el id
//     que la página declara es el del EPISODIO (y no el de la serie),
//     la puerta de servers de siempre abre con él, una sola
//     petición decide y el Registro la nombra.
// (2) PAUSA DIQUE en los reintentos de ficha (eas/jl/ayt): el
//     segundo intento espera lo suyo o el resto del descanso del
//     tope, lo que sea más largo; y si la ficha sigue sin llegar
//     CON el tope activo, el mensaje dice ESA verdad (el de las
//     pantallas) en vez de culpar al sitio.
// (3) EL ERROR CON DNI: servers vacío ya no miente «ningún servidor
//     abrió» — dice que la página no declaró servidores y la captura
//     tampoco vio video.
// (4) CENSO V3 del episodio: iframes aunque vengan SIN src (los
//     perezosos se arman por JS), data-* con olor a player y la
//     rebanada del contexto del primer id — para sentenciar la
//     próxima puerta si la directa tampoco abre.
// v0.9.49 «EL DIQUE DEL TOPE»: el log de las 15:39-15:48 tras publicar
// la 0.9.48 no mostraba fuentes muertas sino un BOUCLE: Kino rechazaba
// con «too many requests in one call (at most 60)» y el plugin, cada
// 8 s, volvía a apuñalar el mismo contador — 9 minutos de saturación
// auto-sostenida en la que jl (2 fetches), jara (4 bases por fila) y
// eas rebotaban SIN haber tocado sus sitios. Cada actualización vacía
// las bodegas de portadas y todo se pidió en frío a la vez, pero la
// reacción agravó la causa. Tres remiendos:
// (1) EL DIQUE ESCALONADO: la pausa tras el tope ya no es fija de 8 s:
//     si el tope vuelve a sonar en menos de un minuto, el descanso
//     dobla (8→16→32… hasta 60 s) y el contador de Kino por fin
//     drena. El Registro lo nombra: «descanso N s».
// (2) LA RONDA QUIETA: jaraTraerRonda ya no re-sondea las 4 bases ni
//     reabre la ronda cuando el rebote es del tope o de nuestra
//     propia pausa — el rebote se devuelve tal cual (antes: 4 bases
//     × 5 filas = 20 apuñales por armado).
// (3) LA PANTALLA HONESTA: si una portada queda vacía CON el tope
//     activo, ya no se muestra «esta fuente no trajo nada»: se lanza
//     'unavailable' con el mensaje del tope («espera un minuto y
//     vuelve a probar») y el botón Reintentar sigue ahí; el texto
//     del errorState muestra la verdad del fallo, no la genérica
//     que culpaba a la red.
// v0.9.48 «EL EMBUDO DE LAS PUERTAS»: el chequeo de la 0.9.47 dejó el
// diagnóstico fino y el usuario mandó la segunda tanda de capturas + un
// log que sentenció las dos enfermedades que quedaban:
// (1) EAS «EL EPISODIO MUDO»: la página del episodio (75 mil letras)
//     NO declara NI data-epid NI iframes NI /ajax/, y el navegador
//     oculto tampoco vio nada reproducible en 40 s — pero la puerta
//     AJAX de su escuela Aniwatch sigue viva: el LISTADO de la serie
//     (/ajax/v2/episode/list?id=<serie>) nombra nuestra serie y el
//     ancla de NUESTRO capítulo lleva su data-id; con ese id, la
//     puerta de siempre /ajax/v2/episode/servers abre. Ahora el
//     resolve, si la página no declara servidores, baja por el
//     listado del maestro; y si tampoco, censo v2 con el <title> de
//     la página, las marcas de player (jwplayer/videojs/m3u8/…) y los
//     ids candidatos. Además el fetch de la ficha de episodios()
//     gana su segundo intento (los tres «no entregó la serie» del
//     log eran tropiezos transitorios sin retry).
// (2) JARA «LAS PORTADAS DEL MURO»: las tarjetas de AnimeJara van
//     por el titleRail nativo, que NO manda Referer, y
//     hj.animejara.com las rechaza en blanco (403, la sonda del
//     vitral lo sabía). Los rieles pintados a mano con headers ya
//     existían para IvAnime: ahora jara también los usa, con SU
//     Referer de familia (la base ganadora de la ronda), y las
//     portadas del SITIO se ven sin depender de que AniList esté de
//     buen humor. El pintor además aprende que «-audio» es un
//     idioma, no parte del título.
// v0.9.47 «EL CHEQUEO DE SALUD»: el usuario reportó las cuatro fuentes
// problemáticas con su log — jl, ayt, eas y jara — y pidió una revisión
// profunda de TODO el plugin. El diagnóstico del log sentenció tres
// enfermedades distintas y una verdad incómoda:
// (1) JL «AÚN NO EMITE»: la serie probada (Kizuguchi to Houtai) se
//     estrena el 10 de enero de 2027: Anime-JL tiene la ficha anunciada
//     con la lista de episodios VACÍA, y el plugin gritaba «no se
//     pudieron leer los capítulos» en vez de decir la verdad. Ahora:
//     segundo intento con pausa en el fetch de la ficha (el 6243 del
//     log fue un tropiezo transitorio), puerta nueva /api/episodes?id=
//     en dominio propio (la hermana hentaijl usa ese patrón), censo
//     v6 con TODOS los endpoints getJSON/fetch/ajax de la ficha, y el
//     mensaje honesto: «Anime-JL aún no tiene capítulos de esta
//     serie» cuando la ficha cargó bien y no hay nada.
// (2) AYT «EL SEGUNDO ALIENTO»: aytFichaDe hacía UN solo intento de
//     /tv/<slug> y uno de /pelicula/<slug>/; un 403 pasajero mataba la
//     ficha entera (el 4575 del log). Ahora reintenta con pausa corta
//     y prueba la variante con barra final /tv/<slug>/.
// (3) EAS «LA CAPTURA REBELDE»: el navegador oculto canceló la
//     captura al primer intento (timeout a los 20 s) y no había
//     segunda. Ahora, si la PRIMERA capture LANZA (timeout, no
//     «navegador no disponible») y queda presupuesto, UNA re-captura
//     con captureAll antes de rendirse; y si el episodio no declara
//     servidores, censo del HTML (data-epid, iframes, ajax) para
//     sentenciar la próxima puerta.
// (4) JARA «EL PINTOR SIN VENENO»: AniList degraded manda 429 a
//     ratos; el pintor los contaba como fallos de alias y a la
//     segunda cacheaba «-» ETERNO en slugs que no eran misses
//     reales. Ahora el 429 se reconoce: NO envenena la caché, el
//     pintor descansa 5 minutos (pausa propia, no el tope de Kino)
//     y a la vuelta reintenta lo mismo.
// v0.9.46 «EL CARTEL DE VERDAD»: la 0.9.45 fue tímida — el usuario la
// probó en NekoStream y no vio nada de la vitrina (los destacados solo
// armaban en «Todas»/«av1», el mosaico pedía géneros que nks no tiene,
// la cinta solo vivía en «Todas», y el campo de búsqueda con su Row de
// botones seguía arriba, nada que ver con la referencia de TeleLatino).
// Esta ronda cambia la CARA entera del Inicio, SIN tocar la capa de
// datos (olas, bodega, tope de 55 KB intactos):
// (1) APPBAR DE VERDAD (apiVersion 19, base 20 ✓): mergeWithKinoBar
//     dense — el título «AniJing» fundido en la barra de Kino, la X
//     que cierra a la izquierda y a la derecha LUPA (go.searchScreen:
//     Kino abre SU pantalla de búsqueda) y TUNE (el selector de
//     fuentes de siempre, evento «fuentes»). La Row «Buscar / Elegir
//     fuente» y el TextField ajq SE RETIRAN del cuerpo (los eventos
//     siguen atendidos por compatibilidad).
// (2) TABBAR DE MUNDOS ARRIBA (TabBar del contrato): Inicio | Anime |
//     Donghua | Explorar. Anime = el catálogo completo de AnimeAV1
//     ('av1-catalogo'), Donghua = la lista de MundoDonghua
//     ('md-todas'), en titleGrid nativo paginado (onEndReached
//     «mundoMas», SIN scroll alrededor: el patrón gridPage de
//     TeleLatino — un titleGrid que pagina dentro de un scroll lo
//     dibuja plano y el D-pad nunca pide más), compactador SLIM de
//     ~100 B por tarjeta, página de 40, tope de 120 por el tope de
//     estado, error honesto con Reintentar.
// (3) HÉROE SIEMPRE: los destacados de AnimeAV1 se arman para TODA
//     fuente (antes solo «Todas»/«av1») y la bodega vieja se remienda
//     al vuelo si no trae lista; elegirFuente/fuente ahora viajan con
//     su array de heroes (antes solo el hero solitario).
// (4) CINTA DE FUENTES SIEMPRE: en «Todas» mosaico de géneros + cinta
//     (donde haya géneros), y en las fuentes sin géneros (nks, mc...)
//     la cinta sola — nunca más una pantalla sin arte de navegación.
// (5) EXPLORAR: todos los géneros de av1 en mosaico y al tocar uno su
//     catálogo en grid de UNA página (el patrón filterPage), con su
//     «← Géneros» para volver.
// Emisión y Noticias quedan igual (NavigationBar de abajo); la TabBar
// de mundos solo vive en Inicio.
// v0.9.45 «LA CARA NUEVA DE LA VITRINA»: el Inicio se viste de cine —
// el patrón de la pantalla de TeleLatino (xuper-plugin/kino-plugin-
// telelatino) pintado al estilo de la casa, SIN tocar la capa de
// datos (cargarPantalla, olas, bodega y tope de 55 KB intactos):
// (1) LA VITRINA GIRA SOLA: los destacados suben a un PageView de
//     heroCards con autoPlayMs 7 s — cada uno con «Ver ahora»
//     (go.play: Kino abre la serie y arranca el episodio) y
//     «Detalles» (la ficha de siempre). Los swipes nativos jubilan
//     a heroAvanza/heroRetrocede (siguen atendidos por compatibilidad)
//     y el contador «n de m» se retira: los puntos del PageView ya
//     lo dicen. Un héroe solitario pinta su heroCard suelto.
// (2) EL MOSAICO DE LA EXPLORA: los chips de género suben a un
//     GridView de 2 columnas (fichas por roles de color, etiqueta
//     bold, la activa con el realce de Kino) con «Todos» primero;
//     el mismo camino de siempre (generoChip, que ahora también lee
//     el arg de una ficha). En «Todas» el mosaico es la CINTA DE
//     FUENTES: fichas 160x96 con arte de fondo (el póster de la
//     primera tarjeta de cada fuente) y velo surface 0.6 — el paseo
//     del ejemplo «TV en vivo»; el toque es el evento «fuente» de
//     toda la vida.
// (3) EL TOP 10 DE LA CASA: el riel más surtido sube al podio —
//     número gigante (style hero, muted) asomado tras el póster 2:3
//     corrido 32 dp, el patrón del Top 10 de TeleLatino; la fila que
//     lo prestó NO se repite abajo (igual que su featured no viaja
//     en las filas). Solo con 3+ tarjetas con arte http; el género
//     activo lo apaga (su catálogo es una sola fila).
// Los encabezados de fuente de «Todas» pasan a h4 bold (la jerarquía
// del ejemplo), y TODO lo demás (sigues, olas, bodega, búsqueda,
// Emisión, Noticias, tema azul, reproductor, widget, catálogo SQLite)
// queda exactamente como estaba.
// v0.9.44 «LA PONDEROSA HERENCIA DEL SDK»: seis piezas del Kino nuevo
// (1.1.1, apiVersion hasta 42) entran de golpe, TODAS como enhancements
// (la base sigue en apiVersion 20, un Kino viejo ignora lo que no
// conoce y el plugin sigue igual):
// (1) ROL RESOLUTOR (34): provides «resolver» + proto_resolver_resolve —
//     AniJing abre páginas de hosters (Voe, MixDrop, Dood, MP4Upload,
//     Filemoon...) para OTROS plugins, y responde streams:[] de inmediato
//     (sin fetch) para las páginas que no conoce. Y a la inversa: cuando
//     NekoStream solo confiesa un embed, el stream viaja como {embed,
//     referer} y Kino le da la página a los resolutores instalados
//     (AniJing incluido) — la última viva después de agotar mp4/hls/directo.
// (2) TRAILER (40): export trailer(ref) — la ficha de AnimeAV1 trae un
//     campo «trailer» y la de NekoStream un «Ver tráiler»: si algún día
//     sirven un mp4/HLS en host propio se entrega; hoy solo tienen
//     YouTube (que Kino no acepta: no es host del plugin) → null, sin
//     botón y sin error.
// (3) WIDGET (35): export widget() — hasta 6 títulos del riel «Sigue
//     por aquí» para el widget de la pantalla de inicio del teléfono.
//     (go.episode de la campana NO entra: el contrato solo permite
//     apuntar a un capítulo de OTRO plugin que uno consume, no al
//     propio; el toque sigue abriendo la raíz de la pantalla.)
// (4) CATÁLOGO (13): capabilities catalog+storageLarge — kino.catalog
//     (SQLite de Kino, 100k ítems): el home indexa las tarjetas que
//     ve y la búsqueda consulta el catálogo local antes de rendirse.
// (5) HUECO DEL REPRODUCTOR (23/38): playerSlot+playerSlotAction — una
//     marca de texto (fuente y episodio) y un botón «Saltar intro» que
//     salta 85 s, solo en títulos PROPIOS, solo overlay (sin consentimiento).
// (6) DISPOSITIVOS (42): manifiesto «devices» phone/tv/desktop.
//     screen.web (41) queda propuesto como ronda aparte: es una
//     migración entera de la pantalla.
// v0.9.28 «LAS SEIS SILLAS + MODO TV»: la guía de Kino confiesa que solo
// deja 6 peticiones EN VUELO — el fan-out de traer() ahora hace fila
// ordenada de a 6; la pantalla «Todas» va por olas (1ª ola responde con
// campana de 8 s, la 2ª duerme 9 s y su cosecha suma a la bodega con
// pantallaSumaOla); y kino.device === 'tv' estrena Modo TV: primera ola
// de 3 fuentes, hasta 12 tarjetas por riel y avisos que hablan de mando.
// La VERSION interna vuelve a viajar con el manifiesto (la 0.9.27 quedó
// en 0.9.26 adentro).
// v0.9.20 «LA INTERFAZ DE BILIBILI»: la pantalla deja su AppBar (la barra nativa de
// Kino ya está y la nuestra quedaba repetida), gana pestañas abajo (Inicio / Fuentes)
// y el selector de fuente vive en su propia pestaña; la lupa y el selector pasan a
// botones del cuerpo. Lupa del AppBar = chip Buscar del cuerpo.
//
// Copyright (C) 2026 Susejing
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
// AniJing v0.3.0 «Todos los servidores» — anime puro para Kino.
// Fuentes: AnimeAV1 (animeav1.com, todo por su API interna __data.json),
// MonosChinos (monoschinos.st) y LataAnime (latanime.org). Reproducción:
// Zilla y enlaces directos de AnimeAV1 más extractores compartidos para
// Voe, MP4Upload, MixDrop, Uqload, YourUpload, StreamTape, UPNShare,
// Doodstream, Ok.ru, Hexload, SaveFiles, StreamWish y Filemoon, con el
// navegador oculto de Kino como respaldo («browser»: true). Los ref son
// «av1:<slug>» (serie), «av1:<slug>:<n>» (episodio), «av1:<slug>:<n>:<i>»
// (servidor del menú), y lo mismo con «mc:» y «lat:».
//
// HONESTO: los algoritmos de decodificación (el baile F7 de Voe, el packer
// de Dean Edwards, el AES de UPNShare, el pass_md5 de Doodstream) son
// reimplementaciones propias de patrones públicos de la comunidad Kino;
// no se copió código de otros plugins. Mega y Netu quedan fuera: van
// cifrados o piden captcha. Si un servidor cambia su baile, ese servidor
// falla con mensaje honesto y quedan los demás en el menú Servidor.

// AniJing v0.4.0 «La pantalla propia» — el Inicio deja de ser el genérico:
// una pantalla de canvas completa estilo MangaTrack, con su barrita única
// (flechita para salir, lupa para buscar y el selector de fuentes), un
// destacado que rota por día (el featured de AnimeAV1) y los rieles de Home
// con su «Ver más». El selector de fuentes (Todas / AnimeAV1 / MonosChinos /
// LataAnime) cambia el contenido al toque y su elección se recuerda. La
// pantalla salta al detalle y a la búsqueda de Kino con go (title, search,
// close), así que el catálogo queda intacto: búsqueda global, fichas,
// episodios, resolve y los 13 extractores de la 0.3.0. Además «Ver más»
// para la fila de Últimos episodios (ref av1-ultimos-eps) y para las tres
// filas de LataAnime (novedades, en latino y en castellano), que antes no
// lo llevaban. La pantalla pide apiVersion 19 por la barrita única
// (mergeWithKinoBar); el selector y el destacado viven en el estado de la
// pantalla (tope 64 KB: 12 títulos por riel, sin sinopsis).
//
// AniJing v0.5.0 «El Inicio ordenado» — «Todas» deja de ser un revoltijo:
// cada fuente ocupa su propia sección con un encabezado grande arriba
// (AnimeAV1, MonosChinos, LataAnime; tocar el nombre pasa a ver solo esa
// fuente) y debajo solo sus rieles, sin el sufijo «· Fuente» que doblaba
// el nombre. En «Todas», AnimeAV1 aporta su núcleo (Últimos episodios,
// Últimos agregados, Populares y Mejor puntuados): sus otras filas
// (Películas, Acción, Fantasía) viven en su sección propia, al tocar su
// nombre. Las secciones dan aire entre bloques y el scroll se lee por
// partes, como el Inicio de MangaTrack: destacado, secciones, y cada
// riel con su «Ver más».

// v0.6.0 «La cosecha» — cinco fuentes nuevas se suman al agregador:
// OtakusTV (directorio en /animes, pósters derivables del slug,
// reproductores Filemoon/Byse/MP4Upload), AnimeYT (buscador propio /?s=,
// catálogo /tv/ con películas, ok.ru y filemoon), EstrenosAnime (listados
// de últimos episodios, sub y latino; sin buscador de texto propio, se
// dice con honestidad), AnimeOnline (género /genero/ver-anime, fichas
// temporada/online, episodios /episodio/) e IvAnime (vive en .buzz,
// porque .com es descargas). Las dos con multiserver propio caen a la
// captura del navegador oculto cuando el HTML no alcanza. La pantalla
// propia crece a 9 fuentes en su menú y «Todas» respira: cada fuente
// aporta su núcleo, el resto vive en su sección.

// v0.6.1 «La compostura» — la 0.6.0 salió al teléfono y el teléfono mandó:
// cuatro reparaciones. OtakusTV: su página de episodio carga los players
// con JavaScript (opciones sin URLs legibles), así que ya no hay guard que
// impida la captura: el navegador oculto abre el player por defecto.
// AnimeYT: los pósters vienen en atributos perezosos (data-lazy-src…) y
// sus players se esconden tras un contenedor propio (mytsumi.com) que
// ahora se sondea: se carga y se cosechan los servidores de adentro.
// EstrenosAnime: en sus listados la imagen va antes del ancla; ahora se
// mira también hacia atrás. AnimeOnline: las tarjetas del directorio
// enlazan a /anime/<slug>/, camino que ahora se acepta (ficha, episodios
// y portada con respaldo en la home). IvAnime: mismo guard fuera. Nada
// de mentiras: si un episodio no abre, cae a la captura y si aún no,
// mensaje honesto.
// v0.6.2 «El juicio del anuncio» — la 0.6.1 en el teléfono enseñó tres
// cosas: la captura de OtakusTV pescó el VIDEO DEL ANUNCIO en vez del
// capítulo (la publicidad pre-roll se interpone), así que la captura
// ahora elige con cabeza — primero los manifiestos (m3u8/mpd), nada de
// URLs de anuncios, y si lo pescado no es un manifiesto, una SEGUNDA
// pasada más larga con captureAll que recoge también las peticiones
// (el capítulo llega cuando el anuncio termina). EstrenosAnime: los
// pósters de «Últimos episodios» siguen grises porque las insignias
// SUB/EP alejan la imagen del ancla: la ventana hacia atrás crece a
// 1500 y si el atributo no se reconoce, se caza cualquier URL de imagen
// con extensión (srcset y compañía). AnimeYT: la misma ventana hacia
// atrás en sus tarjetas. AnimeOnline: su puerta la guarda Cloudflare
// y a la petición del plugin le cierra la cara — ahora se detecta la
// revisión y se dice la verdad, con un botón «Pasar la revisión» en
// la pantalla de la fuente: una ventanita de navegador de verdad que
// la persona pasa una vez; la galleta de acceso y el disfraz del
// navegador que la ganó viajan desde entonces con cada petición, y el
// catálogo de la página cargada se lee del HTML que la ventanita
// entrega (Kino lo da renderizado, hasta 2 millones de caracteres).
// v0.6.3 «El juicio de los embeds» — la 0.6.2 en el teléfono dejó un
// solo gran problema: LOS VIDEOS NO REPRODUCEN en ninguna de las
// cuatro fuentes nuevas (los catálogos y los pósters ya funcionan).
// La captura del navegador oculto es inestable porque los players no
// arrancan solos: hay que TOCAR la opción. La cura no es esperar, es
// leer los EMBEDS que el HTML crudo sí trae — cada fuente con su
// camino propio, aprendido de los addons que ya los resuelven:
// OtakusTV guarda sus opciones en el select #ssel y cada una abre por
// /play-video?id=<value>, que responde un JSON con la URL del embed
// de verdad (filemoon, byse, doodstream…). EstrenosAnime esconde su
// multiserver en el iframe de div.player-frame; adentro cada opción
// abre con go_to_player('URL'). AnimeOnline es Dooplay: cada opción
// de ul#playeroptionsul (data-post, data-nume, data-type) pregunta
// al endpoint wp-json/dooplayer, cuyo embed_url puede ser un server
// directo o el multiserver saidochesto.top, que a su vez lista sus
// hosters por idioma. AnimeYT esconde sus players tras el contenedor
// mytsumi.com, que solo entrega botones data-player-url si se le pide
// con open=1 — por eso el sondeo de antes salía siempre vacío. Nuevo
// extractor WolfStream (su archivo anda en un script de sources), el
// iframe perezoso (data-src) también se lee, y la captura del
// navegador queda de pura red de seguridad con el Referer de cada
// fuente. Nada de milagros: si una puerta cambia, el mensaje sigue
// siendo honesto.
//
// v0.6.4 «El juicio de los embeds, segunda vista» — la 0.6.3 llegó al
// teléfono y el veredicto fue claro: los catálogos y los pósters ya
// funcionan, pero los videos seguían sin abrir — las puertas copiadas
// de los addons de referencia ya no son las puertas de hoy. Esta vez
// el diagnóstico se hizo con sondas de cabeceras de navegador de
// verdad contra el HTML crudo de cada fuente, y cada fuente contó su
// propia historia. OtakusTV ya no trae el select #ssel: las opciones
// del capítulo viajan en data-dwn, una lista de pares [etiqueta,
// enlace] (byse, doodstream, voe, mixdrop, mp4upload) que se cosecha
// tal cual, convirtiendo el enlace pelado de mp4upload a su forma
// embed-. EstrenosAnime se reconstruyó tipo Aniwatch: el episodio ya
// no trae el multiserver en un iframe — sus servidores se piden por
// AJAX (episode/servers → episode/sources) y el multiserver nuevo
// (multiserver.sbs) entrega cada opción CIFRADA (U2FsdGVkX1…), pero
// la clave no la esconde: su propia página trae un endpoint
// (embed/api/decrypt-stream) que devuelve el enlace en claro a quien
// se lo pregunte por POST; el plugin le pregunta y listo, sin AES en
// el cliente. AnimeYT tenía el contenedor mytsumi bien identificado
// desde la 0.6.3, pero la URL se cazaba con el ampersand numérico
// sin decodificar (&#038;) y el contenedor la rechazaba: ahora la
// URL viaja limpia. AnimeOnline reproducía pero enseñaba tarjetas
// grises: los enlaces del menú de la plantilla cumplen el mismo
// patrón que las tarjetas de verdad y llegan antes en el HTML, así
// que ganaban el dedupe — ahora un ancla sin imagen cerca no es
// tarjeta, es menú. Y el anuncio de wingsmob ya no puede colarse
// por la captura de respaldo.
//
// v0.6.5 «La cosecha fina» — la 0.6.4 llegó al teléfono y el balance
// fue bueno: ya se reproduce en casi todo, pero quedaron tres
// detalles finos y una petición de cosecha. Los pósters grises de
// EstrenosAnime e IvAnime tenían dos culpables: rutas RELATIVAS
// (/uploads/anime/… sin protocolo, que Kino no dibuja) y atributos
// src de relleno (no_poster.jpg, anime.png) que el plugin tomaba por
// póster de verdad — ahora las rutas se cosen con la base de su
// fuente y los rellenos se descartan. Los pósters grises de
// AnimeOnline tenían otro dueño: la mitad de sus carátulas vive en
// image.tmdb.org, un host que el manifiesto no conocía (ya lo
// conoce). Y el «se queda cargando» de AnimeYT era el botón Omega:
// un .mp4 de archive.org que contesta 403 intermitente — los
// directos de mytsumi ahora van al fondo del reparto y los
// extractores de verdad (Ok.ru, Filemoon) se prueban primero. La
// cosecha: cada fuente estrenó rieles nuevos (Películas y
// Actualizados en EstrenosAnime, En emisión/Audio Latino/Películas
// en AnimeOnline, Emisión/Directorio/Últimos en IvAnime) y como el
// estado de la pantalla tiene un tope de 64 KB, con muchas filas
// cada riel muestra 8 tarjetas en vez de 12.
//
// v0.6.6 «El remiendo» — la 0.6.5 nunca llegó a cargar en el
// teléfono: Kino compila el plugin como módulo y un módulo no permite
// declarar dos veces el mismo nombre — el absolutizar de las
// utilidades y su gemelo nuevo junto a los conversores se pisaban y
// Hermes lo dijo sin rodeos: «invalid redefinition of global
// identifier in module code». El banco no lo cazó porque new
// Function no es un módulo y perdona lo que un módulo no perdona.
// La cura es una sola declaración, la de siempre, que une todos los
// casos: protocolo relativo, absoluta, barra inicial contra el origen
// de la base y relativa contra su directorio. Nada más cambia: la
// cosecha fina queda como estaba, ahora sí cosida.
//
// v0.6.7 «La segunda vista» — el teléfono probó la cosecha y dos
// fuentes volvieron a toser. AnimeYT no abría ni un video: el
// remiendo de la 0.6.5 mandó los directos al fondo, tras los
// extractores, y en el teléfono Ok.ru y Filemoon fallan LENTO
// (la captura interna de Filemoon se toma sus ~25 segundos), así
// que el tiempo del resolve se agotaba antes de llegar al directo
// y la pantalla se quedaba cargando para siempre. El directo
// vuelve al FRENTE, pero ya no a ciegas: antes de entregarlo se
// le pide un Range de 2 bytes y si su 403 intermitente aparece,
// cae en segundos y el reparto sigue con los extractores. Y sus
// películas por fin existen: las fichas /pelicula/ traen sus
// obras con póster y su página de reproducción es la propia
// /<id>/anime/<slug>/, sin «-capitulo-N», con el player a bordo.
// AnimeOnline estrenó secciones pero con tos: la fila
// «Películas» salía vacía (sus tarjetas enlazan fichas
// /pelicula/ que el patrón no conocía), el «No se pudo abrir
// este episodio» se cura cayendo a la ficha de película cuando
// la página /episodio/ no existe, y los pósters siguen grises en
// el teléfono aunque las sondas los vean sanos en ww4 — se dejó
// un rastro en el log con la URL exacta que el sitio entrega,
// para mirar lo mismo que ve el teléfono. Y los http:// se suben
// a https:// en absolutizar: una imagen en claro la app la pinta
// gris.
//
// v0.6.8 «La mudanza» — la 0.6.7 reprodujo en AnimeYT pero
// AnimeOnline se quedó mudo: ni catálogo vivo ni episodios. La
// culpa no era del plugin sino del sitio: AnimeOnline SE MUDÓ
// de ww3 a ww4 — ww3.animeonline.ninja sirve ahora la página de
// aterrizaje de otro sitio y a cada camino del viejo responde
// sin catálogo, mientras que el AnimeOnline de verdad vive en
// ww4 (la ventanita lo probaba: sus portadas cargaban allí en
// color, y el catálogo del teléfono era el rescate de la
// ventanita — lo vivo nunca llegó). BASE_AON se muda a ww4 (el
// manifiesto ya lo conocía desde la 0.6.5) y la galleta
// cf_clearance ganada en la ventanita es de ww4: ahora casa
// con la base y el catálogo, las fichas, los episodios y el
// dooplay vuelven a contestar. Los pósters de ww4 siguen en
// manos del Cloudflare del sitio (la app los pide sin galleta
// y él la cierra); el rastro del log queda por si hace falta.

// v0.6.9 «El cambiazo» — AnimeOnline se despide: el sitio mudó dos
// veces en dos semanas (ww3, ww4), su Cloudflare cerró la puerta al
// catálogo y a los episodios, y las portadas grises nunca se curaron —
// de nada sirve una fuente que no funciona. En su lugar entran dos
// veteranas: AnimeJara (la de siempre, animejara.com, puerta
// henaojara2.com) con sus tarjetas de póster hj, sus temporadas en
// pestañas (los episodios se sintetizan como /episode/<slug>-1x2/) y
// su multiserver streamhj.top que lista filemoon, uqload, vidhide,
// voe, lulustream, streamtape y mp4upload con idiomas (japonés,
// latino, castellano); y VerAnime (veranime.ninja), un Dooplay de
// manual con pósters de tmdb, episodios /ver/<slug>-episodio-N/ y su
// player por el endpoint wp-json/dooplayer/v2 con multiserver
// darkanimes.com. La ventanita de la revisión de Cloudflare se
// retira con AnimeOnline: ninguna fuente viva la pide hoy.

// v0.6.10 «El 404 mentiroso» — AnimeJara sirve sus páginas de episodio
// con estado HTTP 404 y el contenido completo adentro: el catálogo y
// las fichas cargaban, pero el resolve moría al abrir cualquier
// capítulo porque nadie mira el cuerpo cuando el estado miente. Ahora
// la página del episodio y los embeds de streamhj se leen con
// cuerpoSiempre y se validan por contenido (un 404 de verdad no trae
// «const enlaces» ni «streamhj»). VerAnime, que en el teléfono no
// aparecía, gana respaldo: si su género de catálogo viene vacío o no
// responde, se prueba la home del sitio, y cada paso queda en el log
// con estado y tamaño para que la próxima captura diga la verdad.

// v0.6.11 «La lista completa» — el menú de fuentes de Kino corta en 8
// entradas y no se desplaza: con diez fuentes, VerAnime e IvAnime
// quedaban debajo del corte, invisibles (el teléfono lo confirmó con
// captura). El selector se dibuja ahora en el propio lienzo: una fila
// por fuente, tan larga como haga falta, y el botón de arriba lo abre
// y lo cierra. El catálogo de AnimeJara gana paginación (?page=N,
// aprendida de sonda) y su hoja deja de tragarse los «multi» de la
// página del episodio: eran landings de streamhj que la captura
// perseguía 20 segundos cada uno para no pescar nada — tres veces lo
// demostró el teléfono; fuera, que los embeds ya traen los hosters.
//
// v0.6.12 «La puerta del player» — el teléfono destapó dos fuentes
// rotas y un anuncio con suerte. VerAnime cargaba pero su API v2
// responde 200 con el cuerpo VACÍO: el embed de verdad sale del POST
// admin-ajax del tema (action doo_player_ajax), y su darkanimes.com es
// un multiserver-pro que cifra cada botón — base64 de la URL XORada
// con la pk que su propia API entrega en claro. Y cuando lo único que
// la captura pesca es publicidad (el wingsmob de siempre, 450×450),
// elegirMedia ya no cae al anuncio por descarte: fallo honesto. En
// IvAnime los capítulos viven en /ver/<epslug>-episodio-N con un
// epslug que NO es el de la serie; la ficha solo enseña el «Ver
// ahora» del primero, así que el total se averigua con búsqueda
// binaria sobre su 404 de verdad (de verdad: probado). Sus pósters
// de la home, grisísimos, estaban a más de 1500 letras del ancla:
// la ventana de la mirada hacia atrás crece a 3500 y el relleno
// anime.png no cuenta.
//
// v0.6.13 «El escaparate» — VerAnime cargaba y reproducía, pero su
// Inicio era una fila sola. Sus géneros viven en /genero/<slug>/ y
// la sonda los verificó uno a uno: accion (36 páginas), comedia (39),
// fantasia (40), aventura (32), drama (26) y romance (19), todos con
// paginación /genero/<slug>/page/N/ — la portada se llena con un riel
// por género y su «Ver más» pagina de verdad. Y el gris de IvAnime:
// las imágenes de los héroes de su home viajan TODAS JUNTAS al
// principio del HTML, a miles de letras de su ancla, así que ninguna
// ventana las alcanzaba; pero su URL lleva el slug de la serie
// (portada/<base>-portada-<numero>.jpg): el póster se busca por
// nombre, verificado contra el HTML real. Sus lecturas ganan tiempo
// (13 s) y bitácora con estado y tamaño, que el teléfono manda.
//
// v0.6.14 «La ventana ancha» — el teléfono dejó la lista: VerAnime ya
// reproduce y trae sus siete rieles; IvAnime es el que cojea. Sus
// tarjetas de /emision y /animes son anclas «card-wrap» con TODO
// dentro (div, imagen, insignias, título) y cierran a ~1600 letras
// del href: la ventana de 900 las dejaba fuera y las filas salían
// vacías. La ventana del ancla crece a 3000 y el riel de la home gana
// las series de sus listados (la home real trae 19 anclas). HONESTO:
// los pósters de IvAnime siguen grises POR DECISIÓN DEL SITIO: sus
// imágenes responden 403 a todo cliente que no sea un navegador
// (probado con y sin Referer, y también vía el proxy i0.wp.com, que
// también recibe 403) — las URLs que arma el plugin son las correctas
// y cargarán el día que el sitio suelte el bloqueo; títulos, fichas,
// capítulos y reproducción van de sobra. Y si /emision o /animes
// algún día sale vacía con el olor a Cloudflare en el log, es el
// reto del sitio, no del plugin: la bitácora lo cuenta.
//
// v0.6.15 «La imagen presentada» — el teléfono pidió el truco de
// MangaTrack para los pósters grises de IvAnime, y la sonda v35
// encontró la llave: sus imágenes responden 403 al desnudo pero 200
// CON PRESENTACIÓN (el Referer del propio sitio más un UA de
// navegador; el UA solo no basta) — el mismo muro de Mangas.in y
// ManhwaWeb que la casa ya venció en su día. Kino pide los pósters
// del catálogo sin Referer y por eso salían grises; la cura es la
// capability «imageSource» (apiVersion 13): los items de IvAnime
// llevan su póster como {source:'plugin', handle:<la URL>} y Kino
// le pide los bytes al plugin, que baja la imagen con presentación
// y se la sirve en base64; Kino la cachea por handle (la misma
// imagen no se baja dos veces). El espejo .top no comparte assets
// (404) y el proxy wsrv tampoco pasa (400): la única puerta es
// presentarse como el propio sitio. HONESTO: la primera vez que
// aparece una fila sus pósters tardan un segundo en llenarse (Kino
// los pide en serie), y si el sitio vuelve a cerrar la llave el
// placeholder gris vuelve sin romper nada; en biblioteca e
// historial la referencia se guarda tal cual (un título guardado en
// otro dispositivo muestra el placeholder y ya).
//
// v0.6.16 «La imagen confesante» — la 0.6.15 llegó al teléfono, los
// rieles de IvAnime llenaron y la reproducción siguió fina, pero
// los pósters siguieron grises… y el log no dijo NI UNA línea de
// imágenes: nadie contaba la verdad. Esta versión convierte el
// export image en un testigo: cada póster que Kino pide se anota
// en la bitácora — servido con sus KB y su mime, o el porqué
// honesto de su fallo: si el muro no cedió (con su status), si
// llegó HTML en vez de imagen, o si pesa más del tope de 256 KB
// que Kino acepta por póster. Así el próximo log del teléfono
// señala al culpable entre los tres sospechosos: un Kino que
// nunca llama (cero líneas de póster en el log), un muro que no
// cede ante la red del teléfono (líneas con status 403), o unas
// portadas demasiado grandes (líneas de tope rebasado). El corte
// además es limpio: maxBytes (apiVersion 14) detiene la descarga
// en el tope en vez de bajar entera una imagen que Kino rechazaría
// igual, y las fichas y capítulos siguen intactos pase lo que
// pase.

//
// v0.6.17 «La ventanilla del lienzo» — el teléfono confesó en la
// 0.6.16: Kino SÍ pide los pósters, el muro SÍ cede ante su red
// (ni un 403), y las pantallas nativas de Kino (secciones, fichas,
// búsqueda) pintan. Quedaban dos grises con dueño. UNO: el INICIO
// — el lienzo no habla con el imageSource; sus rieles titleRail
// reciben las referencias de póster y este Kino las pinta grises
// (el log lo probó: los mismos handles ya servidos y cacheados en
// las secciones seguían grises en el Inicio). La cura es la
// ventanilla que MangaTrack usa desde siempre: los rieles de
// IvAnime se dibujan a mano — cada tarjeta es un nodo Image que
// lleva SU PROPIA presentación (Referer + User-Agent, los
// «headers» del Image del lienzo, Kino 0.9.83+) dentro de un
// scroll horizontal, con su «Ver más» y su tap a la ficha; las
// demás fuentes siguen con su titleRail nativo, que nunca falló.
// DOS: las PORTADAS grandes (333-374 KB) que rebasan el tope de
// 256 KB de Kino — con su mensajito rojo por cada negativa — y
// las que ya ni existen (404). El propio sitio regaló el
// respaldo: cada portada vive también en su versión pulgar, con
// el MISMO número en el nombre y cuatro veces más chica (sonda
// v37: verificada en los tres pósters que el teléfono rechazó —
// y los pulgares de las portadas 404 también viven). Cuando una
// portada no cabe o ni existe, se prueba su pulgar derivado y se
// sirve ese; solo si el pulgar tampoco existe, el placeholder
// honesto. Y honesto de nuevo: si el Kino es anterior a 0.9.83,
// los headers del lienzo se ignoran y las tarjetas pintan sus
// imágenes sin presentación (grises otra vez, sin romper nada);
// un riel recién abierto tarda unos segundos en llenarse. Y de
// paso, una astilla vieja de la 0.6.1 que nadie había visto
// porque los rieles no pasan por ahí: los resultados de BÚSQUEDA
// de IvAnime llevaban su ref con doble dos puntos (un slice de
// menos al re-etiquetar las tarjetas que casan con el patrón de
// AnimeYT) y al abrirlos partirRef los botaba; ya cosen como
// cualquier otra ref de la casa.

// v0.6.18 «El póster que espera» — la 0.6.17 en el teléfono contó
// una verdad incómoda: el Inicio dibujó sus rieles a mano con sus
// títulos y su «Ver más», pero las imágenes ni grises quedaron —
// solo letras. El contrato leído a fondo lo explica: los
// «headers» del Image del lienzo pertenecen a la PRÓXIMA Kino
// (la 0.9.83 provisional, «imágenes que necesitan un Referer») —
// el teléfono de hoy los ignora y pide la portada desnuda; el
// muro contesta 403 y la caja queda vacía (y el imageSource no
// ayuda: la guía lo dice claro, sus referencias solo sirven a
// las tarjetas NATIVAS de Kino, nunca al lienzo de la pantalla).
// Mientras esa versión llega, la caja espera con dignidad: cada
// Image lleva su «fallback» — el nodo que el contrato dibuja
// dentro de la caja cuando la imagen falla (desde Kino 0.9.74)
// — con su Icon y el nombre de la fuente sobre la superficie de
// Kino, tal como lo pinta la galería oficial. Y los headers se
// quedan donde están, porque el día que el teléfono se ponga la
// 0.9.83 las portadas del Inicio pintarán solas, sin tocar el
// plugin. Lo demás queda como la 0.6.17 lo dejó: el respaldo
// del pulgar para las portadas grandes, la búsqueda de IvAnime
// que ya abre sus resultados y la bitácora que confiesa póster
// por póster.

// v0.6.19 «El patrón del pintor» — el diagnóstico de la 0.6.18 quedó
// corto y se corrige aquí mismo: los «headers» del Image del lienzo
// NO pertenecen a una Kino futura — la 0.9.83 lleva días en la calle
// (y la 0.9.84 salió hoy): el pintor de Kino ya sabe presentarse, y
// el teléfono de la persona lo prueba cada vez que MangaTrack pinta
// Mangas.in con su Referer. Entonces ¿por qué el Inicio de la 0.6.17
// quedó en letras? La caja: el Image del riel no llevaba ancho
// propio, y un hueco sin ancho dentro del scroll horizontal no ocupa
// lugar — con el muro negándole la portada, la caja quedaba en cero
// y ni el gris ni el fallback tenían dónde dibujarse. La cura es el
// patrón que el teléfono ya pinta: el posterCard de MangaTrack — el
// ancho viaja EN la imagen (120), la tarjeta es un Card flush de
// Kino con el tap, el título al pie con su aire, y el fallback de
// siempre para el día gris. Los headers se quedan tal cual: son la
// presentación que la 0.9.83 ya honra.
//
// v0.6.20 «El pasaporte del título» — la 0.6.19 pintó las portadas
// del Inicio (el teléfono lo confesó con sus capturas: IvAnime por
// fin a color) pero el toque en las tarjetas murió con «No se pudo
// abrir este título». La regla del contrato (ui.md, go.title): un
// título que ESTÁ en el lienzo (titleCard, riel o grid) se abre con
// ese mismo item; un título que NO lo está — y un Card pintado a
// mano no lo es — necesita su PASAPORTE completo: ref, kind, id y
// title. El go de la 0.6.19 viajaba solo con ref y kind: Kino no
// podía abrir lo que no identifica. La cura: el tap del riel y el
// botón del destacado llevan las cuatro señas, y el destacado gana
// su id propio. El «Ver más» sigue bien: go.browse pide ref y
// title, y los lleva de fábrica.
//
// v0.6.21 «El póster de la ficha» — la 0.6.20 abrió los animes desde
// el Inicio, pero la ficha llegaba SIN póster (gris) mientras la
// misma serie abierta desde la sección sí lo traía: la sección le
// da a Kino el póster del item, y el Inicio tiene que pedirlo a
// details(). La sonda v38 midió la ficha real de IvAnime y la
// confesión: NO trae og:image (solo site_name, título y descripción)
// — el detalle de la 0.6.15 esperaba un og que no existe y la ficha
// viajaba desnuda. El póster vivo de la página es el PULGAR del
// héroe (/assets/thumbs/imagen/…jpg.webp, 40–90 KB, siempre bajo el
// tope de 256 KB de Kino). La cosecha va en orden: og:image por si
// un día aparece (en cualquiera de los dos órdenes de atributos), el
// pulgar del héroe, y de último una portada grande. La sinopsis se
// ancla al h1: el primer <p> con cuerpo DESPUÉS del título.
//
// v0.6.68 «El dragón oriental» — a pedido del usuario entran DOS
// fuentes de donghua, subtitulado y latino. MundoDonghua (md), la más
// completa (384 series, con versiones «Latino» y «Castellano»): su
// mecánica se aprendió del plugin no oficial de Kino — tarjetas
// md-card, fichas con md-episode-item y servidores DENTRO de packers
// p.a.c.k.e.r en /ver/<slug>/<n> (asura=VOE, fmoon=Filemoon,
// vhide=VidHide, swish=StreamWish… o un file:"…m3u8" directo), el mismo
// baile de Dean Edwards que AniJing ya desempaca desde Voe. Y
// SeriesDonghua (sdh), catálogo plano con servidores a la vista
// (Dailymotion, Ok.ru, Rumble, VOE) — Dailymotion estrena extractor
// propio: su API pública de metadata entrega el m3u8 sin bailes. Trece
// fuentes.

// v0.6.67 «La puerta falsa» — AySDO también SALe. El log del teléfono
// (19:31) lo sentenció: sus fichas dan 0 episodios y la investigación
// confirmó la enfermedad de siempre — las descargas de aysdo.xyz viven
// en páginas-paste (aysdo-paste.blogspot.com) cuyo «enlace real» es
// ouo.io, el mismo muro de JavaScript que mató a Vitt; y el panel
// «Ver Online» de sus posts dice literalmente «Este contenido no está
// disponible para ver en línea» (el online es para su grupo VIP de
// Telegram). Los «2 iframes» que veía la cosecha eran del molde, no
// players. Regla de la casa, otra vez: catálogo sin reproducción no
// sirve. Once fuentes, todas con reproducción real.

// v0.6.66 «El relevo fansub» — la casa manda y obedece: CrisAnime y
// Vitt no Fansub SALen. Sus descargas viven tras acortadores con muro
// de JavaScript (clksz.com, ouo.io) y no se cruzan sin navegador —
// catálogo sin reproducción no sirve. Entra AySDO (aysdo.xyz), la
// recolectora del molde de Az-Animex y Dw-anime: versiones BD de
// fansubs con estilos (karaokes y colores de verdad), HD ligero 720p
// y Full HD 1080p, con pestañas «Descargas» y «Ver Online». Blogspot
// de fábrica: el feed JSON siempre responde (búsqueda ?q= y paginación
// start-index) y los episodios online se cosechan del post (anclas e
// iframes con «Episodio N» al lado), con diagnóstico generoso en el
// log por si el molde cambia. Doce fuentes, todas con reproducción
// real o descarga directa abrible.

// v0.6.65 «Los papeles en regla» — el teléfono señaló el papel faltante:
// Kino rechazó el acortador de CrisAnime con «AniJing necesita
// kiyax.crisanimex.com, que no está aprobado» — el manifiesto solo
// declaraba crisanimex.com pelado. Entran *.crisanimex.com (kiyax,
// raygo, oscux, fire), clksz.com (el muro final) y ouo.io (el de Vitt).
// Kino pedirá re-aprobación una vez al actualizar. La verdad no cambia:
// los acortadores rematan en muros de JavaScript, así que cris y vitt
// siguen catálogo y capítulos sí, reproducción no.

// v0.6.64 «El segundo intento» — el teléfono celebró: Anime-JL carga,
// lista episodios del script y REPRODUCE (Voe + 8 alternativas). Pero
// al bajar por su catálogo el sitio tropezó dos veces seguidas (status
// 500 del sitio y status 0 de red) y el scroll se cortó con error. La
// hoja del catálogo ahora insiste una vez tras 1.5 s: un tropiezo
// pasajero no debe cortar la vuelta por el catálogo.

// v0.6.63 «La lista escondida» — el diagnóstico de la 0.6.62 cantó: la
// ficha de Anime-JL NO trae anclas de episodio; los episodios viven en
// un script (var episodes = [[12,"episodio-12","…cover.jpg",""],…] y
// renderEpisodes() los pinta con JavaScript). Ahora se lee la variable
// y el camino sale de var anime_info = ["2624", título, "slug", …].
// CrisAnime: sus botones de descarga no van por fire.crisanimex.com
// sino por subdominios-acortador propios (kiyax/raygo/oscux) que
// terminan en clksz.com, un muro de anuncios con anti-adblock y
// JavaScript — el filtro de enlaces de descarga los acepta, el
// seguidor de acortadores los intenta, y si el muro no cede el
// mensaje lo nombra: catálogo y capítulos sí, reproducción no.

// v0.6.62 «El corta-corriente» — el segundo teléfono mandó tres lecciones.
// (1) IvAnime respondió status 0 en TODAS sus filas y sus esperas de 13 s
// tumbaron el screenEvent de Kino (tope de 20 s) con la pantalla roja
// «Tardó demasiado»: corta-corriente de 5 minutos (una fila caída apaga
// el resto) y esperas de 13/12 s a 8 s en portada, hoja y búsqueda.
// (2) Anime-JL: 12 menciones de episodio y 0 anclas con la regex con
// comillas — ahora el href pelado (sin comillas) también vale, y el
// diagnóstico apunta a la PRIMERA mención de episodio (250 atrás, 350
// adelante) en vez del encabezado, que no decía nada. (3) CrisAnime y
// Vitt: los mensajes de resolve nombran al culpable real — el acortador
// de publicidad (ouo.io en Vitt) que no abre sin JavaScript.

// v0.6.61 «El molde beatz-dw» — el primer teléfono de la 0.6.60 mandó
// tres cosas. (1) «defs is read-only»: Hermes no deja reasignar un
// const — las portadas de CrisAnime y Vitt caían; «let» y a correr.
// (2) Los enlaces de descarga de CrisAnime y Vitt NO van directos:
// pasan por acortadores con muro de anuncios (fire.crisanimex.com →
// publicidad, ouo.io) y usan el mismo molde «beatz-dw» de OneFansub
// (marcas «Episodio/Capítulo N» + botones Descargar). El cosechador
// nuevo lee las marcas, sigue la cadena del acortador una vez y, si
// aterriza en MediaFire, sirve; si aterriza en publicidad, se descarta
// con bitácora. (3) Anime-JL dio 0 capítulos con el regex estricto:
// floja sobre el href, con diagnóstico «jl fichá …» en el log.
//
// v0.6.60 «El relevo» — sale VerAnime: su muro de Cloudflare nunca cedió
// (ni la galleta cf_clearance ni el navegador oculto pasaron el reto;
// kino.browser.page respondió «blocked») y sus filas llevaban meses
// calladas. Entran tres fuentes: Anime-JL (anime-jl.net, catálogo
// /animes con fichas /anime/<id>/<slug>/, episodios /episodio-N/ y
// opciones online de los hosters de siempre), CrisAnime (crisanimex.com,
// un post por serie con capítulos en Mega/MediaFire/Fireload/Mp4upload;
// MediaFire se resuelve con su página de descarga) y Vitt no Fansub
// (vitt125nofansub.blogspot.com, fansub latino con karaokes y colores,
// leído por su feed JSON que nunca se cae). Mega queda fuera: cifrado.
// 13 fuentes.
//
// v0.6.59 «La ventana ancha» — el log 00:01 (17 tarjetas de 48 anclas,
// página 2 con OTRAS 17) demostró que las tarjetas del grid de
// /catalogo SÍ están en el HTML pero se salían de la ventana de 1600
// letras del ancla. Ventana a 3200, póster de respaldo en
// background-image (sin banderitas) y diagnóstico con conteos hj y
// data-anime en el log.

// v0.6.58 «El perezoso visible» — el catálogo de AnimeJara sigue corto
// en el teléfono (8 tarjetas de ~18): las que faltan cargan su póster
// perezoso (data-lazy-src / data-src) y el parser solo leía src. Ahora
// lee los tres, y la hoja del catálogo escribe en el log cuántas
// tarjetas parseó por página — el teléfono manda el diagnóstico.

// v0.6.57 «El mapa del almacén» — el log 23:31 sentenció: jina + espejo
// siguen tras el muro (14 fichas flacas), pero el almacén OpenList
// responde 200 SIEMPRE y su padrón tiene las 258 series por letras.
// Ahora btzMapaWeb completa el mapa flaco con el padrón: cada carpeta
// da su par {slug, titulo}. Los pares de la web (slug verdadero) van
// primero; el almacén llena lo que falta. Mapa completo sin Cloudflare.

// v0.6.56 «El abecedario» — la queja del catálogo corto, sondeada hoy:
// LataAnime no pagina por número (?page= se ignora) pero SÍ por letra
// (?letra=A/B verificado con títulos distintos) — el Directorio ahora
// recorre el abecedario. AnimeYT: /tv/ es su directorio (1.086 obras) y
// estrena fila «Catálogo» propia con su /tv/page/N/. AnimeJara: el
// umbral de «hay siguiente» baja de 12 a 6 tarjetas para que una página
// corta no corte el riel (su /catalogo?page=2 verificado vía jina).
// MonosChinos ya paginaba bien (4.466 series, ?p=N verificado).

// v0.6.55 «El riel gordo» — sondeo propio de las 10 fuentes: todas
// vivas y con contenido (solo EstrenosAnime y VerAnime tras su muro CF
// de siempre, BeatZ me bloquea a mí pero no al teléfono). El «faltan
// animes» en las secciones era el tope de tarjetas por riel: ahora se
// arma con 16/12/8/6/4 y el guard de 55 KB degrada solo si no cabe.

// v0.6.54 «El lector paciente» — la 0.6.53 hace su trabajo (mapa flaco,
// reintento 30 min, pósters del pintor OK en el log 20:57), pero el
// respaldo por lector externo no rinde desde el teléfono: jina se queda
// corto con 15 s. Ahora el lector tiene 25 s y un segundo espejo
// (codetabs); cada respuesta se prueba con cosechar() y cosecharMd()
// según lo que traiga. Objetivo: que el mapa llegue a ~240 fichas antes.

// v0.6.53 «El mapa flaco» — el log 20:52 dio la mejor noticia del
// día: la sonda con slug sirvió pósters de verdad («3-gatsu no
// Lion»: OK 88 KB, «5-toubun»: OK 80.4 KB, cadena del pintor). La
// 2nd Season sin rescate tiene causa clara: el mapa quedó con 14
// fichas (solo el inicio pasó el muro) y se guardaba 24 h — un mal
// rato de Cloudflare nos congelaba el mapa flaco hasta mañana.
// Ahora: mapa ≥ 40 fichas = caché 24 h + disco; mapa flaco = solo
// memoria 30 min y se vuelve a intentar.
//
// v0.6.52 «La sonda con slug» — los diagnósticos de la 0.6.50
// hablaron y sentenciaron: la sonda le pasaba a btzPosterDe el
// NOMBRE de la carpeta («3-gatsu no Lion», con espacios) y todo
// daba 404 («bd/3-gatsu no Lion.html»); la pantalla real usa el
// slug del handle y por eso sus portadas sí cargan. btzSlugDe()
// unifica la conversión nombre→slug y la sonda la usa. El pintor
// estaba bien todo el tiempo.
//
// v0.6.51 «La cuarentena corta» — la captura 20:39 confirmó el
// híbrido: la mayoría de las portadas volvió. Dos pulidos: (1) la
// cuarentena de 24 h sembrada por la 0.6.49 seguía bloqueando el
// reintento («póster en cuarentena» para los tres de la sonda) —
// ahora viaja con la versión y cada versión nueva la borra; (2) el
// match del mapa era ansioso: «Goblin Slayer» lo emparientan con
// «Goblin Slayer - Goblins Crown» (OTRA serie) y lo mandaba al
// pintor sin necesidad. Ahora solo cruza cuando el título coincide
// EXACTO (normalizado) o lo que sobra es marcador de secuela
// (2nd Season, II, película, número) — nunca un «empieza igual».
//
// v0.6.50 «El retrato a su medida» — el sondeo 20:31 (0.6.49) mostró
// el mapa vivo (14 fichas por el respaldo; la lista completa siguió
// tras el muro) pero TODOS los pósters grises, incluso los que el
// patrón acierta y que en la 0.6.47 se veían por URL directa. Causa:
// mandar TODOS los pósters por image() los somete al tope de 256 KB
// y al kino.fetch del plugin; el camino probado era Kino bajándolos
// él solo. Ahora btzItemDe decide con el mapa EN CACHÉ: si el mapa
// conoce el título bajo otro slug (secuela), handle del pintor; si
// no, URL directa. El pintor, además, ya no falla en silencio: loguea
// status/truncado/og:image en cada paso. Bug del cosechador Markdown
// arreglado (recortaba el dígito inicial: «3-gatsu» → «-gatsu»).
//
// v0.6.49 «La lista completa» — el sondeo de las 20:19 (0.6.48 en el
// teléfono, el pintor SÍ llegó) sentenció: el mapa cosechó 0 fichas
// porque el inicio y sus /page/N/ están tras el muro intermitente de
// Cloudflare, y la sonda revienta con «invalid URL: [object Object]»
// porque le pasa a traer() el handle del póster, no una URL. Dos
// arreglos: (1) el mapa cosecha ahora de /lista-animes/ — UNA página
// con las ~240 fichas y sus slugs verdaderos (3-gatsu-no-lion-2,
// 5-toubun-no-hanayome-2nd-season…), con el título en el alt de la
// imagen; si el muro corta, respaldo por lector externo (r.jina.ai);
// (2) la sonda prueba la cadena real btzPosterDe y escribe KB.
//
// v0.6.48 «El pintor de BeatZ» — el usuario pidió el truco de IvAnime
// y MangaTrack, y el sondeo de las 20:06 le dio la razón: kino.fetch
// SÍ llega a la web (200 OK con el patrón; el status-0 de las 16:58
// fue un mal rato transitorio). La cadena completa del pintor:
// (1) el patrón <slug>-port.jpg; (2) la ficha /bd/<slug>.html con su
// og:image; (3) NUEVO: el mapa de la web — se cosechan del inicio
// (y sus páginas) los pares título→slug de TODAS las fichas /bd/,
// se casan con el nombre de la carpeta por parecido de títulos y se
// pide el og:image de la ficha VERDADERA (la secuela «3-gatsu no Lion
// 2nd Season» vive en otro slug que el patrón no adivina). Con caché
// de 24 h en kino.storage y cuarentena de 24 h para las que no tienen
// imagen en ninguna parte (sin toasts repetidos).
//
// v0.6.47 «Volver al retrato» — el sondeo del teléfono (log 16:58)
// sentenció la 0.6.46: el padrón va de lujo (258 series, letras
// 62/64/55/77) pero kino.fetch REVIENTA con excepción (status 0, ni
// siquiera 403) contra www.beatz-anime.net — servir los pósters desde
// el plugin los apagaba TODOS, incluso los que Kino cargaba bien él
// solo, y encima soltaba un toast de error por cada uno. Los pósters
// vuelven a la URL directa (Kino los baja él mismo, probado en el
// teléfono toda la tarde); las secuelas sin patrón quedan con su
// placeholder silencioso. El rescate por og:image queda escrito pero
// sin uso: depende de la misma conexión que el muro revienta. La
// sonda ahora sí escribe el mensaje de la excepción (antes decía
// «[object Object]»).
//
// v0.6.46 «El retrato rescatado» — el teléfono confirmó las letras
// (captura 16:45) pero las portadas de BeatZ seguían grises a montones:
// el patrón <slug>-port.jpg solo sirve cuando el folder del almacén
// coincide con el slug de la web, y las secuelas (3-gatsu-no-lion-2 vs
// «2nd Season») no coinciden. Ahora los pósters de BeatZ viajan con
// handle «btz-poster-<slug>» y image() los sirve con cadena de dos
// pasos: el patrón primero y, si el almacén lo rompe, el og:image de
// la ficha /bd/<slug>.html — el mismo salvavidas de Az-Animex. Quien
// no tenga ni ficha, placeholder honesto.
//
// v0.6.45 «El sondeo del almacén» — la 0.6.44 llegó al teléfono (0.6.44
// en pantalla) y AUN ASÍ la vista de BeatZ siguió igual: algunas
// portadas cargan, otras quedan grises y el catálogo se corta. Se
// acabó el adivinar: botón nuevo «Sondear BeatZ» en los ajustes que
// recorre el almacén paso a paso (raíz, las 4 páginas del padrón,
// conteo por rango de letras y 3 pósters de muestra) y escribe TODO en
// el log — el mismo camino con el que se curó Az-Animex: sondear,
// leer el log del teléfono y arreglar con datos, no con teorías.
//
// v0.6.44 «Las letras en su casa» — la captura del teléfono (v0.6.43,
// BeatZ como fuente única) destapó la metida de pata: las secciones de
// letras se añadían con «if (solo !== true)», o sea, SOLO en «Todas» y
// en el inicio — justo la pantalla que el usuario casi nunca ve. En la
// vista de fuente única (la de la captura) seguía el «Catálogo BD» solo
// de siempre, y por eso parecía que no había cambiado nada. Ahora las
// letras aparecen SIEMPRE, también en solo. VerAnime sigue igual: es un
// muro de Cloudflare, no del plugin.
//
// v0.6.43 «El alto en el muro» — la segunda sonda del teléfono sentenció
// las dos cosas. (1) VerAnime: kino.browser.page respondió «blocked: the
// page stayed on the site's check» — el navegador oculto TAMBIÉN es
// detectado por Cloudflare, y Kino nunca resuelve retos por su cuenta.
// El muro no se puede pasar desde el plugin: se dice honesto y se deja
// de quemar — al detectar el muro, la fuente entra en descanso de 10
// minutos (VAN_DESCANSO) y sus llamadas responden al instante con el
// vacío, sin las 15 peticiones por portada de antes. La ventanilla y la
// galleta quedan (por si un día Cloudflare afloja). (2) BeatZ: la raíz
// del almacén solo tiene la carpeta «Anime» — no hay secciones que
// espejar, así que se inventaron las honestas: filas por rangos de
// letras (0-9·A-F, G-L, M-R, S-Z) servidas del padrón cacheado de
// btzSeries, cero peticiones extra, cada una con su «Ver más» que
// pagina dentro del rango (ref «btz-letra:<id>», cursor = offset).
//
// v0.6.42 «La página escondida» — el log del teléfono mandó dos cosas.
// (1) VerAnime seguía 403 CON la galleta guardada: Cloudflare ata la
//     cf_clearance al navegador que la pasó, y kino.fetch no lo es. La
//     cura de fábrica de Kino para exactamente este caso: el manifiesto
//     pasa de «browser»: true a «browser»: «pages» (apiVersion 6, Kino
//     pide re-aprobación una vez) y vanPagina() respalda cada lectura
//     de la fuente con kino.browser.page — el navegador oculto abre la
//     página, pasa la revisión él solo y devuelve el HTML (barato
//     primero, navegador después). En la portada solo el riel núcleo
//     «Anime» la usa (una página a la vez en toda la app: 15 capturas
//     en cadena reventarían la carga); búsqueda, hojas y fichas siempre.
//     De paso, el log de filas ya no dice «undefined» para Películas.
// (2) BeatZ ganó secciones: la portada mira la raíz del almacén y hace
//     una fila por cada hermano de la carpeta Anime (Películas, OVA…),
//     cada una con su propio paginado (ref «btz-raiz:<ruta>»); si solo
//     vive Anime, no se inventa nada. btzItemDe acepta la base para los
//     ref de las otras carpetas. Los pósters que quedan en blanco son
//     las secuelas cuyo nombre de carpeta del almacén no coincide con
//     el patrón de la web (3-gatsu-no-lion-2 vs «2nd Season») — sin
//     lista pública slug↔póster, se quedan con el placeholder.
//
// v0.6.41 — arreglo del manifiesto: el hint de la ventanilla de
// VerAnime salía en 83 caracteres y el tope de Kino es 80 (el teléfono
// mostró «error en su kino-plugin.json» y no actualizaba); acortado a
// 77. Lección: los topes del manifiesto son duros.
//
// v0.6.40 «El retratista» — tres achaques del teléfono, dos curados.
// (1) BeatZ sin pósters: el listado del OpenList no trae thumbs, pero el
//     sitio guarda las portadas con patrón fijo /img/img-anime/<slug>/
//     <slug>-port.jpg (sonda v97: 4 de 5 slugs 200 image/jpeg) — btzItemDe
//     viste el catálogo, la búsqueda y las hojas sin una petición extra
//     (el que no encaja, placeholder de Kino). (2) VerAnime muerto: el
//     sitio se puso tras Cloudflare («Just a moment», 403 en todo y en el
//     espejo r.jina.ai también; vanime.ninja y veranime.tv, muertos —
//     sonda v96) — ventanilla nueva «Pasar la revisión de VerAnime» en los
//     ajustes: guarda cf_clearance sellada y vanCabeceras la lleva como
//     Cookie en TODAS las peticiones de la fuente (portada, búsqueda,
//     ficha, hoja, servidores); si el muro no cede, queda el aviso
//     honesto. (3) EstrenosAnime «muestra poco»: no era avería — el
//     Directorio de la 0.6.39 ya pagina completo y los recortes por riel
//     son el tope de la pantalla de Kino (con su Ver más).

// v0.6.39 «El inventario» — pedido del teléfono: «sáquenle todo el
// catálogo a las fuentes». Auditoría completa (sondas v92-v94): las
// nueve fuentes viejas ya tenían su directorio (MonosChinos, LataAnime,
// OtakusTV, AnimeYT, AnimeJara, VerAnime, IvAnime) menos DOS. (1)
// AnimeAV1: la fila «Catálogo completo» estaba HUÉRFANA — el código la
// sabía paginar (paramsDeFila la reconocía desde siempre) pero la
// portada nunca la ofrecía; ahora se ve en su sección: 50 páginas × 20
// fichas (sonda v94: pagination totalPages:50, totalRecords:1000). (2)
// EstrenosAnime: su directorio vive en /anime y nadie lo sabía (sonda
// v94: 58 fichas por página, paginado ?sort_alphabet=a-z&page=N hasta
// la página 169 — casi 10.000 entradas) — fila nueva «Directorio» con
// su Ver más paginado de verdad. Las demás fuentes ya mostraban todo:
// auditadas y confirmadas, sin fila callada.

// v0.6.38 «El almacén» — fuente nueva: BeatZ-Anime (la descarga BD de
// OneFansub). Las sondas v76-v78 desmontaron el misterio: los botones
// «Descargar» de las fichas /bd/<slug>.html no llevan href sino
// onclick, y detrás no hay Mega ni Drive sino un OpenList propio
// (bz.beatz-anime.net) con API JSON pública: /api/fs/list trae las
// carpetas de series y los archivos de cada una, y /d/<ruta> sirve el
// .mkv DIRECTO (206 Partial Content, sin login ni captcha, sonda v78:
// «Matroska data» en los primeros bytes). Fuente de 4 piezas: catálogo
// paginado desde la API (sin HTML que descifrar), búsqueda filtrando
// el padrón de carpetas, fichas con póster y sinopsis de la ficha web
// (og:image/og:description) y resolve que arma el /d/ con el nombre
// exacto del archivo codificado. Todo subtitulado (el sitio es BD con
// subs, nada latino). Unión Fansub se queda fuera: sus descargas son
// torrent con cuenta y Mega — muros honestos. El menú de fuentes de
// la pantalla crece a 12.

// v0.6.37 «El padrón» — el teléfono probó el recadero (Ano Hana 11,
// Ano Natsu 13, Arakawa 13 episodios: la cosecha de carpetas ya
// anda) y dejó dos cuentas pendientes. (1) Mitad de las carpetas NO
// usa hash32 sino ID NUMÉRICO (sonda v70: fireload.com/folder/24361/
// Amagami_SS+_Plus_BD, 28771 Asobi, 17692 Anne Happy, 25018 Dagashi,
// 40580 Busou…) — el regex de 32 hex no las veía y quedaban «sin
    const k = b62(i, radix);
    dic[k] = words[i] || k;
  }
  return payload.replace(/\b\w+\b/g, function (w) {
    return Object.prototype.hasOwnProperty.call(dic, w) ? dic[w] : w;
  });
}

function jsUnpack(origen) {
  const src = String(origen || '');
  const res = [
    /\}\s*\(\s*'((?:\\'|[^'])*)'\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*'((?:\\'|[^'])*)'\s*\.split\s*\(\s*'\|'\s*\)/g,
    /\}\s*\(\s*"((?:\\"|[^"])*)"\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*"((?:\\"|[^"])*)"\s*\.split\s*\(\s*"\|"\s*\)/g
  ];
  let out = '';
  for (let r = 0; r < res.length; r++) {
    const q = r === 0 ? "'" : '"';
    let m;
    while ((m = res[r].exec(src))) {
      try {
        const payload = m[1].split('\\' + q).join(q).replace(/\\\\/g, '\\');
        const words = m[4].split('\\' + q).join(q);
        out += '\n' + desempaquetarUno(payload, parseInt(m[2], 10), parseInt(m[3], 10), words);
      } catch (e) {}
    }
  }
  return out;
}

function desempaquetarTodo(html) {
  const primero = jsUnpack(html);
  if (!primero) return '';
  const segundo = jsUnpack(primero);
  return primero + (segundo ? '\n' + segundo : '');
}

function esUrlDeVideo(u) {
  const s = String(u || '');
  if (!/^https?:\/\//i.test(s)) return false;
  if (/doubleclick|googlesyndication|adserver|\/ads?\//i.test(s)) return false;
  if (/\.js(?:\?|$)|\.css(?:\?|$)|\.json(?:\?|$)|\/player\/videojs\//i.test(s)) return false;
  if (/\.(?:m3u8|mp4)(?:$|[?#])/i.test(s)) return true;
  if (/\/(?:hls|hls2|dash)\//i.test(s)) return true;
  if (/\/d\/[^/]+\/video\.mp4/i.test(s)) return true;
  return false;
}

function urlDeStream(html, base) {
  const src = String(html || '')
    .replace(/\\\//g, '/')
    .replace(/\\u0026/gi, '&')
    .replace(/&amp;/g, '&');
  const raiz = base || '';
  function fix(u) {
    u = String(u || '').replace(/\\/g, '').trim();
    if (u.indexOf('//') === 0) return 'https:' + u;
    if (u.charAt(0) === '/') return origenDe(raiz) + u;
    return u;
  }
  // mp4upload nuevo: https://a4.mp4upload.com:183/d/<token>/video.mp4 (antes que
  // los patrones genéricos, para no confundir «mp4» dentro del nombre del host).
  let m = /https?:\/\/[a-z0-9.-]+(?::\d+)?\/d\/[A-Za-z0-9]+\/video\.mp4/i.exec(src);
  if (m) return m[0];
  m = /MDCore\.wurl\s*=\s*["']([^"']+)["']/i.exec(src);
  if (m && esUrlDeVideo(fix(m[1]))) return fix(m[1]);
  m = /\bwurl\s*=\s*["']([^"']+)["']/i.exec(src);
  if (m && esUrlDeVideo(fix(m[1]))) return fix(m[1]);
  // StreamWish y familia: links = { "hls4": "...", "hls3": "...", "hls2": "..." }
  const hre = /["']hls[234]["']\s*:\s*["']([^"']+)["']/gi;
  let h;
  const hls = [];
  while ((h = hre.exec(src))) hls.push(fix(h[1]));
  for (let i = 0; i < hls.length; i++) if (esUrlDeVideo(hls[i])) return hls[i];
  // src: "https://.../video.mp4" (Video.js / player nuevo de Mp4Upload)
  m = /(?:src|file|source|video_url)\s*[:=]\s*["']((?:https?:)?\/\/[^"']+)["']/i.exec(src);
  if (m && esUrlDeVideo(fix(m[1]))) return fix(m[1]);
  const patrones = [
    /(?:file|src|source|video_url)["']?\s*[:=]\s*["']((?:https?:)?\/\/[^"'\s<>]+\/[^"'\s<>]*\.(?:m3u8|mp4)(?:\?[^"'\s<>]*)?)["']/i,
    /(?:file|src|source)["']?\s*[:=]\s*["'](\/[^"'\s<>]+\.m3u8[^"'\s<>]*)["']/i,
    /https?:\/\/[^"'\s<>]+\/[^"'\s<>]*\.m3u8(?:\?[^"'\s<>]*)?/i,
    /https?:\/\/[^"'\s<>]+\/[^"'\s<>]*\.mp4(?:\?[^"'\s<>]*)?/i,
    /["']((?:https?:)?\/\/[^"']+\/[^"']*\.m3u8(?:\?[^"']*)?)["']/i,
    /["']((?:https?:)?\/\/[^"']+\/[^"']*\.mp4(?:\?[^"']*)?)["']/i
  ];
  for (let i = 0; i < patrones.length; i++) {
    const re = new RegExp(patrones[i].source, 'gi');
    let mm;
    while ((mm = re.exec(src))) {
      const cand = fix(mm[1] || mm[0]);
      if (esUrlDeVideo(cand)) return cand;
    }
  }
  return '';
}

function borrado(html) {
  return /File Not Found|deleted|not found|removed|no (longer|existe)|expirad|Video not found/i.test(String(html || ''));
}

/* ---------- AES-128-CBC (UPNShare cifra el JSON de su API) ---------- */

const AES_SBOX_HEX = '637c777bf26b6fc53001672bfed7ab76ca82c97dfa5947f0add4a2af9ca472c0b7fd9326363ff7cc34a5e5f171d8311504c723c31896059a071280e2eb27b27509832c1a1b6e5aa0523bd6b329e32f8453d100ed20fcb15b6acbbe394a4c58cfd0efaafb434d338545f9027f503c9fa851a3408f929d38f5bcb6da2110fff3d2cd0c13ec5f974417c4a77e3d645d197360814fdc222a908846eeb814de5e0bdbe0323a0a4906245cc2d3ac629195e479e7c8376d8dd54ea96c56f4ea657aae08ba78252e1ca6b4c6e8dd741f4bbd8b8a703eb5664803f60e613557b986c11d9ee1f8981169d98e949b1e87e9ce5528df8ca1890dbfe6426841992d0fb054bb16';
const AES_SBOX = new Uint8Array(256);
const AES_INV = new Uint8Array(256);
for (let i = 0; i < 256; i++) {
  AES_SBOX[i] = parseInt(AES_SBOX_HEX.substr(i * 2, 2), 16);
  AES_INV[AES_SBOX[i]] = i;
}
function aesMul(a, b) {
  let p = 0;
  while (b) {
    if (b & 1) p ^= a;
    a = ((a << 1) ^ (a & 0x80 ? 0x11b : 0)) & 0xff;
    b >>= 1;
  }
  return p;
}
const AES_M9 = new Uint8Array(256), AES_M11 = new Uint8Array(256), AES_M13 = new Uint8Array(256), AES_M14 = new Uint8Array(256);
for (let i = 0; i < 256; i++) {
  AES_M9[i] = aesMul(i, 9);
  AES_M11[i] = aesMul(i, 11);
  AES_M13[i] = aesMul(i, 13);
  AES_M14[i] = aesMul(i, 14);
}
function aesExpandKey(key) {
  const w = new Uint8Array(176);
  w.set(key);
  let rcon = 1;
  for (let i = 16; i < 176; i += 4) {
    let t0 = w[i - 4], t1 = w[i - 3], t2 = w[i - 2], t3 = w[i - 1];
    if (i % 16 === 0) {
      const x = t0;
      t0 = AES_SBOX[t1] ^ rcon;
      t1 = AES_SBOX[t2];
      t2 = AES_SBOX[t3];
      t3 = AES_SBOX[x];
      rcon = ((rcon << 1) ^ (rcon & 0x80 ? 0x11b : 0)) & 0xff;
    }
    w[i] = w[i - 16] ^ t0;
    w[i + 1] = w[i - 15] ^ t1;
    w[i + 2] = w[i - 14] ^ t2;
    w[i + 3] = w[i - 13] ^ t3;
  }
  return w;
}
function aesDecryptBlock(w, input, out) {
  const s = new Uint8Array(16);
  const t = new Uint8Array(16);
  for (let i = 0; i < 16; i++) s[i] = input[i] ^ w[160 + i];
  for (let round = 9; round >= 0; round--) {
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) t[((c + r) % 4) * 4 + r] = s[c * 4 + r];
    for (let i = 0; i < 16; i++) s[i] = AES_INV[t[i]] ^ w[round * 16 + i];
    if (round > 0) {
      for (let c = 0; c < 4; c++) {
        const a0 = s[c * 4], a1 = s[c * 4 + 1], a2 = s[c * 4 + 2], a3 = s[c * 4 + 3];
        s[c * 4] = AES_M14[a0] ^ AES_M11[a1] ^ AES_M13[a2] ^ AES_M9[a3];
        s[c * 4 + 1] = AES_M9[a0] ^ AES_M14[a1] ^ AES_M11[a2] ^ AES_M13[a3];
        s[c * 4 + 2] = AES_M13[a0] ^ AES_M9[a1] ^ AES_M14[a2] ^ AES_M11[a3];
        s[c * 4 + 3] = AES_M11[a0] ^ AES_M13[a1] ^ AES_M9[a2] ^ AES_M14[a3];
      }
    }
  }
  out.set(s);
}
function aesDescifrarHex(hex, claveTexto, ivTexto) {
  const limpio_ = String(hex).trim();
  if (!/^[0-9a-fA-F]+$/.test(limpio_) || limpio_.length % 32 !== 0) throw new Error('no es AES-CBC hex');
  const data = new Uint8Array(limpio_.length / 2);
  for (let i = 0; i < data.length; i++) data[i] = parseInt(limpio_.substr(i * 2, 2), 16);
  const clave = new Uint8Array(16);
  for (let i = 0; i < 16; i++) clave[i] = claveTexto.charCodeAt(i) & 0xff;
  const iv = new Uint8Array(16);
  for (let i = 0; i < 16; i++) iv[i] = ivTexto.charCodeAt(i) & 0xff;
  const w = aesExpandKey(clave);
  let prev = iv;
  const out = new Uint8Array(data.length);
  const block = new Uint8Array(16);
  for (let off = 0; off < data.length; off += 16) {
    aesDecryptBlock(w, data.subarray(off, off + 16), block);
    for (let i = 0; i < 16; i++) out[off + i] = block[i] ^ prev[i];
    prev = data.subarray(off, off + 16);
  }
  const pad = out[out.length - 1];
  const fin = pad >= 1 && pad <= 16 ? out.length - pad : out.length;
  return utf8De(out.subarray(0, fin));
}

const UPN_CLAVE = 'kiemtienmua911ca';
const UPN_IV = '1234567890oiuytr';

/* ---------- navegador oculto de Kino (respaldo para lo que carga por JS) ---------- */

let CAP_OFF = false;

function puedeCapturar() {
  try {
    return !CAP_OFF && kino && typeof kino.browser === 'object' && kino.browser !== null && typeof kino.browser.capture === 'function';
  } catch (e) { return false; }
}

/* v0.6.2: la publicidad se interpone en el video (el anuncio pre-roll de
 * OtakusTV llegó a la boca de la captura). La cacería ahora mira la URL
 * antes de abrir la boca: las redes de anuncios se descartan y los
 * manifiestos (m3u8/mpd) ganan, que los capítulos de verdad casi siempre
 * son HLS; los mp4/webm vienen detrás. */
const ANUNCIO_RE = /doubleclick|googlesyndication|adserver|\/ads?[\/._-]|propeller|adsterra|popads|popunder|exoclick|juicyads|hilltop|clickadu|trafficjunky|adnetwork|monetiz|teaser|vignette|pre-?roll|-banner[._\/]|wingsmob/i;

function esManifiesto(url, mime) {
  return /\.m3u8(?:[?#]|$)/i.test(String(url || '')) || /\.mpd(?:[?#]|$)/i.test(String(url || '')) || /mpegurl|dash/i.test(String(mime || ''));
}

function elegirMedia(lista) {
  const grupo = (lista || []).filter((x) => x && x.url);
  const buenas = grupo.filter((x) => !ANUNCIO_RE.test(x.url));
  /* v0.6.12: si TODO lo pescado es anuncio, NADA. Antes el reparto
   * caía al grupo completo por descarte y el teléfono terminó
   * reproduciendo el anuncio de wingsmob (450×450, bitrate 107) como
   * si fuera el capítulo de VerAnime. Un fallo honesto es mejor que
   * una publicidad que no se puede ver. */
  if (!buenas.length) return null;
  const man = buenas.filter((x) => esManifiesto(x.url, x.mime));
  if (man.length) return man[0];
  const vid = buenas.filter((x) => /\.(?:mp4|webm|mkv|mov)(?:[?#]|$)/i.test(x.url) || /^video\//i.test(String(x.mime || '')));
  if (vid.length) return vid[0];
  return buenas[0];
}

async function capturar(url, etiqueta, refBase) {
  const ref = (refBase || BASE_AV1) + '/';
  const ms = Math.max(6000, Math.min(20000, queda() - 2000));
  let pagina;
  try {
    pagina = await kino.browser.capture(url, { timeoutMs: ms, headers: { Referer: ref } });
  } catch (e) {
    const code = String((e && e.code) || '');
    if (code === 'not_allowed' || code === 'browser_unavailable') CAP_OFF = true;
    /* v0.9.47 «La captura rebelde»: el timeout de la primera pasada
     * NO es un no definitivo (el log del usuario: «kino.browser.
     * capture: timeout: the video search was cancelled» a los 20 s con
     * la página todavía tragándose anuncios). Si queda presupuesto y
     * Kino tiene captureAll, UNA re-captura con la lista completa de
     * peticiones antes de rendirse. */
    if (!CAP_OFF && queda() > 12000 && kino.browser && kino.browser.captureAll) {
      try {
        const msR = Math.min(20000, Math.max(6000, queda() - 2000));
        pagina = await kino.browser.capture(url, { timeoutMs: msR, captureAll: true, headers: { Referer: ref } });
        const poolR = ((pagina && pagina.media) || []).slice(0);
        const reqsR = (pagina && pagina.requests) || [];
        for (let i = 0; i < reqsR.length; i++) {
          if (reqsR[i] && reqsR[i].url) poolR.push({ url: reqsR[i].url, headers: reqsR[i].headers });
        }
        const pickR = elegirMedia(poolR);
        if (pickR) {
          log('captura: la primera pasada se canceló — la re-captura captureAll abrió (' + etiqueta + ')');
          const origenR = origenDe((pagina && pagina.finalUrl) || url);
          return {
            url: pickR.url,
            mime: mimeDe(pickR.url),
            headers: (pickR.headers && Object.keys(pickR.headers).length) ? pickR.headers : { Referer: origenR + '/', 'User-Agent': UA }
          };
        }
        throw new Error(etiqueta + ': captura sin video');
      } catch (eR) {
        if (eR && eR.message && eR.message.indexOf(': captura sin video') >= 0) throw eR;
        throw new Error(etiqueta + ': navegador oculto no disponible');
      }
    }
    throw new Error(etiqueta + ': navegador oculto no disponible');
  }
  let pick = elegirMedia((pagina && pagina.media) || []);
  /* v0.6.2: si lo pescado no es un manifiesto (un anuncio mp4, por
   * ejemplo), segunda pasada más larga con captureAll: el video del
   * capítulo suele llegar cuando el anuncio termina, y la lista de
   * peticiones de la página expone lo demás que cargó. */
  if ((!pick || !esManifiesto(pick.url, pick.mime)) && queda() > 15000 && kino.browser && kino.browser.captureAll) {
    try {
      const ms2 = Math.min(25000, Math.max(6000, queda() - 2000));
      const pagina2 = await kino.browser.capture(url, { timeoutMs: ms2, captureAll: true, headers: { Referer: ref } });
      const pool = ((pagina2 && pagina2.media) || []).slice(0);
      const reqs = (pagina2 && pagina2.requests) || [];
      for (let i = 0; i < reqs.length; i++) {
        if (reqs[i] && reqs[i].url) pool.push({ url: reqs[i].url, headers: reqs[i].headers });
      }
      pick = elegirMedia(pool) || pick;
    } catch (e) {
      log('segunda captura falló', (e && e.message) || String(e));
    }
  }
  if (!pick) throw new Error(etiqueta + ': captura sin video');
  const origen = origenDe((pagina && pagina.finalUrl) || url);
  return {
    url: pick.url,
    mime: mimeDe(pick.url),
    headers: (pick.headers && Object.keys(pick.headers).length) ? pick.headers : { Referer: origen + '/', 'User-Agent': UA }
  };
}

/* ---------- presupuesto de tiempo de resolve ---------- */

let RESOLVE_T0 = 0;

function queda() {
  /* v0.9.35: Kino le da 75 s a un resolve con navegador
   * (browserResolve del contrato): el presupuesto propio sube de
   * 60 a 72 s para que quepan las tres pasadas de nksCapturar
   * (25 + 25 + ~18) con su margen. Las demás fuentes no cambian:
   * capturar() se tapa solo en 20 s. */
  return (puedeCapturar() ? 72000 : 15500) - (Date.now() - RESOLVE_T0);
}

/* ---------- registro de tipos y extractores ---------- */

const TIPO_ETIQUETA = {
  zilla: 'Zilla', directo: 'Directo', voe: 'Voe', mp4upload: 'MP4Upload', mixdrop: 'MixDrop',
  uqload: 'Uqload', streamtape: 'StreamTape', yourupload: 'YourUpload', upnshare: 'UPNShare',
  dood: 'Doodstream', okru: 'Ok.ru', hexload: 'Hexload', savefiles: 'SaveFiles', filemoon: 'Filemoon',
  streamwish: 'StreamWish', lulu: 'LuluStream', vidhide: 'Vidhide', wolfstream: 'WolfStream',
  dailymotion: 'Dailymotion', rumble: 'Rumble',
  multi: 'Multiserver', generic: 'Servidor'
};

const TIPO_ORDEN = {
  zilla: 1, directo: 2, voe: 3, upnshare: 4, mixdrop: 5, mp4upload: 6, uqload: 7,
  yourupload: 8, streamtape: 9, okru: 10, savefiles: 11, dood: 12, hexload: 13,
  lulu: 14, streamwish: 15, vidhide: 16, filemoon: 17, wolfstream: 18,
  dailymotion: 18, multi: 19, generic: 20, rumble: 21
};

function detectarTipo(nombre, url) {
  const n = String(nombre || '');
  const u = String(url || '');
  const nu = n + ' ' + u;
  if (/mega\.nz|\bmega\b|netu|hqq|waaw/i.test(nu)) return null;
  if (/mixdrop|mxdrop|mxcontent/i.test(nu)) return 'mixdrop';
  if (/mp4upload/i.test(nu)) return 'mp4upload';
  if (/lulu/i.test(nu)) return 'lulu';
  if (/uqload/i.test(nu)) return 'uqload';
  if (/upnshare|upn\.one/i.test(nu)) return 'upnshare';
  if (/(^|[^a-z])ok[\s._-]?ru\b|odnoklassniki|okcdn/i.test(nu)) return 'okru';
  if (/\bvoe\b|voe\.|voe-unblock|voeunblock/i.test(nu)) return 'voe';
  if (/dood|dsvplay|d-s\.io|ds2play|ds2video|playmogo|myvidplay|vide0\.net|d0+d\.com|dooo+d/i.test(nu)) return 'dood';
  if (/filemoon|byse|moonplayer|f16px/i.test(nu)) return 'filemoon';
  if (/vidhide|streamhide|filelions/i.test(nu)) return 'vidhide';
  if (/savefiles?|streamhls/i.test(nu)) return 'savefiles';
  if (/hexload/i.test(nu)) return 'hexload';
  if (/streamwish|obeywish|\bwish\b|embedwish|hlswish|awish/i.test(nu)) return 'streamwish';
  if (/yourupload|gupload/i.test(nu)) return 'yourupload';
  if (/streamtape/i.test(nu)) return 'streamtape';
  if (/wolfstream/i.test(nu)) return 'wolfstream';
  if (/dailymotion|dai\.ly/i.test(nu)) return 'dailymotion';
  if (/rumble/i.test(nu)) return 'rumble';
  /* v0.6.0: los agregadores propios (saidochesto y compañía) se abren con el
     navegador oculto: la captura pesca el video aunque el player no se deje
     leer. v0.6.9: streamhj.top (el multiserver de AnimeJara) es de la familia. */
  if (/saidochesto\.?top|multiserver|streamhj\.top/i.test(nu)) return 'multi';
  return 'generic';
}

/* --- Voe: el stream va cifrado en <script type="application/json"> (baile F7) --- */

function voeRot13(s) {
  return String(s || '').replace(/[A-Za-z]/g, function (c) {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });
}

function voeF7(encoded) {
  try {
    let p = voeRot13(encoded);
    p = p.replace(/@\$/g, '').replace(/\^\^/g, '').replace(/~@/g, '')
      .replace(/%\?/g, '').replace(/\*~/g, '').replace(/!!/g, '').replace(/#&/g, '');
    p = b64Latin1(p);
    if (!p) return null;
    let s = '';
    for (let i = 0; i < p.length; i++) s += String.fromCharCode(p.charCodeAt(i) - 3);
    s = s.split('').reverse().join('');
    p = b64Latin1(s.replace(/^=+/, ''));
    if (!p || p.charAt(0) !== '{') return null;
    return JSON.parse(p);
  } catch (e) { return null; }
}

async function exVoe(u) {
  let url = String(u || '').trim();
  if (!url) throw new Error('Voe sin url');
  let html = '';
  let finalUrl = url;
  for (let salto = 0; salto < 3; salto++) {
    const pagina = await traer(url, { headers: { Accept: 'text/html,*/*' }, timeoutMs: 12000 });
    if (!pagina.ok) throw new Error('Voe HTTP ' + pagina.status);
    html = pagina.text;
    finalUrl = pagina.url || url;
    if (borrado(html)) throw new Error('Voe: video borrado');
    const m = /<script[^>]*type\s*=\s*["']application\/json["'][^>]*>([\s\S]*?)<\/script>/i.exec(html);
    if (m) {
      const raw = String(m[1] || '').trim();
      const arr = /^\s*\[\s*"([\s\S]*?)"\s*\]\s*$/.exec(raw);
      let encoded = '';
      if (arr) encoded = arr[1];
      else if (raw.charAt(0) === '"') { try { encoded = JSON.parse(raw); } catch (e) { encoded = raw.slice(1, -1); } }
      else encoded = raw.replace(/^\[\s*"/, '').replace(/"\s*\]$/, '');
      const data = encoded ? voeF7(encoded) : null;
      const fuente = data ? String(data.source || data.direct_access_url || '').trim() : '';
      if (/^https?:\/\//i.test(fuente)) {
        return { url: fuente, mime: mimeDe(fuente), headers: { Referer: origenDe(finalUrl) + '/', Origin: origenDe(finalUrl) + '/', 'User-Agent': UA } };
      }
    }
    const hls = /["']hls["']\s*:\s*["']([^"']+)["']/i.exec(html);
    if (hls) {
      let v = hls[1];
      if (v.indexOf('//') === 0) v = 'https:' + v;
      if (!/^https?:\/\//i.test(v)) v = b64Texto(v) || v;
      if (/^https?:\/\//i.test(v) && /\.m3u8/i.test(v)) {
        return { url: v, mime: MIME_HLS, headers: { Referer: origenDe(finalUrl) + '/', Origin: origenDe(finalUrl) + '/', 'User-Agent': UA } };
      }
    }
    const otra = urlDeStream(desempaquetarTodo(html), finalUrl) || urlDeStream(html, finalUrl);
    if (otra) return { url: otra, mime: mimeDe(otra), headers: { Referer: origenDe(finalUrl) + '/', 'User-Agent': UA } };
    const saltoM = /window\.location\.href\s*=\s*['"]([^'"]+)['"]/i.exec(html) ||
      /location\.replace\(\s*['"]([^'"]+)['"]/i.exec(html) ||
      /href\s*=\s*['"](https?:\/\/[^'"]+\/e\/[^'"]+)['"]/i.exec(html);
    if (!saltoM || !saltoM[1] || saltoM[1] === finalUrl) break;
    url = absolutizar(saltoM[1], finalUrl);
  }
  if (puedeCapturar() && queda() > 8000) {
    try { return await capturar(String(u), 'Voe'); } catch (e) { log('voe captura', (e && e.message) || e); }
  }
  throw new Error('Voe sin video');
}

/* --- MP4Upload: el .mp4 vive en el reproductor del embed --- */

async function exMp4Upload(u) {
  const idm = /(?:embed-|\/e\/)([a-z0-9]+)/i.exec(u);
  const destino = idm ? 'https://www.mp4upload.com/embed-' + idm[1] + '.html' : String(u);
  const pagina = await traer(destino, { headers: { Referer: 'https://www.mp4upload.com/' }, timeoutMs: 10000 });
  if (!pagina.ok) throw new Error('MP4Upload HTTP ' + pagina.status);
  const html = pagina.text.replace(/\\\//g, '/').replace(/\\u0026/gi, '&').replace(/&amp;/g, '&');
  const m = /https?:\/\/[a-z0-9.-]+(?::\d+)?\/d\/[A-Za-z0-9]+\/video\.mp4/i.exec(html) ||
    /src\s*:\s*["'](https?:\/\/[^"']+\.mp4[^"']*)["']/i.exec(html) ||
    /["']?file["']?\s*:\s*["'](https?:\/\/[^"']+)["']/i.exec(html) ||
    /<source[^>]+src\s*=\s*["'](https?:\/\/[^"']+)["']/i.exec(html);
  const file = m ? String(m[1] || m[0]) : '';
  if (!file) throw new Error('MP4Upload sin video');
  return { url: file, mime: 'video/mp4', headers: { Referer: 'https://www.mp4upload.com/', 'User-Agent': UA }, expiresInSeconds: 3600 };
}

/* --- MixDrop: packer p.a.c.k.e.r con MDCore.wurl --- */

async function exMixdrop(u) {
  const idm = /\/(?:e|f|file)\/([a-z0-9]+)/i.exec(u);
  if (!idm) throw new Error('MixDrop sin id');
  const origen = origenDe(u) || 'https://mixdrop.top';
  const pagina = await traer(origen + '/e/' + idm[1], { headers: { Referer: origen + '/' }, timeoutMs: 10000 });
  if (!pagina.ok) throw new Error('MixDrop HTTP ' + pagina.status);
  const desempacado = desempaquetarTodo(pagina.text);
  const src = desempacado || pagina.text;
  let m = /MDCore\.wurl\s*=\s*["']([^"']+)["']/i.exec(src) ||
    /MDCore\.furl\s*=\s*["']([^"']+)["']/i.exec(src) ||
    /\bwurl\s*=\s*["']([^"']+)["']/i.exec(src);
  let file = m ? m[1] : '';
  if (!file || !esUrlDeVideo(file.indexOf('//') === 0 ? 'https:' + file : file)) {
    file = urlDeStream(src, pagina.url || u);
  }
  if (!file) throw new Error(borrado(pagina.text) ? 'MixDrop: video borrado' : 'MixDrop sin video');
  if (file.indexOf('//') === 0) file = 'https:' + file;
  return { url: file, mime: mimeDe(file), headers: { Referer: origenDe(pagina.url || u) + '/', 'User-Agent': UA } };
}

/* --- Uqload: embed-<id>.html con el stream en el player --- */

async function exUqload(u) {
  let url = String(u);
  const m = /^(https?:\/\/[^/]+)\/(?!embed-)([a-z0-9]{8,16})(?:\.html)?$/i.exec(url);
  if (m) url = m[1] + '/embed-' + m[2] + '.html';
  const pagina = await traer(url, { headers: { Referer: origenDe(url) + '/' }, timeoutMs: 10000 });
  if (!pagina.ok) throw new Error('Uqload HTTP ' + pagina.status);
  const file = urlDeStream(desempaquetarTodo(pagina.text), pagina.url || url) || urlDeStream(pagina.text, pagina.url || url);
  if (!file) throw new Error(borrado(pagina.text) ? 'Uqload: video borrado' : 'Uqload sin video');
  return { url: file, mime: mimeDe(file), headers: { Referer: origenDe(pagina.url || url) + '/', 'User-Agent': UA } };
}

/* --- StreamTape: el enlace se arma con el baile de robotlink --- */

async function exStreamtape(u) {
  const pagina = await traer(u, { headers: { Referer: BASE_AV1 + '/' }, timeoutMs: 10000 });
  if (!pagina.ok) throw new Error('StreamTape HTTP ' + pagina.status);
  const html = pagina.text;
  const re = /getElementById\(\s*['"](?:robotlink|ideoolink|norobotlink)['"]\s*\)\.innerHTML\s*=\s*['"]([^'"]*)['"]\s*\+\s*\(\s*['"]([^'"]*)['"]\s*\)((?:\s*\.substring\(\s*\d+\s*\))*)/g;
  const candidatos = [];
  let m;
  while ((m = re.exec(html)) !== null) {
    let cola = m[2];
    const cortes = m[3].match(/\d+/g) || [];
    for (let i = 0; i < cortes.length; i++) cola = cola.substring(Number(cortes[i]));
    const cabeza = m[1];
    candidatos.push((cabeza.indexOf('//') === 0 ? 'https:' : '') + cabeza + cola);
  }
  if (!candidatos.length) throw new Error(borrado(html) ? 'StreamTape: video borrado' : 'StreamTape sin video');
  return { url: candidatos[0], mime: 'video/mp4', headers: { 'User-Agent': UA }, expiresInSeconds: 900 };
}

/* --- YourUpload: og:video o file: --- */

async function exYourUpload(u) {
  /* v0.6.12: YourUpload anda también como gupload.site (el multiserver
   * de VerAnime lo sirve): el Referer ya no es fijo sino el origen del
   * embed, que es el que el espejo espera ver. */
  const origen = origenDe(u) || 'https://www.yourupload.com';
  const pagina = await traer(u, { headers: { Referer: origen + '/' }, timeoutMs: 10000 });
  if (!pagina.ok) throw new Error('YourUpload HTTP ' + pagina.status);
  const html = pagina.text;
  const m = /<meta[^>]+og:video["'][^>]*content=["']([^"']+)["']/i.exec(html) ||
    /<meta[^>]+content=["']([^"']+)["'][^>]+og:video["']/i.exec(html) ||
    /file\s*:\s*["'](https?:\/\/[^"']+)["']/i.exec(html);
  if (!m) throw new Error('YourUpload sin video');
  const url = decHtml(String(m[1]).replace(/\\\//g, '/').replace(/\\u0026/gi, '&'));
  if (!/^https?:\/\//i.test(url)) throw new Error('YourUpload con URL rara');
  return { url: url, mime: 'video/mp4', headers: { Referer: origen + '/', 'User-Agent': UA }, expiresInSeconds: 1800 };
}

/* --- UPNShare: API cifrada con AES-128-CBC --- */

async function exUpnshare(u) {
  const s = String(u || '');
  const id = (s.split('#')[1] || '').replace(/^\//, '');
  const origen = origenDe(s);
  if (!id || !origen) throw new Error('UPNShare sin id');
  const api = origen + '/api/v1/video?id=' + encodeURIComponent(id) + '&w=1920&h=1080&r=' + encodeURIComponent(origen + '/');
  const pagina = await traer(api, { headers: { Referer: origen + '/' }, timeoutMs: 12000 });
  if (!pagina.ok) throw new Error('UPNShare HTTP ' + pagina.status);
  const cuerpo = pagina.text.trim();
  let datos = null;
  if (cuerpo.charAt(0) === '{') {
    try { datos = JSON.parse(cuerpo); } catch (e) {}
  }
  if (!datos) {
    try { datos = JSON.parse(aesDescifrarHex(cuerpo, UPN_CLAVE, UPN_IV)); } catch (e) {}
  }
  const fuente = datos ? String(datos.source || '') : '';
  if (/^https?:\/\//i.test(fuente)) {
    return { url: fuente, mime: mimeDe(fuente), headers: { Referer: origen + '/', 'User-Agent': UA } };
  }
  throw new Error('UPNShare sin video');
}

/* --- Doodstream: pass_md5 + token --- */

function letrasAzar(n) {
  const abc = 'abcdefghijklmnopqrstuvwxyz';
  let s = '';
  try {
    for (let i = 0; i < n; i++) s += abc.charAt(Math.floor(Math.random() * 26));
  } catch (e) { s = 'abcdefghij'; }
  return s;
}

async function exDood(u) {
  const url = String(u).replace(/\/(?:d|download)\//, '/e/');
  const pagina = await traer(url, { headers: { Referer: origenDe(url) + '/' }, timeoutMs: 10000 });
  if (!pagina.ok) throw new Error('Dood HTTP ' + pagina.status);
  const html = pagina.text;
  if (borrado(html)) throw new Error('Dood: video borrado');
  const m = /\/pass_md5\/([^"'\s]+)/.exec(html);
  if (!m) throw new Error('Dood sin video');
  const origen = origenDe(pagina.url || url);
  const tokenPagina = await traer(origen + '/pass_md5/' + m[1], { headers: { Referer: pagina.url || url }, timeoutMs: 10000 });
  const tok = String(tokenPagina.text || '').trim();
  if (!tokenPagina.ok || !tok || tok.length > 500 || /<html|<!doctype/i.test(tok)) throw new Error('Dood sin token');
  const partes = m[1].split('/');
  const tm = /makePlay[\s\S]{0,300}?token=([A-Za-z0-9]+)/.exec(html);
  const token = (tm && tm[1]) || partes[partes.length - 1] || '';
  let file = tok + letrasAzar(10) + '?token=' + token + '&expiry=' + Date.now();
  const full = file.indexOf('http') === 0 ? file : origen + file;
  return { url: full, mime: 'video/mp4', headers: { Referer: origen + '/', 'User-Agent': UA } };
}

/* --- Ok.ru: metadata del player (data-options o embebida) --- */

function okruMeta(html) {
  const src = String(html || '');
  const m = /data-options=(?:"([^"]+)"|'([^']+)')/.exec(src);
  if (m) {
    try {
      const opts = JSON.parse(decHtml(m[1] || m[2]));
      const raw = opts && opts.flashvars && opts.flashvars.metadata;
      return typeof raw === 'string' ? JSON.parse(raw) : (raw || null);
    } catch (e) {}
  }
  const marcas = ['"metadata":"', '&quot;metadata&quot;:&quot;', 'metadata&quot;:'];
  for (let i = 0; i < marcas.length; i++) {
    const idx = src.indexOf(marcas[i]);
    if (idx < 0) continue;
    const ini = src.indexOf('{', idx);
    if (ini < 0) continue;
    let profundidad = 0;
    for (let j = ini; j < src.length && j < ini + 60000; j++) {
      const ch = src.charAt(j);
      if (ch === '{') profundidad++;
      else if (ch === '}') {
        profundidad--;
        if (profundidad === 0) {
          try {
            const blob = decHtml(src.slice(ini, j + 1).replace(/\\"/g, '"').replace(/\\\//g, '/'));
            return JSON.parse(blob);
          } catch (e) { break; }
        }
      }
    }
  }
  return null;
}

async function exOkru(u) {
  const id = (/ok\.ru\/(?:videoembed|video)\/(\d+)/i.exec(u) || /odnoklassniki\.ru\/(?:videoembed|video)\/(\d+)/i.exec(u) || [])[1];
  if (!id) throw new Error('Ok.ru sin id');
  const embed = 'https://ok.ru/videoembed/' + id;
  const pagina = await traer(embed, { headers: { Referer: BASE_MC + '/' }, timeoutMs: 12000 });
  let meta = pagina.ok ? okruMeta(pagina.text) : null;
  if (!meta) {
    const r = await traer('https://ok.ru/dk?cmd=videoPlayerMetadata', {
      metodo: 'POST',
      headers: {
        Referer: embed,
        Origin: 'https://ok.ru',
        Accept: 'application/json, text/javascript, */*; q=0.01',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      form: { mid: id },
      timeoutMs: 10000
    });
    const cuerpo = r.text.trim();
    if (r.ok && cuerpo.charAt(0) === '{') {
      try {
        const j = JSON.parse(cuerpo);
        if (!j.error) meta = j;
      } catch (e) {}
    }
  }
  if (!meta) throw new Error(pagina.ok && borrado(pagina.text) ? 'Ok.ru: video borrado' : 'Ok.ru sin video');
  if (meta.error || meta.status === 'error') throw new Error('Ok.ru: ' + String(meta.error || 'error'));
  const hls = meta.hlsManifestUrl || meta.ondemandHls || meta.hlsMasterPlaylistUrl;
  if (hls && /^https?:\/\//i.test(hls)) {
    return { url: hls, mime: MIME_HLS, headers: { Referer: 'https://ok.ru/', Origin: 'https://ok.ru/', 'User-Agent': UA } };
  }

  const rango = { mobile: 1, lowest: 2, low: 3, sd: 4, hd: 5, full: 6, quad: 7, ultra: 8 };
  const vids = (meta.videos || []).filter((v) => v && /^https?:\/\//i.test(v.url || ''));
  vids.sort((a, b) => (rango[b.name] || 0) - (rango[a.name] || 0));
  if (!vids.length) throw new Error('Ok.ru sin video');
  return { url: vids[0].url, mime: 'video/mp4', headers: { Referer: 'https://ok.ru/', Origin: 'https://ok.ru/', 'User-Agent': UA } };
}

/* --- Hexload: POST /download con JSON de respuesta --- */

async function exHexload(u) {
  const idm = /(?:embed-|\/e\/)([a-z0-9]+)/i.exec(u);
  if (!idm) throw new Error('Hexload sin id');
  const id = idm[1];
  const page = 'https://hexload.com/embed-' + id;
  const r = await traer('https://hexload.com/download', {
    metodo: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'X-Requested-With': 'XMLHttpRequest',
      Referer: page,
      Origin: 'https://hexload.com'
    },
    form: { op: 'download3', id: id, ajax: '1', method_free: '1' },
    timeoutMs: 12000
  });
  if (!r.ok) throw new Error('Hexload HTTP ' + r.status);
  let datos = null;
  try { datos = JSON.parse(r.text); } catch (e) {}
  let file = datos && datos.result ? String(datos.result.url || '') : '';
  if (file && !/^https?:\/\//i.test(file)) {
    const d = b64Texto(file);
    if (/^https?:\/\//i.test(d)) file = d;
  }
  if (!/^https?:\/\//i.test(file)) {
    const pagina = await traer(page, { headers: { Referer: 'https://hexload.com/' }, timeoutMs: 10000 });
    file = urlDeStream(desempaquetarTodo(pagina.text) || pagina.text, page);
    if (!/^https?:\/\//i.test(file)) file = '';
  }
  if (!file) throw new Error('Hexload sin video');
  return { url: file, mime: mimeDe(file), headers: { Referer: page, 'User-Agent': UA } };
}

/* --- SaveFiles / streamhls: el manifiesto sale de POST /dl --- */

async function exSavefiles(u) {
  const s = String(u || '');
  const idm = /\/(?:e|v|f|d|embed)\/([A-Za-z0-9]+)/i.exec(s) || /\/([A-Za-z0-9]{8,20})(?:\/|$|\?)/.exec(s);
  const id = idm ? idm[1] : '';
  if (!id) throw new Error('SaveFiles sin id');
  const origen = origenDe(s) || 'https://streamhls.to';
  const ref = origen + '/';
  const pagina = await traer(origen + '/e/' + id, { headers: { Referer: BASE_MC + '/' }, timeoutMs: 10000 });
  if (pagina.ok && borrado(pagina.text)) throw new Error('SaveFiles: video borrado');
  let html = '';
  const r = await traer(origen + '/dl', {
    metodo: 'POST',
    headers: {
      Referer: ref,
      Origin: origen,
      Accept: 'text/html,application/xhtml+xml,*/*',
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    form: { op: 'embed', file_code: id, auto: '0', referer: '' },
    timeoutMs: 10000
  });
  if (r.ok) html = r.text;
  let file = urlDeStream(html, origen) || urlDeStream(pagina.text, origen) ||
    urlDeStream(desempaquetarTodo(pagina.text + '\n' + html), origen);
  if (!file) throw new Error(borrado(pagina.text) || borrado(html) ? 'SaveFiles: video borrado' : 'SaveFiles sin video');
  if (file.indexOf('//') === 0) file = 'https:' + file;
  if (!/^https?:\/\//i.test(file)) throw new Error('SaveFiles con URL rara');
  return { url: file, mime: mimeDe(file), headers: { Referer: ref, 'User-Agent': UA } };
}

/* --- Filemoon / Byse: API del embed y navegador oculto --- */

async function exFilemoon(u) {
  const s = String(u || '').trim();
  const idm = /\/(?:e|eyi|d|download|v)\/([A-Za-z0-9]+)/i.exec(s);
  const id = idm ? idm[1] : '';
  const origen = origenDe(s);
  let objetivo = s.replace(/\/$/, '');
  if (id && origen) {
    const r = await traer(origen + '/api/videos/' + id + '/embed/details', {
      headers: { Referer: origen + '/e/' + id, Accept: 'application/json' },
      timeoutMs: 8000
    });
    const cuerpo = r.text.trim();
    if (r.ok && cuerpo.charAt(0) === '{') {
      try {
        const j = JSON.parse(cuerpo);
        if (j && j.embed_frame_url && /^https?:\/\//i.test(j.embed_frame_url)) objetivo = j.embed_frame_url;
      } catch (e) {}
    }
  }
  try {
    const pagina = await traer(objetivo, { headers: { Referer: (origen ? origen + '/' : 'https://filemoon.to/') }, timeoutMs: 10000 });
    const file = urlDeStream(desempaquetarTodo(pagina.text), pagina.url || objetivo) || urlDeStream(pagina.text, pagina.url || objetivo);
    if (file) {
      return { url: file, mime: mimeDe(file), headers: { Referer: origenDe(pagina.url || objetivo) + '/', 'User-Agent': UA } };
    }
  } catch (e) { log('filemoon embed', (e && e.message) || e); }
  if (puedeCapturar() && queda() > 8000) {
    return await capturar(objetivo, 'Filemoon');
  }
  throw new Error('Filemoon sin video');
}

/* --- Genérico (StreamWish, LuluStream, Vidhide y compañía): packer + patrones --- */

async function exGenerico(u) {
  const pagina = await traer(u, { headers: { Referer: origenDe(u) + '/' }, timeoutMs: 10000 });
  if (!pagina.ok) throw new Error('servidor HTTP ' + pagina.status);
  const html = pagina.text;
  if (html.length < 500 && /just a moment|cf-browser|challenge/i.test(html)) {
    throw new Error('bloqueado por Cloudflare');
  }
  const file = urlDeStream(desempaquetarTodo(html), pagina.url || u) || urlDeStream(html, pagina.url || u);
  if (!file) throw new Error(borrado(html) ? 'video borrado' : 'sin video');
  return { url: file, mime: mimeDe(file), headers: { Referer: origenDe(pagina.url || u) + '/', 'User-Agent': UA } };
}

/* --- Multiserver (saidochesto y parientes): opaco al rascado, se captura --- */

/* v0.6.3: WolfStream expone su archivo en un script de sources, al estilo
 * jwplayer ({file:"…"}): basta leerlo del HTML. */
async function exWolfstream(u) {
  const origen = origenDe(u) || 'https://wolfstream.com';
  const pagina = await traer(u, { headers: { Referer: origen + '/', 'User-Agent': UA }, timeoutMs: 10000 });
  if (!pagina.ok || !pagina.text) throw new Error('wolfstream no respondió');
  const fm = /\{file:\s*["']([^"']+)["']/.exec(pagina.text) ||
    /sources\s*:\s*\[[\s\S]{0,200}?file:\s*["']([^"']+)["']/i.exec(pagina.text);
  if (!fm) throw new Error('wolfstream sin archivo');
  let url = desescapar(fm[1]);
  if (url.indexOf('//') === 0) url = 'https:' + url;
  if (!/^https?:\/\//i.test(url)) throw new Error('wolfstream con archivo raro');
  return { url: url, mime: mimeDe(url), headers: { Referer: origen + '/', 'User-Agent': UA }, expiresInSeconds: 3600 };
}

async function exMulti(u) {
  if (!puedeCapturar()) throw new Error('Multiserver sin navegador oculto');
  return await capturar(u, 'Multiserver');
}

/* --- Dailymotion (donghua: SeriesDonghua): el metadata público del
 * player entrega los m3u8 sin bailes --- */

async function exDailymotion(u) {
  let url = String(u || '').trim();
  const m = /dailymotion\.com\/(?:embed\/video|video)\/([a-z0-9]+)/i.exec(url);
  if (!m) throw new Error('Dailymotion sin id');
  const r = await traer('https://www.dailymotion.com/player/metadata/video/' + m[1], {
    timeoutMs: 10000,
    headers: { Referer: 'https://www.dailymotion.com/' }
  });
  if (!r.ok || !r.text) throw new Error('Dailymotion metadata status ' + r.status);
  let j;
  try { j = JSON.parse(r.text); } catch (e) { throw new Error('Dailymotion JSON ilegible'); }
  if (j && j.error) throw new Error('Dailymotion: ' + (j.error.title || j.error.type || 'error'));
  const cualidades = (j && j.qualities) || {};
  let mejor = null;
  for (const clave of ['auto', '1080', '720', '480', '380', '240']) {
    const arr = cualidades[clave] || [];
    for (const f of arr) {
      if (f && f.url && /mpegurl|m3u8/i.test(String(f.type || f.url))) { mejor = f.url; break; }
    }
    if (mejor) break;
  }
  if (!mejor) {
    /* último recurso: cualquier m3u8 en las cualidades */
    for (const q of Object.keys(cualidades)) {
      for (const f of (cualidades[q] || [])) {
        if (f && /\.m3u8/i.test(String(f.url || ''))) { mejor = f.url; break; }
      }
      if (mejor) break;
    }
  }
  if (!mejor) throw new Error('Dailymotion sin m3u8');
  return { url: mejor, mime: 'application/vnd.apple.mpegurl', headers: { Referer: 'https://www.dailymotion.com/' } };
}

/* v0.6.78: Rumble — el embedJS público entrega el manifiesto del video
 * como JSON con las URLs por calidad (probado en vivo: ua.{240..1080} →
 * mp4 del CDN hugh.cdn.rumble.cloud). Los premium responden sin ua. */
async function exRumble(u) {
  const m = /rumble\.com\/embed\/([a-z0-9.]+)/i.exec(String(u || ''));
  if (!m) throw new Error('Rumble sin id');
  const r = await traer('https://rumble.com/embedJS/u3/?request=video&v=' + encodeURIComponent(m[1]), {
    timeoutMs: 12000,
    headers: { Referer: 'https://rumble.com/', Accept: 'application/json' }
  });
  if (!r.ok || !r.text) throw new Error('Rumble HTTP ' + r.status);
  let j;
  try { j = JSON.parse(r.text); } catch (e) { throw new Error('Rumble JSON ilegible'); }
  if (j && j.error) throw new Error('Rumble: ' + String(j.error).slice(0, 80));
  const cualidades = (j && j.ua) || {};
  const claves = Object.keys(cualidades).filter(function (k) { return /^\d+$/.test(k); })
    .sort(function (a, b) { return Number(b) - Number(a); });
  let mejor = '';
  for (const k of claves) {
    const f = cualidades[k];
    const url = Array.isArray(f) ? f[0] : (f && f.url);
    if (url && /^https?:\/\//i.test(String(url))) { mejor = String(url); break; }
  }
  if (!mejor && j && typeof j.u === 'string' && /^https?:\/\//i.test(j.u)) mejor = j.u;
  if (!mejor) throw new Error('Rumble sin video');
  return {
    url: mejor,
    mime: /\.m3u8/i.test(mejor) ? MIME_HLS : 'video/mp4',
    headers: { Referer: 'https://rumble.com/', 'User-Agent': UA }
  };
}

const EXTRACTORES = {
  voe: exVoe, mp4upload: exMp4Upload, mixdrop: exMixdrop, uqload: exUqload,
  streamtape: exStreamtape, yourupload: exYourUpload, upnshare: exUpnshare,
  dood: exDood, okru: exOkru, hexload: exHexload, savefiles: exSavefiles,
  filemoon: exFilemoon, streamwish: exGenerico, lulu: exGenerico, vidhide: exGenerico,
  wolfstream: exWolfstream, multi: exMulti, generic: exGenerico,
  dailymotion: exDailymotion, rumble: exRumble
};

async function abrirServidor(server) {
  if (server.directo) {
    /* v0.6.7: el directo marcado fondo se verifica ANTES de entregarlo:
     * un Range de 2 bytes responde en segundos y destapa aquí, en el
     * resolve, el 403 intermitente del Omega (archive.org) que antes
     * solo se veía dentro del reproductor colgado. Si no responde, se
     * descarta y el reparto cae a los extractores. */
    if (server.fondo === true) {
      const vf = await traer(server.directo.url, {
        headers: Object.assign({ Range: 'bytes=0-1' }, server.directo.headers || {}),
        timeoutMs: 8000
      });
      if (!vf.ok || (vf.status && vf.status >= 400)) {
        throw kino.error('unavailable', 'el directo no respondió (status ' + (vf.status || 0) + ')', {
          userMessage: 'El video directo de este capítulo está caído ahora mismo. Vuelve a abrirlo y elige otro servidor del menú Servidor.'
        });
      }
    }
    return server.directo;
  }
  const fn = EXTRACTORES[server.tipo] || exGenerico;
  return await fn(server.url);
}

function etiquetaDe(server, todos) {
  const base = TIPO_ETIQUETA[server.tipo] || server.nombre || 'Servidor';
  let cuenta = 0;
  let pos = 0;
  for (const x of todos) {
    if (x.tipo === server.tipo) { cuenta++; if (x === server) pos = cuenta; }
  }
  const nombre = cuenta <= 1 ? base : base + ' ' + pos;
  return nombre + (server.sufijo || '');
}

/* El corazón del resolve: prueba los servidores en orden (el preferido primero)
 * y arma las alternativas como ref perezosas del menú Servidor. */
async function probarServidores(servers, idx, refDe) {
  if (idx != null && idx >= 0) {
    const server = servers[idx];
    if (!server) {
      throw kino.error('not_found', 'servidor ' + idx + ' no existe', {
        userMessage: 'Ese servidor ya no está en este capítulo. Vuelve a abrirlo.'
      });
    }
    const st = await abrirServidor(server);
    const out = { url: st.url, label: etiquetaDe(server, servers), expiresInSeconds: 1800 };
    if (st.mime) out.mime = st.mime;
    out.headers = st.headers || { Referer: origenDe(server.url) + '/', 'User-Agent': UA };
    return out;
  }
  const preferido = String(configDe('servidor') || 'auto');
  const orden = servers.map(function (s, i) { return i; }).sort(function (a, b) {
    const pa = servers[a].tipo === preferido ? 0 : 1;
    const pb = servers[b].tipo === preferido ? 0 : 1;
    /* v0.6.7: un directo marcado fondo (el Omega de mytsumi, un
     * archive.org con su 403 intermitente) va PRIMERO, detrás solo
     * del preferido, y antes de entregarlo lo verifica abrirServidor
     * con un Range de 2 bytes: si está caído se descarta en segundos
     * y el reparto sigue con los extractores. En la 0.6.5/0.6.6 iba
     * al final tras ok.ru y filemoon, que en el teléfono fallan
     * lento (la captura de filemoon tarda ~25 s): el tiempo del
     * resolve se agotaba antes de llegar al directo y no abría
     * nada. */
    const oa = servers[a].fondo === true ? 1 : (TIPO_ORDEN[servers[a].tipo] || 20);
    const ob = servers[b].fondo === true ? 1 : (TIPO_ORDEN[servers[b].tipo] || 20);
    return pa - pb || oa - ob || a - b;
  });
  const fallas = [];
  /* v0.9.50 «EL ERROR CON DNI»: servers VACÍO no es «ningún servidor
   * abrió» (no se intentó ninguno): la página no DECLARÓ servidores y
   * la captura tampoco vio video — el mensaje dice ESA verdad. */
  if (!servers.length) {
    throw kino.error('unavailable', 'ningún servidor declarado', {
      userMessage: 'Esta fuente no declaró servidores para este episodio y la captura del navegador tampoco vio video. Prueba otro episodio u otra fuente.'
    });
  }
  for (const i of orden) {
    if (queda() < 3000) { fallas.push('se acabó el tiempo'); break; }
    const server = servers[i];
    try {
      const st = await abrirServidor(server);
      const out = { url: st.url, label: etiquetaDe(server, servers), expiresInSeconds: 1800 };
      if (st.mime) out.mime = st.mime;
      out.headers = st.headers || { Referer: origenDe(server.url) + '/', 'User-Agent': UA };
      const alts = [];
      const usados = {};
      usados[i] = true;
      for (const j of orden) {
        if (usados[j] || alts.length >= 8) continue;
        alts.push({ label: etiquetaDe(servers[j], servers), ref: refDe(j) });
      }
      if (alts.length) out.alternatives = alts;
      log('resolve OK:', out.label, '+', alts.length, 'alternativas');
      return out;
    } catch (e) {
      const msj = (e && e.message) || String(e);
      fallas.push(etiquetaDe(server, servers) + ': ' + msj);
      log('servidor falló:', msj);
    }
  }
  throw kino.error('unavailable', 'ningún servidor (' + fallas.slice(0, 4).join('; ') + ')', {
    userMessage: 'Ningún servidor abrió el video. Prueba de nuevo más tarde o elige otro capítulo.'
  });
}

/* ---------- lector del __data.json de AnimeAV1 ---------- */

function leerDataJson(texto) {
  let raiz;
  try { raiz = JSON.parse(texto); } catch (e) { return null; }
  const nodos = raiz && Array.isArray(raiz.nodes) ? raiz.nodes : [];
  let plano = null;
  for (const n of nodos) {
    if (n && n.type === 'data' && Array.isArray(n.data) && n.data.length > 2) {
      if (!plano || n.data.length > plano.length) plano = n.data;
    }
  }
  if (!plano || !plano.length) return null;
  function casilla(i) {
    const v = plano[i];
    if (v === undefined) return i;
    if (Array.isArray(v) || (v && typeof v === 'object')) return profundo(v);
    return v;
  }
  function profundo(v) {
    if (typeof v === 'number') return casilla(v);
    if (Array.isArray(v)) return v.map(profundo);
    if (v && typeof v === 'object') {
      const o = {};
      for (const k of Object.keys(v)) o[k] = profundo(v[k]);
      return o;
    }
    return v;
  }
  const primero = plano[0];
  if (!(primero && typeof primero === 'object')) return null;
  return profundo(primero);
}

/* ---------- caché en memoria del runtime ---------- */

const _datos = new Map();
async function datosDe(camino) {
  if (_datos.has(camino)) return _datos.get(camino);
  const r = await traer(BASE_AV1 + camino);
  if (!r.ok) return null;
  const raiz = leerDataJson(r.text);
  if (!raiz) return null;
  if (_datos.size > 80) _datos.clear();
  _datos.set(camino, raiz);
  return raiz;
}

/* ---------- catálogo de AnimeAV1 ---------- */

async function catalogoDatos(params, pagina) {
  const partes = [];
  const p = params || {};
  if (p.busqueda) partes.push('search=' + encodeURIComponent(p.busqueda));
  if (p.orden) partes.push('order=' + encodeURIComponent(p.orden));
  if (p.categoria) partes.push('category=' + encodeURIComponent(p.categoria));
  if (p.genero) partes.push('genre=' + encodeURIComponent(p.genero));
  const num = Math.max(1, parseInt(String(pagina || '1'), 10) || 1);
  if (num > 1) partes.push('page=' + num);
  const camino = '/catalogo/__data.json' + (partes.length ? '?' + partes.join('&') : '');
  const r = await traer(BASE_AV1 + camino);
  if (!r.ok) {
    log('catálogo: AnimeAV1 respondió ' + r.status);
    noRespondio(r.status);
  }
  const raiz = leerDataJson(r.text);
  if (!raiz || !Array.isArray(raiz.results)) {
    log('catálogo: datos ilegibles');
    noRespondio(0);
  }
  return raiz;
}

function cover(id) {
  return CDN_AV1 + '/covers/' + id + '.jpg';
}

function backdropDe(id) {
  return CDN_AV1 + '/backdrops/' + id + '.jpg';
}

function captura(id, n) {
  return CDN_AV1 + '/screenshots/' + id + '/' + n + '.jpg';
}

function itemDeCatalogo(res) {
  const slug = String(res && res.slug ? res.slug : '').trim();
  if (!slug || !(res && res.id != null)) return null;
  const cat = res.category && typeof res.category === 'object' ? res.category : null;
  const item = {
    id: slug,
    ref: 'av1:' + slug,
    title: limpio(res.title) || slugATitulo(slug),
    kind: cat && cat.malId === 'Movie' ? 'movie' : 'series',
    poster: cover(res.id),
    backdrop: backdropDe(res.id)
  };
  const sinopsis = limpio(res.synopsis);
  if (sinopsis) item.overview = sinopsis.slice(0, 250);
  const anho = String(res.startDate || '').slice(0, 4);
  if (/^\d{4}$/.test(anho)) item.year = anho;
  return item;
}

function itemsDeCatalogo(raiz) {
  const items = [];
  const vistos = new Set();
  for (const res of raiz.results) {
    const item = itemDeCatalogo(res);
    if (!item || vistos.has(item.ref)) continue;
    vistos.add(item.ref);
    items.push(item);
  }
  return items;
}

/* ---------- registro de fuentes ---------- */

const FUENTES = {};
function registrarFuente(f) { FUENTES[f.id] = f; }

/* ---------- fuente: AnimeAV1 ---------- */

function idiomasPreferidos() {
  const c = String(configDe('idioma') || 'auto');
  if (c === 'sub') return ['SUB'];
  if (c === 'dub') return ['DUB'];
  if (c === 'dub-sub') return ['DUB', 'SUB'];
  return ['SUB', 'DUB'];
}

registrarFuente({
  id: 'av1',
  etiqueta: 'AnimeAV1',

  async buscar(q, query) {
    const intentos = [];
    const meter = (s) => { const t = String(s || '').trim(); if (t && intentos.indexOf(t) === -1) intentos.push(t); };
    meter(q);
    if (query) {
      meter(query.originalTitle);
      for (const alt of (query.altTitles || []).slice(0, 5)) meter(alt);
    }
    for (const intento of intentos) {
      const raiz = await catalogoDatos({ busqueda: intento }, 1);
      let items = itemsDeCatalogo(raiz);
      if (!items.length) continue;
      if (query && (query.type === 'movie' || query.type === 'series')) {
        items = items.slice().sort((a, b) => (a.kind === query.type ? 0 : 1) - (b.kind === query.type ? 0 : 1));
      }
      return items.slice(0, 20);
    }
    return [];
  },

  async portada(solo) {
    let defs = [
      { id: 'av1-row-eps', titulo: 'Últimos episodios', ref: 'av1-ultimos-eps', episodios: true },
      { id: 'av1-latest', titulo: 'Últimos agregados', ref: 'av1-latest', params: { orden: 'latest_added' } },
      { id: 'av1-populares', titulo: 'Populares', ref: 'av1-populares', params: { orden: 'popular' } },
      { id: 'av1-score', titulo: 'Mejor puntuados', ref: 'av1-score', params: { orden: 'score' } },
      /* v0.6.39 «El inventario»: la fila estaba huérfana — el hoja la
       * sabía paginar (paramsDeFila la reconoce) pero la portada nunca
       * la ofrecía. El catálogo completo: 50 páginas × 20 (sonda v94). */
      { id: 'av1-catalogo', titulo: 'Catálogo completo · AnimeAV1', ref: 'av1-catalogo' },
      { id: 'av1-peliculas', titulo: 'Películas', ref: 'av1-peliculas', params: { categoria: 'pelicula' } },
      { id: 'av1-gen-accion', titulo: 'Acción', ref: 'av1-gen:accion', params: { genero: 'accion' } },
      { id: 'av1-gen-fantasia', titulo: 'Fantasía', ref: 'av1-gen:fantasia', params: { genero: 'fantasia' } }
    ];
    /* v0.6.26: en «Todas» (y el home de Kino) solo se consulta el
     * núcleo — Kino limita las peticiones por llamada (60) y la
     * fan-out completa de las diez fuentes lo reventaba (la 0.6.25
     * murió así en el teléfono). */
    if (solo === true) {
      const nucleo = NUCLEO_TODAS.av1;
      if (nucleo) defs = defs.filter(function (d) { return nucleo.indexOf(d.id) >= 0; });
    }
    const filas = [];
    for (let i = 0; i < defs.length; i += FILAS_EN_PARALELO) {
      const lote = defs.slice(i, i + FILAS_EN_PARALELO);
      const hechas = await Promise.all(lote.map(async (def) => {
        try {
          if (def.episodios) return await filaEpisodios(def);
          const raiz = await catalogoDatos(def.params, 1);
          const items = itemsDeCatalogo(raiz).slice(0, 20);
          if (!items.length) return null;
          return { id: def.id, title: def.titulo, ref: def.ref, items: items };
        } catch (e) {
          log('fila «' + def.titulo + '» falló', (e && e.message) || String(e));
          return null;
        }
      }));
      for (const fila of hechas) if (fila) filas.push(fila);
    }
    if (!filas.length) {
      throw kino.error('unavailable', 'AnimeAV1 no armó ninguna fila', {
        userMessage: 'AnimeAV1 no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    return filas;
  },

  async hoja(ref, cursor) {
    if (ref === 'av1-ultimos-eps') {
      const items = await itemsUltimosEps();
      if (!items.length) return { items: [], next: null };
      return { items: items, next: null };
    }
    const params = paramsDeFila(ref);
    if (!params) return null;
    const raiz = await catalogoDatos(params, cursor);
    const items = itemsDeCatalogo(raiz);
    let next = undefined;
    const pag = raiz.pagination && typeof raiz.pagination === 'object' ? raiz.pagination : null;
    if (pag && pag.currentPage < pag.totalPages) next = String(pag.currentPage + 1);
    else if (!pag && items.length >= 20) next = String((Math.max(1, parseInt(String(cursor || '1'), 10) || 1)) + 1);
    return { items: items, next: next };
  },

  async detalle(slug) {
    const raiz = await datosDe('/media/' + slug + '/__data.json');
    const media = raiz && raiz.media && typeof raiz.media === 'object' ? raiz.media : null;
    if (!media || !media.title) return null;
    const out = { title: String(media.title) };
    if (media.id != null) {
      out.poster = cover(media.id);
    }
    if (media.synopsis) out.overview = limpio(media.synopsis).slice(0, 400);
    if (media.startDate) out.year = String(media.startDate).slice(0, 4);
    if (Array.isArray(media.genres)) {
      const g = media.genres.map((x) => (x && x.name ? String(x.name) : '')).filter(Boolean);
      if (g.length) out.genres = g.slice(0, 5);
    }
    if (typeof media.score === 'number' && media.score > 0 && media.score <= 10) {
      out.rating = Math.round(media.score * 100) / 100;
    }
    if (typeof media.malId === 'number' && media.malId > 0) out.ids = { mal: media.malId };
    return out;
  },

  async episodios(slug) {
    const raiz = await datosDe('/media/' + slug + '/__data.json');
    const media = raiz && raiz.media && typeof raiz.media === 'object' ? raiz.media : null;
    if (!media || !Array.isArray(media.episodes)) {
      throw kino.error('not_found', 'AnimeAV1 no entregó la serie', {
        userMessage: 'No se pudieron leer los episodios de esta serie en AnimeAV1'
      });
    }
    const mediaId = media.id != null ? media.id : null;
    const vistos = new Set();
    const episodios = [];
    for (const e of media.episodes) {
      const n = e && typeof e.number === 'number' ? e.number : 0;
      if (n < 1 || n > 99999 || vistos.has(n)) continue;
      vistos.add(n);
      let temporada = 1;
      if (e && typeof e.season === 'number' && e.season >= 1 && e.season <= 999) temporada = e.season;
      const ep = {
        season: temporada,
        number: n,
        title: (e && e.title && limpio(e.title)) || 'Episodio ' + n,
        ref: 'av1:' + slug + ':' + n
      };
      if (mediaId != null) ep.still = captura(mediaId, n);
      if (e && e.synopsis) ep.overview = limpio(e.synopsis).slice(0, 250);
      episodios.push(ep);
    }
    episodios.sort((a, b) => a.season - b.season || a.number - b.number);
    const serie = { title: String(media.title || slugATitulo(slug)) };
    if (mediaId != null) serie.poster = cover(mediaId);
    if (media.synopsis) serie.overview = limpio(media.synopsis).slice(0, 400);
    return { series: serie, episodes: episodios };
  },

  async resolver(slug, ep, idx) {

    const n = ep || 1;
    const raiz = await datosDe('/media/' + slug + '/' + n + '/__data.json');
    if (!raiz) {
      throw kino.error('not_found', 'AnimeAV1 no entregó los datos del episodio', {
        userMessage: 'No se pudieron leer los datos de este episodio en AnimeAV1'
      });
    }
    const grupos = raiz.embeds && typeof raiz.embeds === 'object' ? raiz.embeds : {};
    const servers = [];
    const vistosUrl = new Set();
    const preferidos = idiomasPreferidos();
    const estricto = preferidos.length === 1;
    const claves = [];
    for (const idioma of preferidos) {
      if (grupos[idioma]) claves.push(idioma);
    }
    if (!estricto) {
      for (const idioma of Object.keys(grupos)) {
        if (preferidos.indexOf(idioma) === -1) claves.push(idioma);
      }
    }
    for (const idioma of claves) {
      const lista = grupos[idioma];
      if (!Array.isArray(lista)) continue;
      for (const e of lista) {
        if (!e || typeof e.url !== 'string' || e.url.indexOf('http') !== 0) continue;
        if (vistosUrl.has(e.url)) continue;
        vistosUrl.add(e.url);
        const nombre = String(e.server || 'Servidor');
        const z = /https?:\/\/player\.zilla-networks\.com\/play\/([A-Za-z0-9_-]+)/.exec(e.url);
        let directo = null;
        let tipo = null;
        if (z) {
          tipo = 'zilla';
          directo = { url: 'https://player.zilla-networks.com/m3u8/' + z[1], mime: MIME_HLS, headers: { Referer: BASE_AV1 + '/' } };
        } else if (/\.m3u8(\?|$)/i.test(e.url)) {
          tipo = 'directo';
          directo = { url: e.url, mime: MIME_HLS, headers: { Referer: BASE_AV1 + '/' } };
        } else if (/\.mp4(\?|$)/i.test(e.url)) {
          tipo = 'directo';
          directo = { url: e.url, mime: 'video/mp4' };
        } else {
          tipo = detectarTipo(nombre, e.url);
        }
        if (!tipo) continue;
        servers.push({ nombre: nombre, url: e.url, tipo: tipo, directo: directo, sufijo: ' (' + idioma + ')' });
      }
    }
    if (!servers.length) {
      throw kino.error('not_found', 'AnimeAV1: sin reproductores', {
        userMessage: 'Este episodio no tiene reproductores en AnimeAV1.'
      });
    }
    return await probarServidores(servers, idx, function (i) {
      return 'av1:' + slug + ':' + n + ':' + i;
    });
  }
});

/* ---------- filas del home de AnimeAV1 ---------- */

async function itemsUltimosEps() {
  const datos = await datosDe('/__data.json');
  const lista = datos && Array.isArray(datos.latestEpisodes) ? datos.latestEpisodes : [];
  const items = [];
  const vistos = new Set();
  for (const e of lista) {
    const m = e && e.media;
    if (!m || m.id == null || !m.slug || !m.title) continue;
    if (vistos.has(m.slug)) continue;
    vistos.add(m.slug);
    const cat = m.category && typeof m.category === 'object' ? m.category : null;
    const item = {
      id: m.slug,
      ref: 'av1:' + m.slug,
      title: limpio(m.title),
      kind: cat && cat.malId === 'Movie' ? 'movie' : 'series',
      poster: cover(m.id)
    };
    if (typeof e.number === 'number' && e.number >= 1) {
      item.badges = ['EP ' + e.number];
      item.backdrop = captura(m.id, e.number);
    } else {
      item.backdrop = backdropDe(m.id);
    }
    if (m.synopsis) item.overview = limpio(m.synopsis).slice(0, 250);
    const anho = String(m.startDate || '').slice(0, 4);
    if (/^\d{4}$/.test(anho)) item.year = anho;
    if (m.mature === true) item.adult = true;
    items.push(item);
  }
  return items;
}

async function filaEpisodios(def) {
  const items = await itemsUltimosEps();
  if (!items.length) return null;
  const fila = { id: def.id, title: def.titulo, items: items.slice(0, 20) };
  if (def.ref) fila.ref = def.ref;
  return fila;
}

function paramsDeFila(ref) {
  const r = String(ref || '');
  if (r === 'av1-catalogo') return {};
  if (r === 'av1-latest') return { orden: 'latest_added' };
  if (r === 'av1-populares') return { orden: 'popular' };
  if (r === 'av1-score') return { orden: 'score' };
  if (r === 'av1-peliculas') return { categoria: 'pelicula' };
  if (r.indexOf('av1-gen:') === 0) return { genero: r.slice(8) };
  return null;
}

/* ---------- fuente: MonosChinos ---------- */

const MC_TIPO_RE = />\s*(Anime|Ova|OVA|Pel[ií]cula(?: 1080p)?|Especial|Corto|Ona|ONA|Donghua|Sin Censura|PREESTRENO|Audio Japon[eé]s)\s*</i;

function mcImagen(u) {
  const url = String(u || '');
  if (!url || /anime\.png|capblank|placeholder/i.test(url)) return '';
  let abs = url;
  if (!/^https?:\/\//i.test(abs)) abs = abs.charAt(0) === '/' ? BASE_MC + abs : BASE_MC + '/' + abs;
  abs = abs.replace(/[?#].*$/, '');
  let m = /\/assets\/thumbs\/imagen\/([^/]+)$/i.exec(abs);
  if (m) {
    let nombre = m[1].replace(/\.(webp|jpg|jpeg|png)$/i, '').replace(/\.(webp|jpg|jpeg|png)$/i, '');
    return BASE_MC + '/assets/img/serie/imagen/' + nombre + '.jpg';
  }
  m = /\/assets\/thumbs\/portada\/([^/]+)$/i.exec(abs);
  if (m) {
    let nombre = m[1].replace(/\.(webp|jpg|jpeg|png)$/i, '').replace(/\.(webp|jpg|jpeg|png)$/i, '');
    return BASE_MC + '/assets/img/serie/portada/' + nombre + '.jpg';
  }
  return abs.replace(/\.jpg\.webp$/i, '.jpg').replace(/\.webp$/i, '.jpg');
}

async function traerMc(camino, timeoutMs) {
  return await traer(BASE_MC + camino, { headers: { Referer: BASE_MC + '/' }, timeoutMs: timeoutMs || 10000 });
}

async function traerJsonMc(url) {
  const r = await traer(url, {
    headers: { Accept: 'application/json, */*', 'X-Requested-With': 'XMLHttpRequest', Referer: BASE_MC + '/' },
    timeoutMs: 10000
  });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const texto = r.text.trim();
  if (!texto || (texto.charAt(0) !== '{' && texto.charAt(0) !== '[')) throw new Error('respuesta no JSON');
  return JSON.parse(texto);
}

function mcTarjetas(html, opciones) {
  const peliculas = !!(opciones && opciones.peliculas);
  const items = [];
  const vistos = {};
  const re = /<article[\s\S]*?<\/article>/gi;
  let m;
  while ((m = re.exec(String(html || '')))) {
    const caja = m[0];
    const hm = /href=["']([^"']*\/anime\/([^"'\/?#]+))["']/i.exec(caja);
    if (!hm) continue;
    const slug = hm[2];
    if (!slug || vistos[slug]) continue;
    vistos[slug] = true;
    let titulo = '';
    const al = /alt=(?:"([^"]+)"|'([^']+)')/i.exec(caja);
    if (al) titulo = decHtml(al[1] || al[2]).replace(/\s+/g, ' ').trim();
    if (!titulo || /\.\.\.$/.test(titulo)) {
      const h3 = /<h3[^>]*>([^<]{2,220})/i.exec(caja);
      if (h3) {
        const t = decHtml(h3[1]).replace(/\s+/g, ' ').trim();
        if (t && !/\.\.\.$/.test(t)) titulo = t;
        else if (!titulo) titulo = t.replace(/\.\.\.$/, '').trim();
      }
    }
    if (!titulo || titulo.length < 2) titulo = slugATitulo(slug);
    titulo = titulo.replace(/\s*\.\.\.\s*$/, '').trim();
    let poster = '';
    const ds = /data-src=["']([^"']+)["']/i.exec(caja);
    if (ds) poster = mcImagen(ds[1]);
    const tm = MC_TIPO_RE.exec(caja);
    const ym = />\s*((?:19|20)\d{2})\s*</.exec(caja);
    const esPeli = peliculas || !!(tm && /^pel/i.test(tm[1]));
    const item = {
      id: 'mc-' + slug,
      ref: esPeli ? 'mc:' + slug + ':1' : 'mc:' + slug,
      title: titulo.slice(0, 200),
      kind: esPeli ? 'movie' : 'series'
    };
    if (poster) item.poster = poster;
    if (ym) item.year = ym[1];
    items.push(item);
  }
  return items;
}

function mcInfoSerie(html, slug) {
  const serie = { title: slugATitulo(slug) };
  const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html);
  if (h1) serie.title = limpio(h1[1]) || serie.title;
  const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(html) ||
    /content=["']([^"']+)["'][^>]*property=["']og:image["']/i.exec(html);
  if (og) serie.poster = mcImagen(og[1]);
  if (!serie.poster) {
    const ds = /data-src=["']([^"']*\/assets\/(?:img|thumbs)\/[^"']+)["']/i.exec(html);
    if (ds) serie.poster = mcImagen(ds[1]);
  }
  const sin = /Sinopsis[\s\S]{0,300}<p[^>]*>([^<]{20,1500})<\/p>/i.exec(html);
  if (sin) serie.overview = decHtml(sin[1]).replace(/\s+/g, ' ').trim().slice(0, 2000);
  else {
    const ogd = /property=["']og:description["'][^>]*content=["']([^"']+)["']/i.exec(html);
    if (ogd) {
      const tx = decHtml(ogd[1]).replace(/^Ver[\s\S]*?MonosChinos\.?\s*/i, '').replace(/\s+/g, ' ').trim();
      if (tx.length >= 40) serie.overview = tx.slice(0, 2000);
    }
  }
  const ym = /(?:A[nñ]o|Estreno|Fecha|Emitido)[^0-9<]{0,60}((?:19|20)\d{2})/i.exec(html);
  if (ym) serie.year = ym[1];
  const generos = [];
  const gre = /\/genero\/([a-z0-9-]+)"/g;
  let g;
  while ((g = gre.exec(html)) && generos.length < 5) {
    if (generos.indexOf(g[1]) === -1) generos.push(g[1]);
  }
  if (generos.length) serie.genres = generos;
  return serie;
}

function mcSiguientePagina(html, pagina) {
  return new RegExp('[?&;]p=' + (pagina + 1) + '(?![0-9])').test(String(html || ''));
}

 * 'multi', que abre con el navegador oculto: la captura pesca el video
 * aunque el player no se deje leer. */
function servidoresDePagina(html) {
  const texto = String(html || '');
  const candidatos = [];
  /* v0.6.3: el iframe perezoso (data-src) también cuenta; algunos players
   * (OtakusTV de vieja escuela, mytsumi) cargan así. */
  const ifRe = /<iframe\b[^>]*?\b(?:data-src|src)\s*=\s*["']([^"']+)["'][^>]*>/gi;
  let m;
  while ((m = ifRe.exec(texto))) candidatos.push({ url: desescapar(m[1]), nombre: '' });
  const dpRe = /\bdata-(?:player|link)\s*=\s*["']([^"']+)["']/gi;
  while ((m = dpRe.exec(texto))) {
    const dec = b64Texto(m[1]).trim();
    if (/^https?:\/\//i.test(dec) && !/\.(?:jpg|jpeg|png|webp|gif)(?:$|\?)/i.test(dec)) {
      candidatos.push({ url: dec, nombre: '' });
    }
  }
  const aRe = /<a\b[^>]*href\s*=\s*["']([^"']*(?:embed|\/e\/|player|videoembed)[^"']*)["'][^>]*>([^<]{0,50})</gi;
  while ((m = aRe.exec(texto))) candidatos.push({ url: m[1], nombre: m[2] });
  const servers = [];
  const vistos = {};
  const propios = /(animejara\.com|henaojara2\.com|otakustv2?\.com|otakustv\.net|animeyt\.(?:cc|one|org)|estrenosanime\.net|ivanime\.(?:top|buzz))/i;
  for (let i = 0; i < candidatos.length; i++) {
    const c = candidatos[i];
    let u = desescapar(String(c.url || '').trim());
    if (u.indexOf('//') === 0) u = 'https:' + u;
    if (!/^https?:\/\//i.test(u)) continue;
    if (propios.test(u)) continue;
    const tipo = detectarTipo(c.nombre, u);
    if (!tipo) continue;
    if (tipo === 'generic' && !/embed|\/e\/|player|video|stream/i.test(u)) continue;
    const clave = tipo + '|' + u;
    if (vistos[clave]) continue;
    vistos[clave] = true;
    servers.push({ nombre: String(c.nombre || '').replace(/\s+/g, ' ').trim() || 'Servidor', url: u, tipo: tipo });
  }
  servers.sort(function (a, b) {
    return (TIPO_ORDEN[a.tipo] || 20) - (TIPO_ORDEN[b.tipo] || 20);
  });
  return servers;
}

/* El resolve de las fuentes nuevas: primero los servidores de verdad y, si
 * ninguno abre (o lo único que hay es un multiserver opaco), la captura del
 * episodio entero con el navegador oculto — con el Referer de SU fuente,
 * que algunos players miran quién los manda (v0.6.3). */
async function probarConCaptura(epUrl, servers, idx, refDe, etiqueta, refBase) {
  try {
    return await probarServidores(servers, idx, refDe);
  } catch (e) {
    if (puedeCapturar() && queda() > 8000) {
      try {
        const st = await capturar(epUrl, etiqueta, refBase);
        const out = { url: st.url, label: etiqueta + ' (captura)', expiresInSeconds: 1800 };
        if (st.mime) out.mime = st.mime;
        out.headers = st.headers || { 'User-Agent': UA };
        log('resolve por captura:', etiqueta);
        return out;
      } catch (e2) {
        log('la captura del episodio falló', (e2 && e2.message) || e2);
      }
    }
    throw e;
  }
}

/* v0.6.1: el póster de una tarjeta puede venir en cualquier atributo de
 * carga perezosa; se prueban en orden de prioridad (los data- primero:
 * el src crudo suele ser un marcador de posición). */
function posterEnVentana(ventana) {
  const v = String(ventana || '');
  const atributos = ['data-lazy-src', 'data-src', 'data-original', 'data-litespeed-src', 'src'];
  for (let i = 0; i < atributos.length; i++) {
    const re = new RegExp('\\b' + atributos[i] + '\\s*=\\s*["\']([^"\']*(?:\\.jpe?g|\\.png|\\.webp)[^"\']*)["\']', 'i');
    const m = re.exec(v);
    /* v0.6.5: el src de las tarjetas de EstrenosAnime es el genérico
     * «no_poster.jpg» y el de IvAnime un anime.png de relleno: un
     * atributo así no es póster, es su ausencia. */
    if (m && !/^data:/i.test(m[1]) && !/no_poster|capblank|placeholder/i.test(m[1])) {
      return m[1].indexOf('//') === 0 ? 'https:' + m[1] : m[1];
    }
  }
  /* v0.6.2: último recurso — cualquier URL de imagen con extensión que
   * ande por la ventana, venga del atributo que venga (srcset, data-echo,
   * data-bg…): mejor un póster con acento raro que una tarjeta gris. */
  const libre = /https?:\/\/[^"'\s>]+?\.(?:jpe?g|png|webp)(?:\?[^"'\s>]*)?["'\s>]/i.exec(v);
  if (libre) return libre[0].replace(/["'\s>]+$/, '');
  return '';
}

/* v0.6.1: en algunos listados (EstrenosAnime) la imagen de la tarjeta va
 * ANTES del ancla, fuera de la ventana del <a>: se mira hacia atrás y se
 * toma el <img> más cercano. v0.6.2: la ventana crece a 1500 — en el feed
 * de episodios las insignias SUB/EP N alejan la imagen del ancla y con
 * 600 se quedaba fuera. */
function posterAntesDe(html, idx) {
  const antes = String(html || '').slice(Math.max(0, idx - 1500), idx);
  const tags = antes.match(/<img\b[^>]*>/gi) || [];
  for (let i = tags.length - 1; i >= 0; i--) {
    const p = posterEnVentana(tags[i]);
    if (p) return p;
  }
  return '';
}

/* v0.6.5: los pósters de los listados traen rutas RELATIVAS — se cosen
 * con la base de su fuente en cada llamada (eas/ayt/jara/van/iva), con el
 * absolutizar único de las utilidades. v0.6.6: la 0.6.5 declaró esa
 * función DOS veces (la vieja de utilidades y una nueva junto a los
 * conversores) y Kino compila el plugin como módulo, que no permite
 * redefinir un identificador global: la 0.6.5 no cargó en el teléfono
 * («invalid redefinition of global identifier»). Esta versión deja una
 * sola declaración, la de siempre, que une todos los casos. */

/* v0.6.3: el contenedor mytsumi.com de AnimeYT esconde los players tras un
 * open=1: solo con ese toque entrega botones data-player-url con los
 * enlaces de verdad (y hasta archivos directos .mp4/.m3u8). Sin él la
 * página sale vacía — por eso el sondeo de la 0.6.1 nunca encontraba
 * nada en el teléfono. */
async function aytSondearMytsumi(html) {
  const texto = String(html || '');
  const candidatos = [];
  const vistosUrl = {};
  /* la URL del contenedor puede andar suelta en el JS de la página o
   * dentro de un iframe perezoso; se caza en ambos sitios. */
  const myRe = /https?:\/\/(?:www\.)?mytsumi\.com\/[^"'\s<>]+/gi;
  let m;
  while ((m = myRe.exec(texto)) && candidatos.length < 2) {
    /* v0.6.4: la URL viene con el ampersand numérico (&#038;) y el
     * contenedor rechaza la que no esté limpia — de ahí el vacío del
     * sondeo en la 0.6.3 del teléfono. */
    const u = decHtml(m[0]);
    if (vistosUrl[u]) continue;
    vistosUrl[u] = true;
    candidatos.push(u);
  }
  const ifRe = /<iframe\b[^>]*?\b(?:data-src|src)\s*=\s*["']([^"']*mytsumi[^"']*)["'][^>]*>/gi;
  while ((m = ifRe.exec(texto)) && candidatos.length < 2) {
    let u = desescapar(decHtml(m[1]).trim());
    if (u.indexOf('//') === 0) u = 'https:' + u;
    if (!/^https?:\/\//i.test(u) || vistosUrl[u]) continue;
    vistosUrl[u] = true;
    candidatos.push(u);
  }
  const servers = [];
  const vistos = {};
  const agregar = function (u, nombre, directo, ref) {
    if (!u || u === 'about:blank') return;
    if (u.indexOf('//') === 0) u = 'https:' + u;
    if (!/^https?:\/\//i.test(u)) return;
    if (/\.(?:jpe?g|png|webp|gif)(?:$|\?)/i.test(u)) return;
    if (directo || /\.(?:mp4|m3u8)(?:$|\?)/i.test(u)) {
      /* v0.6.4: los botones de descarga de mytsumi traen depósitos de
       * archivos (mediafire, terabox, gofile…) cuyos enlaces terminan en
       * .mp4 pero son PÁGINAS, no vídeos: no son directos reproducibles. */
      if (/mediafire|terabox|gofile|fireload|1fichier|vikingfile|mega\.nz/i.test(u)) return;
      const clave = 'dir|' + u;
      if (vistos[clave]) return;
      vistos[clave] = true;
      /* v0.6.7: estos directos (el Omega de archive.org y parientes)
       * siguen marcados fondo — pero ya no significa «al final»,
       * sino «verificar antes de aceptar»: intermitentemente
       * responden 403 al reproducir, así que el reparto les pide un
       * Range de 2 bytes primero y van delante de los extractores. */
      servers.push({
        nombre: nombre || 'Directo', url: u, tipo: 'directo', fondo: true,
        directo: { url: u, mime: mimeDe(u), headers: { Referer: ref, 'User-Agent': UA } }
      });
      return;
    }
    const tipo = detectarTipo(nombre, u);
    if (!tipo || tipo === 'generic') return;
    const clave = tipo + '|' + u;
    if (vistos[clave]) return;
    vistos[clave] = true;
    servers.push({ nombre: nombre, url: u, tipo: tipo });
  };
  for (const u of candidatos) {
    if (queda() < 6000) break;
    const abierta = u + (u.indexOf('?') >= 0 ? '&' : '?') + 'open=1';
    try {
      const r = await traer(abierta, { headers: { Referer: u, 'User-Agent': UA }, timeoutMs: 9000 });
      if (!r.ok || !r.text) continue;
      const botonRe = /<button\b[^>]*\bdata-player-url\s*=\s*["']([^"']+)["'][^>]*>/gi;
      while ((m = botonRe.exec(r.text))) {
        const etiqueta = /\bdata-player-label\s*=\s*["']([^"']{0,40})["']/i.exec(m[0]);
        const esVideo = /\bdata-player-kind\s*=\s*["']video["']/i.test(m[0]);
        agregar(desescapar(m[1]), etiqueta ? etiqueta[1] : '', esVideo, abierta);
      }
      const dlRe = /<a\b[^>]*mytsumi-download-button[^>]*>/gi;
      while ((m = dlRe.exec(r.text))) {
        const href = /\bhref\s*=\s*["']([^"']+)["']/i.exec(m[0]);
        const tt = /\btitle\s*=\s*["']([^"']{0,40})["']/i.exec(m[0]);
        if (href) agregar(desescapar(href[1]), tt ? tt[1] : '', /\.(?:mp4|m3u8)(?:$|\?)/i.test(href[1]), abierta);
      }
      if (servers.length) log('sondeo mytsumi:', u, '->', servers.length, 'servidores');
    } catch (e) {
      log('sondeo mytsumi falló:', u, (e && e.message) || e);
    }
  }
  /* v0.6.7: los directos de aquí (el Omega de archive.org) van PRIMERO
   * en la lista: el reparto los verifica con un Range y, si responden,
   * son lo más rápido que hay; si su 403 intermitente aparece, caen en
   * segundos y los extractores siguen detrás. En la 0.6.5/0.6.6 iban
   * al final y en el teléfono el resolve moría antes de tocarlos. */
  servers.sort(function (a, b) {
    const oa = a.tipo === 'directo' ? 0 : (TIPO_ORDEN[a.tipo] || 20);
    const ob = b.tipo === 'directo' ? 0 : (TIPO_ORDEN[b.tipo] || 20);
    return oa - ob;
  });
  return servers;
}

function sinAcentos(s) {
  return String(s || '').toLowerCase()
    .replace(/[áàäâ]/g, 'a').replace(/[éèëê]/g, 'e').replace(/[íìïî]/g, 'i')
    .replace(/[óòöô]/g, 'o').replace(/[úùüû]/g, 'u').replace(/ñ/g, 'n').trim();
}

function titulosParecen(q, titulo) {
  const a = sinAcentos(q);
  const b = sinAcentos(titulo);
  return a.length >= 2 && b.indexOf(a) >= 0;
}

/* ---------- fuente: OtakusTV (otakustv.net) ---------- */

const BASE_OTV = 'https://otakustv2.com';

function otvPoster(slug, clase) {
  return BASE_OTV + '/cdn/img/' + (clase === 'portada' ? 'portada' : 'anime') + '/' + slug + '.webp';
}

function otvTarjetas(html, clase) {
  const re = /<a\b[^>]*href\s*=\s*["'][^"']*\/anime\/([^"\/?#]+)[^>]*>([\s\S]{0,900}?)<\/a>/gi;
  const items = [];
  const vistos = new Set();
  let m;
  while ((m = re.exec(String(html || ''))) && items.length < 40) {
    const slug = m[1];
    if (!slug || vistos.has(slug)) continue;
    vistos.add(slug);
    const ventana = m[2];
    let titulo = '';
    const al = /alt\s*=\s*["']([^"']{2,})["']/i.exec(ventana);
    const tt = /title\s*=\s*["']([^"']{2,})["']/i.exec(ventana);
    if (tt) titulo = decHtml(tt[1]);
    else if (al) titulo = decHtml(al[1]);
    if (!titulo) {
      const h = /<h[1-6][^>]*>([^<]{2,})</i.exec(ventana);
      if (h) titulo = limpio(h[1]);
    }
    if (!titulo || titulo.length < 2) titulo = slugATitulo(slug);
    const item = {
      id: 'otv-' + slug,
      ref: 'otv:' + slug,
      title: titulo.slice(0, 200),
      kind: 'series',
      poster: otvPoster(slug, clase)
    };
    items.push(item);
  }
  return items;
}

/* Los episodios del Inicio: anclas /ver/<slug>-<n> con su capturita al lado. */
function otvEpisodiosDe(html) {
  const re = /<a\b[^>]*href\s*=\s*["'][^"']*\/ver\/([a-z0-9-]+)-(\d+)[^>]*>([\s\S]{0,600}?)<\/a>/gi;
  const items = [];
  const vistos = new Set();
  let m;
  while ((m = re.exec(String(html || ''))) && items.length < 25) {
    const slug = m[1];
    const n = parseInt(m[2], 10);
    if (!slug || !n || vistos.has(slug)) continue;
    vistos.add(slug);
    const ventana = m[3];
    const im = /\/cdn\/img\/episodios\/(\d+)-(\d+)\.webp/i.exec(ventana);
    const item = {
      id: 'otv-ep-' + slug,
      ref: 'otv:' + slug,
      title: slugATitulo(slug),
      kind: 'series',
      poster: otvPoster(slug, 'anime')
    };
    item.badges = ['EP ' + n];
    if (im) item.backdrop = BASE_OTV + '/cdn/img/episodios/' + im[1] + '-' + im[2] + '.webp';
    items.push(item);
  }
  return items;
}

/* v0.6.4: el select #ssel desapareció del capítulo: ahora las opciones
 * viajan en data-dwn, una lista de pares [etiqueta, enlace] con los
 * servidores del episodio (byse, doodstream, voe, mixdrop, mp4upload…).
 * Se cosecha tal cual; mp4upload viene con el enlace pelado (solo el
 * id) y se convierte a su forma embed-, los desconocidos con /f|file/
 * pasan a su forma /e/ y caen al genérico. El #ssel de la escuela
 * vieja queda de respaldo por si vuelve. */
async function otvServersDe(html) {
  const texto = String(html || '');
  const servers = [];
  const vistos = {};
  const agregar = function (nombre, u, permitirGeneric) {
    if (!u) return;
    u = desescapar(decHtml(String(u)));
    if (u.indexOf('//') === 0) u = 'https:' + u;
    if (!/^https?:\/\//i.test(u)) return;
    if (/\.(?:jpe?g|png|webp|gif)(?:$|\?)/i.test(u)) return;
    /* mp4upload pelado (solo el id): su reproductor vive en embed-<id>.html */
    const mp = /^https?:\/\/(?:www\.)?mp4upload\.com\/([a-z0-9]+)\/?$/i.exec(u);
    if (mp) u = 'https://www.mp4upload.com/embed-' + mp[1] + '.html';
    const tipo = detectarTipo(nombre, u);
    if (!tipo) return;
    if (tipo === 'generic') {
      if (!permitirGeneric) return;
      u = u.replace(/\/(?:f|file)\//i, '/e/');
    }
    const clave = tipo + '|' + u;
    if (vistos[clave]) return;
    vistos[clave] = true;
    servers.push({ nombre: String(nombre || '').replace(/\s+/g, ' ').trim() || 'Servidor', url: u, tipo: tipo });
  };
  /* la lista de enlaces del capítulo, de fábrica en el propio HTML */
  const dwnM = /\bdata-dwn\s*=\s*["']([^"']+)["']/i.exec(texto);
  if (dwnM) {
    const lista = decHtml(dwnM[1]);
    const parRe = /\[\s*"([^"]*)"\s*,\s*"(https?:[^"]+)"\s*\]/g;
    let m;
    let n = 0;
    while ((m = parRe.exec(lista)) && n < 10) {
      agregar(m[1], m[2], true);
      n++;
    }
    if (servers.length) {
      log('otv: ' + servers.length + ' enlaces en data-dwn');
      return servers;
    }
  }
  /* respaldo: el select #ssel de la escuela vieja, por si vuelve */
  const selM = /<select\b[^>]*\bid\s*=\s*["']ssel["'][^>]*>([\s\S]*?)<\/select>/i.exec(texto);
  if (!selM) return servers;
  const opciones = [];
  const opRe = /<option\b[^>]*\bvalue\s*=\s*["']([^"']+)["'][^>]*>([^<]{0,60})</gi;
  let m;
  while ((m = opRe.exec(selM[1])) && opciones.length < 12) {
    const id = m[1].trim();
    if (id) opciones.push({ id: id, nombre: m[2].replace(/\s+/g, ' ').trim() });
  }
  if (!opciones.length) return servers;
  log('otv: ' + opciones.length + ' opciones en #ssel');
  /* en lotes paralelos de cinco: son hasta doce consultas chiquitas y el
   * presupuesto del resolve no perdona las colas largas */
  for (let i = 0; i < opciones.length; i += 5) {
    if (queda() < 6000) break;
    const lote = opciones.slice(i, i + 5);
    const rtas = await Promise.all(lote.map(function (o) {
      return traer(BASE_OTV + '/play-video?id=' + encodeURIComponent(o.id), {
        headers: {
          Referer: BASE_OTV + '/',
          'X-Requested-With': 'XMLHttpRequest',
          Accept: 'application/json, text/javascript, */*; q=0.01'
        },
        timeoutMs: 6000
      });
    }));
    for (let j = 0; j < rtas.length; j++) {
      const r = rtas[j];
      if (!r.ok || !r.text) continue;
      const um = /["']url["']\s*:\s*["']([^"']+)["']/.exec(r.text);
      if (!um) continue;
      agregar(lote[j].nombre, um[1], false);
    }
  }
  return servers;
}

/* v0.6.90 «La paciencia de OtakusTV»: el Registro del teléfono (21:55)
 * enseñó la herida — Kino la DEJA pasar, pero el origen revienta: tres
 * «took too long» y un status 520 (Cloudflare: el servidor de origen no
 * respondió). Un solo intento nunca alcanza: reintento ante 520 o
 * silencio, con esperas medidas para no pasarse del tope de 20 s del
 * screenEvent (10 s + 1,5 s de respiro + 8 s). */
/* v0.6.91 «La segunda cuerda de OtakusTV»: el Registro de la 0.6.90
 * (22:11-23:06) mostró que el reintento directo no alcanza — el sitio
 * sigue muriendo (took too long, 520). Le tiende el PUENTE como a dlf:
 * si el directo no sale, la página viaja por el traductor con codetabs
 * y allorigins de rejilla, EN PARALELO. Tiempos medidos para el tope de
 * 20 s del screenEvent: 7 s directo + 11 s de espejos. */
function otvAlternas(url) {
  const s = String(url || '');
  const cola = s.slice(BASE_OTV.length);
  const q = cola.indexOf('?') >= 0 ? '&' : '?';
  return [
    ['traductor', 'https://otakustv2-com.translate.goog' + cola + q + '_x_tr_sl=auto&_x_tr_tl=es&_x_tr_hl=es', 11000],
    ['codetabs', 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(s), 8000],
    ['allorigins', 'https://api.allorigins.win/raw?url=' + encodeURIComponent(s), 8000]
  ];
}
function otvEnfermo(r) {
  if (!r) return true;
  if (!r.ok && r.status === 520) return true;
  if (!r.ok && r.status === 0 && (!r.text || !r.text.length)) return true;
  return false;
}
async function traerOtv(url, opciones) {
  const o = opciones || {};
  /* v0.6.94 «La fila en paralelo»: el registro del teléfono (19 nov,
   * 5:10) sentenció que otv directo MUERTO es la regla, no el accidente
   * (520 o «took too long» SIEMPRE). En fila, el directo era 7 s de
   * espera muerta ANTES del puente: 4+ páginas del inicio en fila se
   * pasaban de los 20 s de Kino («home didn't answer in 20000 ms»).
   * Ahora directo y puente van EN PARALELO y gana el primero bueno; si
   * el directo revive, gana igual (el puente se descarta). */
  let r1 = null;
  const directoD = traer(url, Object.assign({}, o, { timeoutMs: Math.min(o.timeoutMs || 7000, 7000) })).then(function (x) { r1 = x; return x; }).catch(function (e) { r1 = { ok: false, status: 0, text: '', error: e }; return r1; });
  const tandas = otvAlternas(url);
  const puenteD = Promise.all(tandas.map(async function (par) {
    try {
      /* v0.6.95: la pata del traductor de otv también viaja por
       * dlegTraductor (fila única ante Google, rescate ante 429). */
      if (par[0] === 'traductor') return { nombre: par[0], r: await dlegTraductor(par[1], { timeoutMs: par[2], cuerpoSiempre: true, headers: o.headers }) };
      return { nombre: par[0], r: await traer(par[1], { timeoutMs: par[2], cuerpoSiempre: true, headers: o.headers }) };
    } catch (eM) {
      return { nombre: par[0], r: { ok: false, status: 0, text: '', error: eM } };
    }
  }));
  const d1 = await directoD;
  if (!otvEnfermo(d1)) return d1;
  log('otv directo no salió (' + ivaMotivo(d1) + ') — el puente ya corría en paralelo para ' + url);
  const rts = await puenteD;
  for (let i = 0; i < rts.length; i++) {
    const rj = rts[i].r;
    if (rj && rj.ok && rj.text && rj.text.length > 300 && !ivaEsReto(rj.text)) {
      log('otv puente: ' + rts[i].nombre + ' sirvió para ' + url);
      return rj;
    }
  }
  for (let i = 0; i < rts.length; i++) {
    log('otv puente: ' + rts[i].nombre + ' no sirvió (' + ivaMotivo(rts[i].r) + ')');
  }
  return d1; /* el fallo original manda (para el mensaje del Registro). */
}

registrarFuente({
  id: 'otv',
  etiqueta: 'OtakusTV',

  /* Sin buscador público conocido (el ?s= lo ignora): se buscan las primeras
   * páginas del directorio y se filtra por título, sin acentos ni mayúsculas. */
  async buscar(q) {
    const texto = String(q || '').trim();
    if (texto.length < 2) return [];
    const paginas = await Promise.all([1, 2, 3, 4].map(async (p) => {
      try {
        const r = await traerOtv(BASE_OTV + '/animes?pag=' + p, { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 9000 });
        return r.ok ? otvTarjetas(r.text, 'anime') : [];
      } catch (e) { return []; }
    }));
    const out = [];
    const vistos = new Set();
    for (const items of paginas) {
      for (const it of items) {
        if (vistos.has(it.ref)) continue;
        vistos.add(it.ref);
        if (titulosParecen(texto, it.title)) {
          it.badges = ['OtakusTV'];
          out.push(it);
        }
      }
    }
    return out.slice(0, 25);
  },

  async portada() {
    const tareas = [
      (async () => {
        const r = await traerOtv(BASE_OTV + '/en-emision', { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000 });
        const items = otvTarjetas(r.text, 'portada').slice(0, 20);
        /* v0.6.89: los flecos silenciosos se nombran — si el sitio
         * cambió su HTML o la red revienta, el Registro lo guarda. */
        if (!items.length) log('otv fila «En emisión»: ' + motivoDeR(r) + ', ' + (r && r.text ? r.text.length + ' letras' : 'sin cuerpo') + ', 0 tarjetas');
        return items.length ? { id: 'otv-emision', title: 'En emisión · OtakusTV', ref: 'otv-emision', items: items } : null;
      })(),
      (async () => {
        const r = await traerOtv(BASE_OTV + '/', { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000 });
        const items = otvEpisodiosDe(r.text).slice(0, 20);
        if (!items.length) log('otv fila «Últimos episodios»: ' + motivoDeR(r) + ', ' + (r && r.text ? r.text.length + ' letras' : 'sin cuerpo') + ', 0 tarjetas');
        return items.length ? { id: 'otv-eps', title: 'Últimos episodios · OtakusTV', ref: 'otv-eps', items: items } : null;
      })(),
      (async () => {
        const r = await traerOtv(BASE_OTV + '/animes?pag=1', { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000 });
        const items = otvTarjetas(r.text, 'anime').slice(0, 20);
        if (!items.length) log('otv fila «Directorio»: ' + motivoDeR(r) + ', ' + (r && r.text ? r.text.length + ' letras' : 'sin cuerpo') + ', 0 tarjetas');
        return items.length ? { id: 'otv-animes', title: 'Directorio · OtakusTV', ref: 'otv-animes', items: items } : null;
      })()
    ];
    const rtas = await Promise.all(tareas.map((t) => t.catch((e) => { log('otv fila', (e && e.message) || e); return null; })));
    const filas = [];
    for (const fila of rtas) if (fila) filas.push(fila);
    return filas;
  },

  async hoja(ref, cursor) {
    const num = Math.max(1, parseInt(String(cursor || '1'), 10) || 1);
    if (ref === 'otv-emision') {
      const r = await traerOtv(BASE_OTV + '/en-emision', { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000 });
      const items = otvTarjetas(r.text, 'portada').slice(0, 40);
      return { items: items, next: null };
    }
    if (ref === 'otv-eps') {
      const r = await traerOtv(BASE_OTV + '/', { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000 });
      const items = otvEpisodiosDe(r.text).slice(0, 40);
      return { items: items, next: null };
    }
    if (ref === 'otv-animes') {
      const r = await traerOtv(BASE_OTV + '/animes?pag=' + num, { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000 });
      const items = otvTarjetas(r.text, 'anime');
      if (!items.length) return { items: [], next: null };
      return { items: items.slice(0, 40), next: String(num + 1) };
    }
    return null;
  },

  async detalle(slug) {
    const r = await traer(BASE_OTV + '/anime/' + slug, { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000 });
    if (!r.ok || !r.text) return null;
    const serie = { title: slugATitulo(slug) };
    const h = /<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i.exec(r.text);
    if (h) serie.title = limpio(h[1]) || serie.title;
    const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(r.text) ||
      /content=["']([^"']+)["'][^>]*property=["']og:image["']/i.exec(r.text);
    if (og) serie.poster = og[1];
    if (!serie.poster) serie.poster = otvPoster(slug, 'portada');
    const sinM = /<p[^>]*>([^<]{30,600})<\/p>/i.exec(r.text);
    if (sinM) serie.overview = limpio(sinM[1]).slice(0, 400);
    return serie;
  },

  async episodios(slug) {
    const r = await traer(BASE_OTV + '/anime/' + slug, { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000 });
    if (!r.ok || !r.text) {
      throw kino.error('unavailable', 'OtakusTV no entregó la serie', {
        userMessage: 'OtakusTV no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    const re = /\/ver\/([a-z0-9-]+)-(\d+)/gi;
    const numeros = new Set();
    let m;
    while ((m = re.exec(r.text))) {
      if (m[1] === slug) numeros.add(parseInt(m[2], 10));
    }
    if (!numeros.size) {
      throw kino.error('not_found', 'OtakusTV: 0 capítulos', {
        userMessage: 'No se pudieron leer los capítulos de esta serie en OtakusTV.'
      });
    }
    const lista = [];
    for (const n of numeros) {
      if (n < 1 || n > 9999) continue;
      lista.push({ season: 1, number: n, ref: 'otv:' + slug + ':' + n, title: 'Episodio ' + n });
    }
    lista.sort((a, b) => a.number - b.number);
    return { series: { title: slugATitulo(slug) }, episodes: lista };
  },

  async resolver(slug, n, idx) {
    const num = n || 1;
    const r = await traer(BASE_OTV + '/ver/' + slug + '-' + num, { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000 });
    if (!r.ok || !r.text) {
      throw kino.error('not_found', 'OtakusTV no entregó el episodio', {
        userMessage: 'No se pudo abrir este episodio en OtakusTV.'
      });
    }
    /* v0.6.4: primero los enlaces de data-dwn (la puerta nueva del
     * capítulo) — los embeds de verdad sin tocar nada; si la puerta
     * cambia, quedan los iframes legibles y la captura del navegador
     * oculto. */
    const servers = (await otvServersDe(r.text)).concat(servidoresDePagina(r.text));
    return await probarConCaptura(BASE_OTV + '/ver/' + slug + '-' + num, servers, idx, function (i) {
      return 'otv:' + slug + ':' + num + ':' + i;
    }, 'OtakusTV', BASE_OTV);
  }
});

/* ---------- fuente: AnimeYT (animeyt.cc) ---------- */

const BASE_AYT = 'https://animeyt.cc';

function aytTarjetas(html) {
  /* v0.6.7: las películas de AnimeYT viven en fichas /pelicula/<slug>/ y
   * sus listados (la fila «Películas», la búsqueda) las traen así; con
   * el patrón de solo /tv|anime/ la fila salía vacía en el teléfono. */
  const re = /<a\b[^>]*href\s*=\s*["'][^"']*\/(?:tv|anime|pelicula)\/([^"\/?#]+)[^>]*>([\s\S]{0,900}?)<\/a>/gi;
  const items = [];
  const vistos = new Set();
  let m;
  while ((m = re.exec(String(html || ''))) && items.length < 40) {
    const slug = m[1];
    if (!slug || /^(?:page|anime|tv|peliculas|movies)$/i.test(slug) || vistos.has(slug)) continue;
    vistos.add(slug);
    const ventana = m[2];
    let titulo = '';
    const al = /alt\s*=\s*["']([^"']{2,})["']/i.exec(ventana);
    const tt = /title\s*=\s*["']([^"']{2,})["']/i.exec(ventana);
    if (tt) titulo = decHtml(tt[1]);
    else if (al) titulo = decHtml(al[1]);
    if (!titulo) {
      const h = /<h[1-6][^>]*>([\s\S]{1,200}?)<\/h[1-6]>/i.exec(ventana);
      if (h) titulo = limpio(h[1]);
    }
    if (!titulo || titulo.length < 2) titulo = slugATitulo(slug);
    const item = {
      id: 'ayt-' + slug,
      ref: 'ayt:' + slug,
      title: titulo.slice(0, 200),
      kind: /pel[íi]cula|movie/i.test(ventana) ? 'movie' : 'series'
    };
    /* v0.6.1: póster con atributos de carga perezosa en orden de prioridad
     * (antes solo src|data-src y las tarjetas quedaban grises). v0.6.2:
     * si la imagen no vive dentro del ancla, se mira hacia atrás, que
     * algunos listados la dejan antes del <a>. */
    let poster = posterEnVentana(ventana);
    if (!poster) poster = posterAntesDe(String(html || ''), m.index);
    /* v0.6.5: pósters con ruta relativa, cosidos con la base. */
    if (poster) item.poster = absolutizar(poster, BASE_AYT);
    const ym = /\b(19\d{2}|20\d{2})\b/.exec(ventana);
    if (ym) item.year = ym[1];
    items.push(item);
  }
  return items;
}

/* v0.6.7: las fichas de AnimeYT pueden ser de serie (/tv/<slug>/) o de
 * película (/pelicula/<slug>/): la fila «Películas» y la búsqueda traen
 * de las dos clases, así que se prueba primero la de serie y, si el
 * sitio no la conoce, la de película. Devuelve la respuesta que tenga
 * cuerpo (o la primera, para que el error hable de la serie). */
async function aytFichaDe(slug) {
  let r = await traer(BASE_AYT + '/tv/' + slug, { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 10000 });
  if (r.ok && r.text) return r;
  /* v0.9.47: la variante con barra final — el WordPress de AnimeYT
   * responde 301 de /tv/<slug> a /tv/<slug>/ y a ratos el redirect se
   * pierde en camino (status 0 del log). Barra final directa. */
  const r2 = await traer(BASE_AYT + '/tv/' + slug + '/', { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 10000 });
  if (r2.ok && r2.text) return r2;
  const p = await traer(BASE_AYT + '/pelicula/' + slug + '/', { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 10000 });
  if (p.ok && p.text) return p;
  /* v0.9.47 «El segundo aliento»: el log del usuario mostró un
   * tropezo TRANSITORIO (la ficha no llegó una vez y un minuto después
   * la portada andaba perfecta). Un fallo de red no debe matar la
   * serie entera: pausa corta y un último intento de la forma serie. */
  if (!r.ok) {
    /* v0.9.50: pausaDique — el último aliento respeta el descanso del
     * tope de Kino si fue él quien tumbó la ficha. */
    await pausaDique(1200);
    r = await traer(BASE_AYT + '/tv/' + slug, { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 10000 });
    if (r.ok && r.text) return r;
  }
  return (r.ok && r.text) ? r : ((r2.ok && r2.text) ? r2 : r);
}

registrarFuente({
  id: 'ayt',
  etiqueta: 'AnimeYT',

  async buscar(q) {
    const texto = String(q || '').trim().slice(0, 100);
    if (texto.length < 2) return [];
    try {
      const r = await traer(BASE_AYT + '/?s=' + encodeURIComponent(texto), { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 10000 });
      if (!r.ok) return [];
      const items = aytTarjetas(r.text).slice(0, 25);
      for (const it of items) it.badges = ['AnimeYT'];
      return items;
    } catch (e) {
      log('ayt buscar', (e && e.message) || String(e));
      return [];
    }
  },

  async portada() {
    const tareas = [
      (async () => {
        const r = await traer(BASE_AYT + '/tv/', { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 9000 });
        const items = aytTarjetas(r.text).slice(0, 20);
        return items.length ? { id: 'ayt-latest', title: 'Últimos agregados · AnimeYT', ref: 'ayt-latest', items: items } : null;
      })(),
      /* v0.6.56 «El archivo»: /tv/ ES el directorio de AnimeYT (1.086 obras,
       * verificado hoy) y pagina con /tv/page/N/ — ahora tiene su fila
       * «Catálogo» propia además de Últimos agregados. */
      (async () => {
        const r = await traer(BASE_AYT + '/tv/', { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 9000 });
        const items = aytTarjetas(r.text).slice(0, 20);
        return items.length ? { id: 'ayt-catalogo', title: 'Catálogo · AnimeYT', ref: 'ayt-catalogo', items: items } : null;
      })(),
      /* v0.6.24: el ?tipo=pelicula era papel — el sitio lo ignora y
       * mostraba series; /pelicula/ es la página real (sonda v39: 200
       * con tarjetas de película). */
      (async () => {
        const r = await traer(BASE_AYT + '/pelicula/', { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 9000 });
        const items = aytTarjetas(r.text).slice(0, 20);
        return items.length ? { id: 'ayt-peliculas', title: 'Películas · AnimeYT', ref: 'ayt-peliculas', items: items } : null;
      })(),
      (async () => {
        const r = await traer(BASE_AYT + '/ranking/', { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 9000 });
        const items = aytTarjetas(r.text).slice(0, 20);
        return items.length ? { id: 'ayt-ranking', title: 'Ranking · AnimeYT', ref: 'ayt-ranking', items: items } : null;
      })(),
      (async () => {
        const r = await traer(BASE_AYT + '/temporada/otono-2026/', { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 9000 });
        const items = aytTarjetas(r.text).slice(0, 20);
        return items.length ? { id: 'ayt-temporada', title: 'Temporada de otoño · AnimeYT', ref: 'ayt-temporada', items: items } : null;
      })(),
      (async () => {
        const r = await traer(BASE_AYT + '/genero/accion/', { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 9000 });
        const items = aytTarjetas(r.text).slice(0, 20);
        return items.length ? { id: 'ayt-genero-accion', title: 'Acción · AnimeYT', ref: 'ayt-genero-accion', items: items } : null;
      })()
    ];
    const rtas = await Promise.all(tareas.map((t) => t.catch((e) => { log('ayt fila', (e && e.message) || e); return null; })));
    const filas = [];
    for (const fila of rtas) if (fila) filas.push(fila);
    return filas;
  },

  async hoja(ref, cursor) {
    const num = Math.max(1, parseInt(String(cursor || '1'), 10) || 1);
    let camino = null;
    let paginado = false;
    if (ref === 'ayt-latest') { camino = '/tv/' + (num > 1 ? 'page/' + num + '/' : ''); paginado = true; }
    else if (ref === 'ayt-catalogo') { camino = '/tv/' + (num > 1 ? 'page/' + num + '/' : ''); paginado = true; } /* v0.6.56 */
    /* v0.6.24: /pelicula/ pagina con /pelicula/page/N/ (sonda v39:
     * página 2 responde 200 con títulos distintos). Ranking, temporada
     * y género son de una sola página — page/2 devuelve lo mismo y no
     * se inventa paginación. */
    else if (ref === 'ayt-peliculas') { camino = '/pelicula/' + (num > 1 ? 'page/' + num + '/' : ''); paginado = true; }
    else if (ref === 'ayt-ranking') camino = '/ranking/';
    else if (ref === 'ayt-temporada') camino = '/temporada/otono-2026/';
    else if (ref === 'ayt-genero-accion') camino = '/genero/accion/';
    if (!camino) return null;
    const r = await traer(BASE_AYT + camino, { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 10000 });
    if (!r.ok) {
      if (paginado && num > 1) return { items: [], next: null };
      throw kino.error('unavailable', 'AnimeYT no respondió (status ' + r.status + ')', {
        userMessage: 'AnimeYT no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    const items = aytTarjetas(r.text);
    if (!items.length) return { items: [], next: null };
    return { items: items.slice(0, 30), next: paginado ? String(num + 1) : null };
  },

  async detalle(slug) {
    const r = await aytFichaDe(slug);
    if (!r.ok || !r.text) return null;
    const serie = { title: slugATitulo(slug) };
    const h = /<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i.exec(r.text);
    if (h) serie.title = limpio(h[1]) || serie.title;
    const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(r.text);
    if (og) serie.poster = og[1].indexOf('//') === 0 ? 'https:' + og[1] : og[1];
    const sinM = /<p[^>]*>([\s\S]{30,600}?)<\/p>/i.exec(r.text);
    if (sinM) serie.overview = limpio(sinM[1]).slice(0, 400);
    return serie;
  },

  async episodios(slug) {
    const r = await aytFichaDe(slug);
    if (!r.ok || !r.text) {
      throw kino.error('unavailable', 'AnimeYT no entregó la serie', {
        userMessage: 'AnimeYT no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    /* Los episodios viven en /<id>/anime/<algo>-capitulo-N/ dentro de la ficha. */
    const re = /href\s*=\s*["'][^"']*\/(\d+)\/anime\/([^"\/?#]+)-capitulo-(\d+)/gi;
    const numeros = new Set();
    let m;
    while ((m = re.exec(r.text))) numeros.add(parseInt(m[3], 10));
    if (!numeros.size) {
      /* v0.6.7: sin anclas -capitulo-N esta ficha puede ser una
       * PELÍCULA: su página de reproducción es la propia
       * /<id>/anime/<slug>/ que enlaza la ficha (el «1 publicados»
       * de la web), y se lista como único episodio. */
      const reM = /href\s*=\s*["'][^"']*\/(\d+)\/anime\/([^"\/?#]+)\/["']/i;
      if (reM.test(r.text)) {
        return {
          series: { title: slugATitulo(slug) },
          episodes: [{ season: 1, number: 1, ref: 'ayt:' + slug + ':1', title: 'Película' }]
        };
      }
      throw kino.error('not_found', 'AnimeYT: 0 capítulos', {
        userMessage: 'No se pudieron leer los capítulos de esta serie en AnimeYT.'
      });
    }
    const lista = [];
    for (const n of numeros) {
      if (n < 1 || n > 9999) continue;
      lista.push({ season: 1, number: n, ref: 'ayt:' + slug + ':' + n, title: 'Episodio ' + n });
    }
    lista.sort((a, b) => a.number - b.number);
    return { series: { title: slugATitulo(slug) }, episodes: lista };
  },

  async resolver(slug, n, idx) {
    const num = n || 1;
    /* La página del episodio lleva un id propio: se relee la ficha para dar
     * con el enlace justo del capítulo pedido. v0.6.7: la ficha puede ser
     * de serie o de película (aytFichaDe prueba las dos). */
    const ficha = await aytFichaDe(slug);
    const re = new RegExp('href\\s*=\\s*["\'][^"\']*\\/(\\d+)\\/anime\\/([^"\\/?#]+)-capitulo-' + num, 'i');
    const am = ficha.ok ? re.exec(ficha.text) : null;
    let epUrl = '';
    if (am) {
      epUrl = BASE_AYT + '/' + am[1] + '/anime/' + am[2] + '-capitulo-' + num;
    } else {
      /* v0.6.7: sin ancla de capítulo puede ser una PELÍCULA: su página
       * de reproducción es la propia /<id>/anime/<slug>/ de la ficha,
       * sin «-capitulo-N». */
      const reM = /href\s*=\s*["'][^"']*\/(\d+)\/anime\/([^"\/?#]+)\/["']/i;
      const mm = ficha.ok ? reM.exec(ficha.text) : null;
      if (mm) epUrl = BASE_AYT + '/' + mm[1] + '/anime/' + mm[2] + '/';
    }
    if (!epUrl) {
      throw kino.error('not_found', 'AnimeYT: capítulo no hallado', {
        userMessage: 'No se halló el enlace de este capítulo en AnimeYT.'
      });
    }
    const r = await traer(epUrl, { headers: { Referer: BASE_AYT + '/' }, timeoutMs: 10000 });
    if (!r.ok || !r.text) {
      throw kino.error('not_found', 'AnimeYT no entregó el capítulo', {
        userMessage: 'No se pudo abrir este capítulo en AnimeYT.'
      });
    }
    const servers = servidoresDePagina(r.text);
    /* v0.6.3: los players viven en el contenedor mytsumi, que solo entrega
     * sus botones data-player-url si se le pide con open=1 (el sondeo de
     * la 0.6.1 pedía la página sin ese toque y salía vacío). Si ni así
     * aparecen, probarConCaptura cae a la captura del navegador. */
    const extra = await aytSondearMytsumi(r.text);
    const todos = servers.concat(extra);
    return await probarConCaptura(epUrl, todos, idx, function (i) {
      return 'ayt:' + slug + ':' + num + ':' + i;
    }, 'AnimeYT', BASE_AYT);
  }
});

/* ---------- fuente: EstrenosAnime (estrenosanime.net) ---------- */

const BASE_EAS = 'https://estrenosanime.net';

/* Las tarjetas de los listados: anclas /anime/<slug> con su ventanita. */
function easFichas(html) {
  const re = /<a\b[^>]*href\s*=\s*["'][^"']*\/anime\/([^"\/?#]+)[^>]*>([\s\S]{0,900}?)<\/a>/gi;
  const items = [];
  const vistos = new Set();
  let m;

  while ((m = re.exec(String(html || ''))) && items.length < 40) {
    const slug = m[1];
    if (!slug || vistos.has(slug)) continue;
    vistos.add(slug);
    const ventana = m[2];
    let titulo = '';
    const al = /alt\s*=\s*["']([^"']{2,})["']/i.exec(ventana);
    const tt = /title\s*=\s*["']([^"']{2,})["']/i.exec(ventana);
    if (tt) titulo = decHtml(tt[1]);
    else if (al) titulo = decHtml(al[1]);
    if (!titulo) {
      const h = /<h[1-6][^>]*>([\s\S]{1,200}?)<\/h[1-6]>/i.exec(ventana);
      if (h) titulo = limpio(h[1]);
    }
    if (!titulo || titulo.length < 2) titulo = slugATitulo(slug);
    const item = {
      id: 'eas-' + slug,
      ref: 'eas:' + slug,
      title: titulo.slice(0, 200),
      kind: /pel[íi]cula|movie/i.test(ventana) ? 'movie' : 'series'
    };
    /* v0.6.1: la imagen de las tarjetas va ANTES del ancla en los listados
     * del sitio; si no está dentro, se mira hacia atrás.
     * v0.6.5: sus imágenes son rutas relativas (/uploads/anime/…): se
     * cosen con la base o Kino las deja grises. */
    let poster = posterEnVentana(ventana);
    if (!poster) poster = posterAntesDe(String(html || ''), m.index);
    if (poster) item.poster = absolutizar(poster, BASE_EAS);
    items.push(item);
  }
  return items;
}

/* El feed de últimos episodios: anclas /ver/<slug>/episodio-N. */
function easEpisodiosDe(html) {
  const re = /<a\b[^>]*href\s*=\s*["'][^"']*\/ver\/([^"\/?#]+)\/episodio-(\d+)[^>]*>([\s\S]{0,600}?)<\/a>/gi;
  const items = [];
  const vistos = new Set();
  let m;
  while ((m = re.exec(String(html || ''))) && items.length < 25) {
    const slug = m[1];
    const n = parseInt(m[2], 10);
    if (!slug || !n || vistos.has(slug)) continue;
    vistos.add(slug);
    const ventana = m[3];
    const item = {
      id: 'eas-ep-' + slug,
      ref: 'eas:' + slug,
      title: slugATitulo(slug),
      kind: 'series'
    };
    item.badges = ['EP ' + n];
    /* v0.6.1: en el feed la imagen va ANTES del ancla del episodio.
     * v0.6.5: rutas relativas cosidas con la base. */
    let poster = posterEnVentana(ventana);
    if (!poster) poster = posterAntesDe(String(html || ''), m.index);
    if (poster) {
      poster = absolutizar(poster, BASE_EAS);
      item.backdrop = poster;
      item.poster = poster;
    }
    items.push(item);
  }
  return items;
}

const EAS_AJAX = {
  Referer: BASE_EAS + '/',
  'X-Requested-With': 'XMLHttpRequest',
  Accept: 'application/json, text/javascript, */*; q=0.01'
};

/* v0.6.4: el multiserver nuevo (multiserver.sbs) entrega cada opción
 * CIFRADA (U2FsdGVkX1…, un blob de CryptoJS), pero la clave no se
 * esconde: su propia página pregunta por POST a embed/api/decrypt-stream
 * y el servidor responde el enlace en claro. Aquí se cosechan las
 * opciones (li con go_to_player) y, si vienen cifradas, se le pregunta
 * al mismo endpoint que usa la página. El go_to_player('URL') en claro
 * de la escuela vieja también se acepta, por si conviven. */
async function easMulti(link) {
  const origen = origenDe(link) || 'https://multiserver.sbs';
  const r = await traer(link, { headers: { Referer: BASE_EAS + '/', 'User-Agent': UA }, timeoutMs: 9000 });
  if (!r.ok || !r.text) return [];
  const servers = [];
  const vistos = {};
  const agregar = function (nombre, u, idioma) {
    if (!u) return;
    if (u.indexOf('//') === 0) u = 'https:' + u;
    if (!/^https?:\/\//i.test(u)) return;
    if (/\.(?:jpe?g|png|webp|gif)(?:$|\?)/i.test(u)) return;
    const tipo = detectarTipo(nombre, u);
    if (!tipo) return;
    const clave = tipo + '|' + u;
    if (vistos[clave]) return;
    vistos[clave] = true;
    servers.push({ nombre: String(nombre || '').replace(/\s+/g, ' ').trim(), url: u, tipo: tipo, idioma: String(idioma || '') });
  };
  const items = [];
  let m;
  const liRe = /<li\b[^>]*onclick\s*=\s*["']\s*go_to_player(?:Vast|)?\(\s*['"]([^'"]+)['"]/gi;
  while ((m = liRe.exec(r.text)) && items.length < 14) {
    const resto = r.text.slice(m.index, m.index + 400);
    const etiqueta = /<span>([^<]{0,60})<\/span>/i.exec(resto);
    const idioma = /<p>([^<]{0,60})<\/p>/i.exec(resto);
    items.push({ dato: m[1], nombre: etiqueta ? etiqueta[1] : '', idioma: idioma ? idioma[1] : '' });
  }
  if (!items.length) {
    const gpRe = /go_to_player(?:Vast|)?\(\s*['"](https?:\/\/[^'"]+)['"]/gi;
    while ((m = gpRe.exec(r.text)) && items.length < 14) {
      items.push({ dato: m[1], nombre: '', idioma: '' });
    }
  }
  const cifrados = [];
  for (const it of items) {
    const dato = desescapar(it.dato);
    if (/^https?:\/\//i.test(dato)) {
      agregar(it.nombre, dato, it.idioma);
    } else {
      cifrados.push({ dato: dato, nombre: it.nombre, idioma: it.idioma });
    }
  }
  /* los blobs cifrados se preguntan en lotes paralelos de cinco */
  for (let i = 0; i < cifrados.length; i += 5) {
    if (queda() < 5000) break;
    const lote = cifrados.slice(i, i + 5);
    const rtas = await Promise.all(lote.map(function (it) {
      return traer(origen + '/embed/api/decrypt-stream', {
        json: { encrypted: it.dato },
        headers: { Referer: link, Origin: origen, Accept: 'application/json' },
        timeoutMs: 6000
      });
    }));
    for (let j = 0; j < rtas.length; j++) {
      const rr = rtas[j];
      if (!rr.ok || !rr.text) continue;
      let enlace = '';
      try {
        const dj = JSON.parse(rr.text);
        if (dj && typeof dj.url === 'string') enlace = dj.url;
      } catch (e) {}
      if (!enlace) {
        const um = /["']url["']\s*:\s*["']([^"']+)["']/.exec(rr.text);
        if (um) enlace = um[1];
      }
      if (!enlace) continue;
      agregar(lote[j].nombre, desescapar(enlace), lote[j].idioma);
    }
  }
  /* el doblado y el castellano van primero, que es lo que se busca */
  servers.sort(function (a, b) {
    const la = /latino|castellano/i.test(a.idioma) ? 0 : 1;
    const lb = /latino|castellano/i.test(b.idioma) ? 0 : 1;
    return la - lb || (TIPO_ORDEN[a.tipo] || 20) - (TIPO_ORDEN[b.tipo] || 20);
  });
  return servers;
}

/* v0.6.3 (de respaldo): el multiserver de EstrenosAnime vivía en el
 * iframe de div.player-frame con go_to_player('URL') en claro. */
async function easServersDeViejo(texto) {
  let destino = '';
  let m;
  const frRe = /<iframe\b[^>]*?\b(?:data-src|src)\s*=\s*["']([^"']+)["'][^>]*>/gi;
  while ((m = frRe.exec(texto))) {
    let u = desescapar(m[1].trim());
    if (u.indexOf('//') === 0) u = 'https:' + u;
    if (!/^https?:\/\//i.test(u)) continue;
    const antes = texto.slice(Math.max(0, m.index - 300), m.index);
    if (/player-frame/.test(antes)) { destino = u; break; }
  }
  if (!destino) return [];
  log('eas: multiserver en', destino);
  const servers = [];
  const vistos = {};
  try {
    const r = await traer(destino, { headers: { Referer: BASE_EAS + '/', 'User-Agent': UA }, timeoutMs: 9000 });
    if (!r.ok || !r.text) return [];
    const gpRe = /go_to_player(?:Vast|)?\(\s*['"]([^'"]+)['"]/gi;
    while ((m = gpRe.exec(r.text))) {
      let u = desescapar(m[1]);
      if (u.indexOf('//') === 0) u = 'https:' + u;
      if (!/^https?:\/\//i.test(u)) continue;
      const tipo = detectarTipo('', u);
      if (!tipo || tipo === 'generic') continue;
      const clave = tipo + '|' + u;
      if (vistos[clave]) continue;
      vistos[clave] = true;
      servers.push({ nombre: '', url: u, tipo: tipo });
    }
    /* por si monta las opciones con onclick al estilo saidochesto */
    if (!servers.length) {
      const odRe = /\(\s*['"](https?:\/\/[^'"]+)['"]\s*\)/gi;
      while ((m = odRe.exec(r.text))) {
        let u = desescapar(m[1]);
        const tipo = detectarTipo('', u);
        if (!tipo || tipo === 'generic') continue;
        const clave = tipo + '|' + u;
        if (vistos[clave]) continue;
        vistos[clave] = true;
        servers.push({ nombre: '', url: u, tipo: tipo });
      }
    }
  } catch (e) {
    log('multiserver de EstrenosAnime falló', (e && e.message) || String(e));
  }
  return servers;
}

/* v0.6.4: EstrenosAnime se reconstruyó tipo Aniwatch y el iframe del
 * multiserver desapareció: el capítulo trae un div con data-epid, sus
 * servidores se piden por AJAX (/ajax/v2/episode/servers), cada opción
 * abre por /ajax/v2/episode/sources y el enlace que devuelve puede ser
 * un servidor directo o el multiserver nuevo, cuyas opciones se
 * descifran preguntándole a su propio endpoint. El iframe viejo queda
 * de respaldo por si vuelve. */
async function easServersDeId(epId, texto) {
  const r = await traer(BASE_EAS + '/ajax/v2/episode/servers?episodeId=' + epId, { headers: EAS_AJAX, timeoutMs: 9000 });
  /* v0.9.48: con texto de respaldo se cae al iframe viejo; sin texto
   * (llamada desde el embudo del listado) no hay a dónde caer. */
  if (!r.ok || !r.text) return texto ? easServersDeViejo(texto) : [];
  /* la respuesta es JSON con el html adentro (y las comillas escapadas):
   * se parsea de verdad, no se caza a regex sobre el crudo */
  let plano = r.text;
  try {
    const j = JSON.parse(r.text);
    if (j && typeof j.html === 'string' && j.html) plano = j.html;
  } catch (e) {}
  return await easServersDePlano(plano);
}

/* v0.9.50 «LA PUERTA DIRECTA»: el CUERPO del servers (los embeds, sus
 * sources y los multiservers) separado de la puerta — así el embudo
 * puede reutilizarlo con el html de servers ya en mano, sin pedirlo
 * dos veces. El contenido no cambia ni una coma. */
async function easServersDePlano(plano) {
  const servers = [];
  const vistos = {};
  const agregar = function (u, tipo, nombre) {
    const clave = tipo + '|' + u;
    if (vistos[clave]) return;
    vistos[clave] = true;
    servers.push({ nombre: String(nombre || ''), url: u, tipo: tipo });
  };
  const ids = [];
  let m;
  const itRe = /\bdata-type\s*=\s*["']embed["'][^>]*\bdata-id\s*=\s*["'](\d+)["']/g;
  const itRe2 = /\bdata-id\s*=\s*["'](\d+)["'][^>]*\bdata-type\s*=\s*["']embed["']/g;
  while ((m = itRe.exec(plano)) && ids.length < 4) ids.push(m[1]);
  if (!ids.length) {
    while ((m = itRe2.exec(plano)) && ids.length < 4) ids.push(m[1]);
  }
  if (!ids.length) return [];
  log('eas: ' + ids.length + ' opciones por AJAX');
  const rtas = await Promise.all(ids.map(function (id) {
    return traer(BASE_EAS + '/ajax/v2/episode/sources?id=' + id, { headers: EAS_AJAX, timeoutMs: 9000 });
  }));
  const multis = [];
  for (let i = 0; i < rtas.length; i++) {
    const rr = rtas[i];
    if (!rr.ok || !rr.text) continue;
    let enlace = '';
    try {
      const sj = JSON.parse(rr.text);
      if (sj && typeof sj.link === 'string') enlace = sj.link;
    } catch (e) {}
    if (!enlace) {
      const lm = /["']link["']\s*:\s*["']([^"']+)["']/.exec(rr.text);
      if (lm) enlace = lm[1];
    }
    if (!enlace) continue;
    let u = desescapar(enlace);
    if (u.indexOf('//') === 0) u = 'https:' + u;
    if (!/^https?:\/\//i.test(u)) continue;
    if (/multiserver|saidochesto/i.test(u)) {
      if (!vistos['multi|' + u]) {
        vistos['multi|' + u] = true;
        multis.push(u);
      }
    } else {
      const tipo = detectarTipo('', u);
      if (!tipo) continue;
      agregar(u, tipo, '');
    }
  }
  for (const u of multis) {
    if (queda() < 8000) break;
    try {
      const extra = await easMulti(u);
      for (const s of extra) agregar(s.url, s.tipo, s.nombre);
    } catch (e) {
      log('multiserver de EstrenosAnime falló', (e && e.message) || String(e));
    }
  }
  servers.sort(function (a, b) {
    return (TIPO_ORDEN[a.tipo] || 20) - (TIPO_ORDEN[b.tipo] || 20);
  });
  return servers;
}

/* v0.9.48: la fachada de siempre — si la página trae data-epid se va
 * derechos a su id; si no, el iframe viejo. El cuerpo vive arriba en
 * easServersDeId para que el embudo lo reutilice. */
async function easServersDe(html) {
  const texto = String(html || '');
  const wm = /\bdata-epid\s*=\s*["'](\d+)["']/i.exec(texto);
  if (!wm) return easServersDeViejo(texto);
  return await easServersDeId(wm[1], texto);
}

/* v0.9.48 «EL EMBUDO DE LAS PUERTAS»: el log del usuario mostró la
 * página del episodio MUDA — 75 mil letras sin data-epid, sin iframes
 * y sin /ajax/, y dos capturas de 20 s que no vieron nada jugable.
 * Pero episodios() ya sabe que el id de la SERIE vive escondido en la
 * página y que /ajax/v2/episode/list?id=<serie> devuelve el listado
 * con las rutas /ver/<slug>/episodio-N. El embudo: se cosechan los
 * ids candidatos de serie (los mismos pats de episodios), se pregunta
 * a cada uno por el listado, se confirma que HABLE de esta serie (un
 * id ajeno devuelve otra serie), se localiza la línea del episodio N
 * y su data-id, y con ESE id de capítulo se abre la puerta de
 * servidores de siempre (easServersDeId). Dos direcciones para el
 * data-id: la ventana alrededor del ancla del episodio, y el tag con
 * data-number=N. */
async function easServersPorListado(slug, num, texto) {
  const plano = String(texto || '');
  /* mismos cosechadores de ids de serie que episodios() */
  const candidatos = [];
  const meterId = function (v) {
    const t = String(v || '');
    if (t && t !== '1' && candidatos.indexOf(t) === -1 && candidatos.length < 6) candidatos.push(t);
  };
  const pats = [
    /\bdata-(?:show|anime|movie|media|serie)-?id\s*=\s*["'](\d+)["']/gi,
    /\bdata-id\s*=\s*["'](\d+)["']/gi,
    /(?:anime|show|movie|media|serie)[_-]?id["'\s:=]{1,4}["']?(\d{1,7})["']?/gi
  ];
  let m;
  for (const p of pats) { while ((m = p.exec(plano))) meterId(m[1]); }
  const epid = /\?ep=(\d+)/.exec(plano);
  if (epid) meterId(epid[1]);
  log('eas embudo: ' + candidatos.length + ' ids de serie en la página' + (candidatos.length ? ': ' + candidatos.join(',') : ''));
  for (const idc of candidatos) {
    if (queda() < 6000) break;
    let ra = null;
    try {
      ra = await traer(BASE_EAS + '/ajax/v2/episode/list?id=' + idc, { headers: EAS_AJAX, timeoutMs: 9000 });
    } catch (eA) { log('eas embudo id ' + idc + ' falló: ' + ((eA && eA.message) || eA)); continue; }
    if (!ra || !ra.ok || !ra.text) {
      log('eas embudo id ' + idc + ': status ' + (ra ? ra.status : 'sin respuesta'));
      /* v0.9.50 «LA PUERTA DIRECTA»: el Registro 16:06-16:08 con la
       * 0.9.49 sentenció que list?id= responde 404 en el EAS REAL —
       * la escuela Aniwatch del listado NO vive aquí. Pero si el id
       * que la página declara es el del EPISODIO (y no el de la
       * serie), la puerta de servers de siempre abre DIRECTO con él:
       * una sola petición decide, y el Registro la nombra. */
      let rs = null;
      try {
        rs = await traer(BASE_EAS + '/ajax/v2/episode/servers?episodeId=' + idc, { headers: EAS_AJAX, timeoutMs: 9000 });
      } catch (eS2) { rs = null; }
      if (rs && rs.ok && rs.text) {
        let planoS = rs.text;
        try {
          const js = JSON.parse(rs.text);
          if (js && typeof js.html === 'string' && js.html) planoS = js.html;
        } catch (eJ2) {}
        if (/\bdata-(?:type|id)\s*=/i.test(planoS)) {
          log('eas: la puerta DIRECTA de servers abrió con el id de la página ' + idc);
          return await easServersDePlano(planoS);
        }
        log('eas embudo id ' + idc + ': servers directo status 200 pero sin embeds');
      } else {
        log('eas embudo id ' + idc + ': servers directo status ' + (rs ? rs.status : 'sin respuesta'));
      }
      continue;
    }
    /* decodificar: JSON con html adentro (barras escapadas) */
    let lplano = ra.text;
    try {
      const j = JSON.parse(lplano);
      const h = j && typeof j === 'object' ? (typeof j.html === 'string' ? j.html : (j.data && typeof j.data.html === 'string' ? j.data.html : '')) : '';
      if (h) lplano = h;
    } catch (eJ) {
      lplano = String(lplano).replace(/\\\//g, '/').replace(/\\"/g, '"');
    }
    if (lplano.indexOf(slug) === -1) { log('eas embudo id ' + idc + ': habla de otra serie, fuera'); continue; }
    /* localizar el episodio N y su data-id */
    const reE = /\/ver\/([^"\/?#]+)\/episodio-(\d+)/g;
    let epidN = '';
    while ((m = reE.exec(lplano))) {
      if (m[1] !== slug || parseInt(m[2], 10) !== num) continue;
      const ini = Math.max(0, m.index - 300);
      const fin = Math.min(lplano.length, m.index + m[0].length + 300);
      const vent = lplano.slice(ini, fin);
      const dId = /\bdata-id\s*=\s*["'](\d+)["']/i.exec(vent);
      if (dId) { epidN = dId[1]; break; }
    }
    /* dirección dos: el tag con data-number=N y su data-id */
    if (!epidN) {
      const reN = /\bdata-number\s*=\s*["'](\d{1,4})["'][^>]*\bdata-id\s*=\s*["'](\d+)["']/gi;
      while ((m = reN.exec(lplano))) {
        if (parseInt(m[1], 10) === num) { epidN = m[2]; break; }
      }
      if (!epidN) {
        const reN2 = /\bdata-id\s*=\s*["'](\d+)["'][^>]*\bdata-number\s*=\s*["'](\d{1,4})["']/gi;
        while ((m = reN2.exec(lplano))) {
          if (parseInt(m[2], 10) === num) { epidN = m[1]; break; }
        }
      }
    }
    if (!epidN) { log('eas embudo id ' + idc + ': habla de la serie pero no del episodio ' + num); continue; }
    log('eas: episodio ' + num + ' de «' + slug + '» vive con id ' + epidN + ' (serie id ' + idc + ')');
    return await easServersDeId(epidN, '');
  }
  return [];
}

registrarFuente({
  id: 'eas',
  etiqueta: 'EstrenosAnime',

  /* HONESTO: el sitio no ofrece búsqueda de texto pública (su página de
   * filtro solo tiene géneros y estados); la búsqueda global de Kino sigue
   * cubriendo con las demás fuentes. */
  async buscar(q) {
    log('eas: sin buscador propio, la búsqueda global sigue con las demás fuentes');
    return [];
  },

  async portada(solo) {
    let defs = [
      { id: 'eas-eps', titulo: 'Últimos episodios · EstrenosAnime', ref: 'eas-eps', camino: '/ultimo-episodios', eps: true },
      { id: 'eas-sub', titulo: 'Sub español · EstrenosAnime', ref: 'eas-sub', camino: '/ultimo-subtitulado' },
      { id: 'eas-lat', titulo: 'Latino · EstrenosAnime', ref: 'eas-lat', camino: '/ultimo-latino' },
      { id: 'eas-popular', titulo: 'Popular · EstrenosAnime', ref: 'eas-popular', camino: '/popular' },
      /* v0.6.5: dos riel más para que la sección no se sienta vacía. */
      { id: 'eas-peliculas', titulo: 'Películas · EstrenosAnime', ref: 'eas-peliculas', camino: '/tipo/Pelicula' },
      { id: 'eas-actualizados', titulo: 'Actualizados · EstrenosAnime', ref: 'eas-actualizados', camino: '/ultimo-actualizado' },
      /* v0.6.24: páginas verificadas por sonda v39c — /tipo/OVA,
       * /tipo/Especial y /estado/En+Emision responden 200 con fichas
       * (hrefs relativos /anime/<slug>, que easFichas ya entiende).
       * /tipo/OVA/page/2/ responde 404: una página por hoja, honesto. */
      { id: 'eas-ova', titulo: 'OVAs · EstrenosAnime', ref: 'eas-ova', camino: '/tipo/OVA' },
      { id: 'eas-especial', titulo: 'Especiales · EstrenosAnime', ref: 'eas-especial', camino: '/tipo/Especial' },
      { id: 'eas-emision', titulo: 'En emisión · EstrenosAnime', ref: 'eas-emision', camino: '/estado/En+Emision' },
      /* v0.6.39 «El inventario»: el directorio de verdad — /anime con
       * 58 fichas por página y paginado ?sort_alphabet=a-z&page=N hasta
       * la página 169 (sonda v94). easFichas ya entiende sus anclas. */
      { id: 'eas-directorio', titulo: 'Directorio · EstrenosAnime', ref: 'eas-directorio', camino: '/anime' }
    ];
    /* v0.6.26: en «Todas» solo se consulta el núcleo (tope de Kino:
     * 60 peticiones por llamada — la 0.6.25 lo reventó). */
    if (solo === true) {
      const nucleo = NUCLEO_TODAS.eas;
      if (nucleo) defs = defs.filter(function (d) { return nucleo.indexOf(d.id) >= 0; });
    }
    const rtas = await Promise.all(defs.map(async (def) => {
      try {
        const r = await traer(BASE_EAS + def.camino, { headers: { Referer: BASE_EAS + '/' }, timeoutMs: 9000 });
        const items = (def.eps ? easEpisodiosDe(r.text) : easFichas(r.text)).slice(0, 20);
        return items.length ? { id: def.id, title: def.titulo, ref: def.ref, items: items } : null;
      } catch (e) {
        log('eas fila «' + def.titulo + '» falló', (e && e.message) || String(e));
        return null;
      }
    }));
    const filas = [];
    for (const fila of rtas) if (fila) filas.push(fila);
    return filas;
  },

  async hoja(ref, cursor) {
    let camino = null;
    let eps = false;
    /* v0.6.39: el directorio /anime pagina de verdad (?sort_alphabet=
     * a-z&page=N, sonda v94: 169 páginas); el resto no paga. */
    const pagEas = parseInt(String(cursor || '1'), 10) || 1;
    if (ref === 'eas-eps') { camino = '/ultimo-episodios'; eps = true; }
    else if (ref === 'eas-sub') camino = '/ultimo-subtitulado';
    else if (ref === 'eas-lat') camino = '/ultimo-latino';
    else if (ref === 'eas-popular') camino = '/popular';
    else if (ref === 'eas-peliculas') camino = '/tipo/Pelicula';
    else if (ref === 'eas-actualizados') camino = '/ultimo-actualizado';
    else if (ref === 'eas-ova') camino = '/tipo/OVA';
    else if (ref === 'eas-especial') camino = '/tipo/Especial';
    else if (ref === 'eas-emision') camino = '/estado/En+Emision';
    else if (ref === 'eas-directorio') camino = '/anime' + (pagEas > 1 ? '?sort_alphabet=a-z&page=' + pagEas : '');
    if (!camino) return null;
    const r = await traer(BASE_EAS + camino, { headers: { Referer: BASE_EAS + '/' }, timeoutMs: 12000 });
    if (!r.ok) {
      throw kino.error('unavailable', 'EstrenosAnime no respondió (status ' + r.status + ')', {
        userMessage: 'EstrenosAnime no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    const items = (eps ? easEpisodiosDe(r.text) : easFichas(r.text)).slice(0, 60);
    /* v0.6.39: el directorio pagina (página llena → hay más; las
     * páginas reales traen 58 fichas, sonda v94); el resto de listados
     * sigue de una página, honesto. */
    return { items: items, next: ref === 'eas-directorio' && items.length >= 20 ? String(pagEas + 1) : null };
  },

  async detalle(slug) {
    const r = await traer(BASE_EAS + '/anime/' + slug, { headers: { Referer: BASE_EAS + '/' }, timeoutMs: 10000 });
    if (!r.ok || !r.text) return null;
    const serie = { title: slugATitulo(slug) };
    const h = /<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i.exec(r.text);
    if (h) serie.title = limpio(h[1]) || serie.title;
    const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(r.text);
    if (og) serie.poster = og[1].indexOf('//') === 0 ? 'https:' + og[1] : og[1];
    const sinM = /<p[^>]*>([\s\S]{30,600}?)<\/p>/i.exec(r.text);
    if (sinM) serie.overview = limpio(sinM[1]).slice(0, 400);
    return serie;
  },

  async episodios(slug) {
    const r0 = await traer(BASE_EAS + '/anime/' + slug, { headers: { Referer: BASE_EAS + '/' }, timeoutMs: 10000 });
    let r = r0;
    /* v0.9.48: la ficha tropieza a ratos (el log del usuario la vio
     * caer 3 veces en 2 minutos y servir bien un minuto después).
     * Mismo remedio de la casa: pausa corta y segundo intento antes
     * de gritar. */
    if (!r.ok || !r.text) {
      log('eas ficha «' + slug + '»: status ' + r.status + ' — segundo intento');
      /* v0.9.50: pausaDique — si el fallo fue el tope de Kino, el
       * reintento espera a que el descanso drene (el Registro 16:07:44
       * mostró al reintento rebotando DENTRO de la pausa del dique). */
      await pausaDique(1500);
      r = await traer(BASE_EAS + '/anime/' + slug, { headers: { Referer: BASE_EAS + '/' }, timeoutMs: 10000 });
    }
    if (!r.ok || !r.text) {
      /* v0.9.50 «LA VERDAD DEL DIQUE»: si lo que tumbó la ficha fue el
       * tope de Kino (y no el sitio), el mensaje dice ESA verdad —
       * el Registro 16:07:46 gritó «EstrenosAnime no entregó la serie»
       * a los 3 s de un «descanso 8 s», y 13 s después EAS servía. */
      if (topeActivo()) {
        throw kino.error('unavailable', 'EstrenosAnime: tope de Kino activo', {
          userMessage: TOPE_MSJ
        });
      }
      throw kino.error('unavailable', 'EstrenosAnime no entregó la serie', {
        userMessage: 'EstrenosAnime no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    const re = /\/ver\/([^"\/?#]+)\/episodio-(\d+)/gi;
    const numeros = new Set();
    let m;
    while ((m = re.exec(r.text))) {
      if (m[1] === slug) numeros.add(parseInt(m[2], 10));
    }
    /* v0.6.72 — LA FICHA YA NO TRAE LA LISTA: el sitio rediseñó sus
     * fichas /anime/ y ahora solo traen el botón «Ver Ahora» al
}

function jaraTarjetas(html, base) {
  /* v0.9.5: la base para absolutizar pósters relativos es la del sitio
   * que SIRVIÓ la página (la ganadora de la ronda), no la de siempre. */
  const baseViva = base || BASE_JARA;
  /* v0.6.59: ventana 1600→3200 — el log del teléfono (v0.6.58: 17
   * tarjetas de 48 anclas, y la página 2 trae OTRAS 17) demostró que
   * las tarjetas del grid SÍ están en el HTML pero se salían de la
   * ventana del ancla. Y su póster puede vivir en un background-image
   * de CSS en vez de un <img>. */
  const re = /<a\b[^>]*href\s*=\s*["'][^"']*\/anime\/([^"\/?#]+)[^>]*>([\s\S]{0,3200}?)<\/a>/gi;
  const items = [];
  const vistos = new Set();
  let m;
  while ((m = re.exec(String(html || ''))) && items.length < 40) {
    const slug = m[1];
    if (!slug || vistos.has(slug)) continue;
    const ventana = m[2];
    /* El póster de verdad es el img de hj.animejara.com; las banderitas
     * de idioma (wp-content/uploads) también son img dentro del ancla y
     * llegan primero: se saltan. */
    let poster = '';
    let titulo = '';
    /* v0.9.5: con la ronda de bases, la base viva puede NO vestir sus
     * imágenes con hj.animejara.com: se guarda de candidata la primera
     * img que no sea banderita de idioma, por si la hj no aparece. */
    let posterCandidato = '';
    let tituloCandidato = '';
    const imgRe = /<img\b([^>]*)>/gi;
    let im;
    while ((im = imgRe.exec(ventana))) {
      const attrs = im[1];
      /* v0.6.58: el catálogo corto del teléfono (8 tarjetas de ~18) —
       * las tarjetas que faltaban cargan su póster perezoso: el src
       * llega después, en data-lazy-src o data-src. Se leen los tres. */
      const src = /src\s*=\s*["']([^"']+)["']/i.exec(attrs)
        || /data-lazy-src\s*=\s*["']([^"']+)["']/i.exec(attrs)
        || /data-src\s*=\s*["']([^"']+)["']/i.exec(attrs);
      if (!src) continue;
      if (/hj\.animejara\.com/i.test(src[1])) {
        poster = src[1];
        const alt = /alt\s*=\s*["']([^"']{2,})["']/i.exec(attrs);
        if (alt) titulo = decHtml(alt[1]);
        break;
      }
      if (!posterCandidato && !/japones|bandera|flag|\.svg/i.test(src[1])) {
        posterCandidato = src[1];
        const alt2 = /alt\s*=\s*["']([^"']{2,})["']/i.exec(attrs);
        if (alt2) tituloCandidato = decHtml(alt2[1]);
      }
    }
    if (!poster && posterCandidato) {
      poster = posterCandidato;
      if (tituloCandidato && !titulo) titulo = tituloCandidato;
    }
    if (!poster) {
      const bg = /background(?:-image)?\s*:\s*url\((['"]?)([^"')]+)\1\)/i.exec(ventana);
      if (bg && !/japones|bandera|flag/i.test(bg[2])) poster = bg[2];
    }
    /* v0.6.11: las tarjetas del catálogo (anime-grid) traen la ficha
     * completa en el atributo data-anime — un JSON con «titulo» y
     * «poster» vestido de &quot; y barras escapadas — y su imagen puede
     * quedar fuera de la ventana del ancla: si el img hj no apareció,
     * se lee el data-anime del propio ancla. Sin esto, del catálogo
     * solo se parseaba el top-10 lateral (Death Note y compañía). */
    if (!poster) {
      const da = /data-anime="([^"]*)"/i.exec(m[0]) || /data-anime='([^']*)'/i.exec(m[0]);
      if (da) {
        const json = da[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
        const pm = /"poster"\s*:\s*"([^"]+)"/i.exec(json);
        if (pm) poster = pm[1].replace(/\\\//g, '/');
        const tm = /"titulo"\s*:\s*"([^"]+)"/i.exec(json);
        if (tm) {
          titulo = decHtml(tm[1].replace(/\\u([0-9a-fA-F]{4})/g, function (x, h) {
            return String.fromCharCode(parseInt(h, 16));
          }));
        }
      }
    }
    if (!poster) continue;
    vistos.add(slug);
    if (!titulo || titulo.length < 2) titulo = slugATitulo(slug);
    /* v0.9.7 «EL RETRATISTA DE JARA»: los pósters del dominio nuevo
     * (todos en henaojara.buzz, host aprobado) no cargan por directo:
     * el sitio exige su Referer, la misma medicina de az/iva. La URL
     * viaja al almacén y la tarjeta pide el póster SERVIDO por el
     * plugin (handle «jara-poster-<slug>»). */
    /* v0.9.8 «EL VITRAL Y EL RETRATO»: las FILAS vuelven a viajar con
     * la URL DIRECTA — el Registro 22:53 (0.9.7) sentenció que Kino no
     * le pide los handles al plugin en las filas de las pantallas
     * (cero llamadas image() con handles válidos en el estado), y el
     * camino probado para filas es que Kino baje las imágenes él solo
     * (lección 0.6.50). La FICHA conserva el retratista (probado en el
     * Registro 22:54:05). La URL sigue sembrándose en el almacén para
     * el retratista y para la sonda del vitral. */
    const posterAbs = absolutizar(poster, baseViva);
    if (posterAbs.indexOf('http') === 0) {
      try { kino.storage.set('ajJaraPoster:' + slug, posterAbs); } catch (eJP) {}
    }
    items.push({
      id: 'jara-' + slug,
      ref: 'jara:' + slug,
      title: titulo.slice(0, 200),
      poster: posterAbs,
      kind: 'series'
    });
  }
  return items;
}

/* v0.9.7 «EL RETRATISTA DE JARA»: el póster servido. La URL vive en el
 * almacén (la siembra jaraTarjetas al parsear cada tarjeta) y aquí se
 * baja con el Referer del sitio (sin él el directo sale en blanco).
 * Grifo propio de 14 pósters por 10 minutos: la lección de az/iva, el
 * tope de 60 peticiones de Kino murió dos veces por esta boca. */
const JARA_POSTER_VENTANA_MS = 600000;
const JARA_POSTER_TOPE = 14;
let jaraPosterMarcas = [];
async function jaraPosterDe(slug) {
  const ahora = Date.now();
  jaraPosterMarcas = jaraPosterMarcas.filter(function (t) { return ahora - t < JARA_POSTER_VENTANA_MS; });
  if (jaraPosterMarcas.length >= JARA_POSTER_TOPE) {
    throw kino.error('unavailable', 'jara póster «' + slug + '»: grifo de peticiones lleno (Kino reintenta en unos minutos)');
  }
  jaraPosterMarcas.push(ahora);
  let url = '';
  try { url = String(kino.storage.get('ajJaraPoster:' + slug) || ''); } catch (eS) { url = ''; }
  if (url.indexOf('http') !== 0) {
    log('jara póster «' + slug + '»: sin URL guardada');
    throw kino.error('unavailable', 'jara póster «' + slug + '»: sin URL guardada');
  }
  const base2 = jaraBaseDe();
  let r = null;
  try {
    r = await kino.fetch(url, { headers: { Referer: base2 + '/', 'User-Agent': UA }, timeoutMs: 9000, maxBytes: 262145 });
  } catch (eF) {
    log('jara póster «' + slug + '»: la imagen no llegó (' + ((eF && eF.message) || String(eF)) + ')');
    throw kino.error('unavailable', 'jara póster «' + slug + '»: la imagen no llegó');
  }
  const ct = ((r.headers && (r.headers['content-type'] || r.headers['Content-Type'])) || '');
  if (r && r.status === 200 && r.truncated !== true && !/text\/html/i.test(ct)) {
    let bytes = '';
    try { bytes = r.base64(); if (bytes && typeof bytes.then === 'function') bytes = await bytes; } catch (eB) { bytes = ''; }
    if (bytes) {
      let mime = 'image/jpeg';
      if (/webp/i.test(ct)) mime = 'image/webp';
      else if (/png/i.test(ct)) mime = 'image/png';
      const kb = Math.round((bytes.length * 3 / 4) / 102.4) / 10;
      log('jara póster servido «' + slug + '» (' + (url.split('/').pop() || slug) + '): ' + kb + ' KB, ' + mime);
      return { bytes: bytes, mime: mime };
    }
  }
  log('jara póster «' + slug + '»: status ' + (r && r.status) + (r && r.truncated ? ' (pesa más del tope de Kino, 256 KB)' : '') + (/text\/html/i.test(ct) ? ' (llegó HTML, no imagen)' : ''));
  throw kino.error('unavailable', 'jara póster «' + slug + '»: la imagen no llegó');
}

registrarFuente({
  id: 'jara',
  etiqueta: 'AnimeJara',

  async buscar(q) {
    const texto = String(q || '').trim().slice(0, 100);
    if (texto.length < 2) return [];
    try {
      const r = await jaraTraerRonda('/?s=' + encodeURIComponent(texto), { timeoutMs: 10000 });
      if (!r.ok) return [];
      const items = jaraTarjetas(r.text, origenDe(r.url)).slice(0, 25);
      for (const it of items) it.badges = ['AnimeJara'];
      return items;
    } catch (e) {
      log('jara buscar', (e && e.message) || String(e));
      return [];
    }
  },

  async portada(solo) {
    let defs = [
      { id: 'jara-emision', titulo: 'En emisión · AnimeJara', ref: 'jara-emision', camino: '/emision' },
      /* v0.9.9: la fila «Catálogo» se retira — buzz no tiene /catalogo
       * NI /anime/ (404 sin cuerpo los dos, Registro 23:10-23:12): la
       * fila estaba muerta de hecho y pagaba 2 peticiones muertas por
       * armado al tope de Kino. */
      /* v0.6.24: géneros verificados por sonda v39 — todos responden
       * 200 y pagan con /genero/<slug>/page/N/ (estilo WordPress). */
      { id: 'jara-genero-accion', titulo: 'Acción · AnimeJara', ref: 'jara-genero-accion', camino: '/genero/accion' },
      { id: 'jara-genero-romance', titulo: 'Romance · AnimeJara', ref: 'jara-genero-romance', camino: '/genero/romance' },
      { id: 'jara-genero-comedia', titulo: 'Comedia · AnimeJara', ref: 'jara-genero-comedia', camino: '/genero/comedia' },
      { id: 'jara-genero-drama', titulo: 'Drama · AnimeJara', ref: 'jara-genero-drama', camino: '/genero/drama' }
    ];
    /* v0.6.26: en «Todas» solo se consulta el núcleo (tope de Kino:
     * 60 peticiones por llamada — la 0.6.25 lo reventó). */
    if (solo === true) {
      const nucleo = NUCLEO_TODAS.jara;
      if (nucleo) defs = defs.filter(function (d) { return nucleo.indexOf(d.id) >= 0; });
    }
    const rtas = await Promise.all(defs.map(async (def) => {
      try {
        const sirveFila = function (rr) { return jaraTarjetas(rr.text).length > 0; };
        const r = def.id === 'jara-catalogo'
          ? await jaraTraerCatalogo(def.camino, { timeoutMs: 10000 }, 1)
          : await jaraTraerRonda(def.camino, { timeoutMs: 10000 }, sirveFila);
        if (!r.ok) {
          /* v0.9.3: la fila que muere callada ya firma: el Registro del
           * teléfono (1 dic) enseñó la portada VACÍA sin una sola línea,
           * imposible de diagnosticar. v0.9.4: con motivoDeR el «HTTP 0»
           * dice SU causa (rechazo de Kino, DNS, timeout…). */
          log('jara fila «' + def.titulo + '»: ' + motivoDeR(r) + ' (0 tarjetas)');
          return null;
        }
        const items = jaraTarjetas(r.text, origenDe(r.url)).slice(0, 20);
        if (!items.length) {
          const anclas = (r.text.match(/\/anime\/[a-z0-9-]+/gi) || []).length;
          const hj = (r.text.match(/hj\.animejara\.com/gi) || []).length;
          const da = (r.text.match(/data-anime=/gi) || []).length;
          log('jara fila «' + def.titulo + '»: HTTP ' + r.status + ' pero 0 tarjetas (anclas=' + anclas + ' hj=' + hj + ' data-anime=' + da + ' letras=' + (r.text || '').length + ')');
          return null;
        }
        return { id: def.id, title: def.titulo, ref: def.ref, items: items };
      } catch (e) {
        log('jara fila «' + def.titulo + '» falló', (e && e.message) || String(e));
        return null;
      }
    }));
    const filas = [];
    for (const fila of rtas) if (fila) filas.push(fila);
    if (filas.length) {
      /* v0.9.9 «EL PINTOR DE ANILIST»: los pósters de henaojara exigen
       * Referer y el cargador de Kino no lo manda (sonda del vitral,
       * Registro 23:10: desnuda 403) — las cubiertas de AniList viajan
       * en su lugar, con caché eterna. La sonda del vitral se retira:
       * su veredicto ya está en los Registros. */
      /* v0.9.19 «EL PINTOR EN SU SITIO»: en el home y en «todas»
       * (portada(true)) el pintor SOLO aplica el caché eterno (CERO
       * peticiones a AniList); las consultas quedan para la pantalla
       * «jara» (portada() a secas), que tiene su propio presupuesto.
       * El Registro 23:06 (0.9.18) enseñó al pintor comiéndose el tope
       * de 60 DENTRO del home (pausa a las 23:06:35, «AniJing en
       * pausa») y al Inicio muriendo por ~1 s ante los 20 de Kino. */
      if (solo) {
        try {
          for (const fila of filas) {
            for (const it of (fila.items || [])) {
              const slugC = String((it && it.ref) || '').slice(5);
              if (!slugC) continue;
              const guardadoC = kino.storage.get('ajJaraKitsu2:' + slugC);
              if (guardadoC && guardadoC !== '-') it.poster = String(guardadoC);
            }
          }
        } catch (ePC) {}
      } else {
        try { await jaraPintarAniList(filas); } catch (ePk) {}
      }
      try {
        const hosts = {};
        for (const fila of filas) for (const it of (fila.items || [])) {
          const pm = /^https?:\/\/([^/]+)/i.exec(String(it.poster || it.imagen || ''));
          if (pm) hosts[pm[1]] = 1;
        }
        const lista = Object.keys(hosts).slice(0, 8).join(', ');
        if (lista) log('jara: imágenes en ' + lista);
      } catch (eIm) {}
    }
    return filas;
  },

  async hoja(ref, cursor) {
    const caminos = {
      'jara-emision': '/emision',
      'jara-catalogo': '/catalogo',
      'jara-genero-accion': '/genero/accion',
      'jara-genero-romance': '/genero/romance',
      'jara-genero-comedia': '/genero/comedia',
      'jara-genero-drama': '/genero/drama'
    };
    const camino = caminos[ref];
    if (!camino) return null;
    /* v0.6.11: el catálogo pagina con ?page=N — aprendido de sonda: la
     * página 2 responde 200 con títulos distintos; ?pagina=N se ignora
     * y /catalogo/page/2/ miente con su 404-con-contenido. Mientras una
     * página traiga un buen puñado de tarjetas, hay siguiente.
     * v0.6.24: los géneros pagan con /genero/<slug>/page/N/ (sonda v39:
     * WordPress de verdad, página 2 con primer item distinto). Y ojo:
     * las 404 de AnimeJara traen ~100 anclas de anime (la barra lateral
     * popular) — por eso una página de error se corta por ESTADO, no
     * por contenido. */
    const pag = parseInt(cursor, 10);
    const num = Number.isFinite(pag) && pag > 1 ? pag : 1;
    const esGenero = ref.indexOf('jara-genero-') === 0;
    let caminoCompleto;
    if (num > 1 && ref === 'jara-catalogo') caminoCompleto = camino + '?page=' + num;
    else if (num > 1 && esGenero) caminoCompleto = camino + '/page/' + num + '/';
    else caminoCompleto = camino;
    /* v0.9.5: la hoja también recorre las bases (la ganadora manda).
     * v0.9.7: el catálogo del dominio nuevo no tiene /catalogo (el
     * Registro lo sentenció): se cae a /anime/, el índice de series. */
    const r = ref === 'jara-catalogo'
      ? await jaraTraerCatalogo(null, { timeoutMs: 12000 }, num)
      : await jaraTraerRonda(caminoCompleto, { timeoutMs: 12000 });
    if (!r.ok) {
      /* fin de riel callado: el género llegó a su última página y el
       * sitio contestó 404 — la hoja se cierra sin escándalo. */
      if (num > 1 && esGenero) return { items: [], next: null };
      throw kino.error('unavailable', 'AnimeJara no respondió (status ' + r.status + ')', {
        userMessage: 'AnimeJara no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    const items = jaraTarjetas(r.text, origenDe(r.url)).slice(0, 60);
    /* v0.6.58: el teléfono juzga con el log — cuántas tarjetas parseó
     * cada página del catálogo y cuántas anclas trajo el HTML. */
    if (ref === 'jara-catalogo') {
      const anclas = (r.text.match(/\/anime\/[a-z0-9-]+/gi) || []).length;
      const hj = (r.text.match(/hj\.animejara\.com/gi) || []).length;
      const da = (r.text.match(/data-anime=/gi) || []).length;
      log('jara catálogo: ' + items.length + ' tarjetas de ' + anclas + ' anclas (página ' + num + ') hj=' + hj + ' data-anime=' + da);
    }
    let next = null;
    if ((ref === 'jara-catalogo' || esGenero) && items.length >= 6) next = String(num + 1); /* v0.6.56: umbral 12→6, una página corta ya no corta el riel */
    return { items: items, next: next };
  },

  async detalle(slug) {
    const r = await jaraTraerRonda('/anime/' + slug, { timeoutMs: 10000 });
    if (!r.ok || !r.text) return null;
    const serie = { title: slugATitulo(slug) };
    const h = /<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i.exec(r.text);
    if (h) serie.title = limpio(h[1]) || serie.title;
    const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(r.text);
    if (og) serie.poster = og[1].indexOf('//') === 0 ? 'https:' + og[1] : og[1];
    if (!serie.poster) {
      const pj = /hj\.animejara\.com\/api-web\/img\/[^"'\s>]+/i.exec(r.text);
      if (pj) serie.poster = 'https://' + pj[0];
    }
    const sinM = /<p[^>]*>([\s\S]{30,600}?)<\/p>/i.exec(r.text);
    if (sinM) serie.overview = limpio(sinM[1]).slice(0, 400);
    return serie;
  },

  async episodios(slug) {
    const r = await jaraTraerRonda('/anime/' + slug, { timeoutMs: 12000 });
    if (!r.ok || !r.text) {
      throw kino.error('unavailable', 'AnimeJara no entregó la serie', {
        userMessage: 'AnimeJara no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    /* Los episodios se SINTETIZAN desde las pestañas de temporada: cada
     * «data-season="N"» trae su «M episodios» cerca y los enlaces reales
     * siguen /episode/<slug>-N×M/ sin excepción (la ficha los carga por
     * JavaScript, así que no hay anclas que leer). */
    const texto = r.text;
    const pares = [];
    const tabRe = /data-season=["'](\d+)["']/g;
    let tm;
    while ((tm = tabRe.exec(texto)) && pares.length < 40) {
      const seg = texto.slice(tm.index + tm[0].length, tm.index + tm[0].length + 4000);
      const sm = /(\d+)\s*episodios/i.exec(seg);
      if (sm) pares.push({ season: parseInt(tm[1], 10), count: parseInt(sm[1], 10) });
    }
    if (!pares.length) {
      /* sin pestañas: la cabecera de la ficha dice «N Episodios» */
      const cm = /(\d+)\s*episodios/i.exec(texto);
      if (cm) pares.push({ season: 1, count: Math.min(parseInt(cm[1], 10), 200) });
    }
    if (!pares.length) {
      /* v0.9.7 — el patrón del dominio nuevo (Registro 21:59, sentencia
       * del diagnóstico de la 0.9.6): la ficha de henaojara cuelga TODOS
       * los capítulos como anclas directas /ver/<slug>-episodio-N, sin
       * data-season ni «N episodios». La lista sale de ellas. */
      const buzzRe = /\/ver\/([a-z0-9-]+)-episodio-(\d+)/gi;
      const numeros = [];
      const vistosN = {};
      let bm;
      while ((bm = buzzRe.exec(texto)) && numeros.length < 400) {
        if (bm[1] !== slug) continue;
        const nb = parseInt(bm[2], 10);
        if (!nb || vistosN[nb]) continue;
        vistosN[nb] = 1;
        numeros.push(nb);
      }
      if (numeros.length) {
        numeros.sort(function (a, b) { return a - b; });
        const listaB = [];
        for (const nb of numeros) {
          listaB.push({
            season: 1,
            number: nb,
            ref: 'jara:' + slug + '-episodio-' + nb + ':' + nb,
            title: 'Episodio ' + nb
          });
        }
        log('jara ficha «' + slug + '»: ' + listaB.length + ' episodios del patrón nuevo (/ver/<slug>-episodio-N)');
        return { series: { title: slugATitulo(slug), poster: { source: 'plugin', handle: 'jara-poster-' + slug } }, episodes: listaB };
      }
      /* v0.9.6 — diagnóstico de la ficha del dominio nuevo: el Registro
       * guarda tamaño, temporadas y una muestra de anclas para sentenciar
       * la estructura real de henaojara.buzz. */
      const dts = (texto.match(/data-season/g) || []).length;
      const anclas = [];
      const anRe = /href\s*=\s*["']([^"']{6,160})["']/gi;
      let am;
      while ((am = anRe.exec(texto)) && anclas.length < 60) {
        const h = am[1];
        if (/episode|capitulo|ver\/|watch|temporada|season/i.test(h)) anclas.push(h);
      }
      const muestra = anclas.slice(0, 12).join(' | ').slice(0, 900);
      log('jara ficha «' + slug + '»: sin capítulos legibles (letras=' + texto.length + ' data-season=' + dts + '); anclas: ' + (muestra || '(ninguna)'));
      throw kino.error('not_found', 'AnimeJara: 0 capítulos', {
        userMessage: 'No se pudieron leer los capítulos de esta serie en AnimeJara.'
      });
    }
    const lista = [];
    for (const par of pares) {
      const total = Math.min(par.count, 400);
      for (let n = 1; n <= total; n++) {
        lista.push({
          season: par.season,
          number: n,
          ref: 'jara:' + slug + '-' + par.season + 'x' + n + ':' + n,
          title: 'Episodio ' + n
        });
      }
    }
    return { series: { title: slugATitulo(slug) }, episodes: lista };
  },

  async resolver(epslug, n, idx) {
    /* v0.9.7: dos plantillas de episodio. La vieja (/episode/<slug>/, la
     * del animejara.com de siempre) y la del dominio nuevo
     * (/ver/<slug>-episodio-N, Registro 21:59): el ref la decide
     * («jara:serie-episodio-3:3» vs «jara:serie-1x3:3»). Y la página del
     * episodio viaja por la RONDA (antes iba derecha a BASE_JARA, el
     * dominio con DNS muerto en el teléfono). */
    const esNuevo = /-episodio-\d+$/.test(epslug);
    const caminoEp = esNuevo ? '/ver/' + epslug : '/episode/' + epslug + '/';
    const epUrl = jaraBaseDe() + caminoEp;
    /* v0.6.10: AnimeJara sirve esta página con estado 404 y el contenido
     * completo adentro (título, enlaces, iframe): se lee el cuerpo igual
     * y se valida por contenido — un 404 de verdad no trae «enlaces» ni
     * «streamhj», y esos sí se quedan en el error honesto. */
    const r = await jaraTraerRonda(caminoEp, { timeoutMs: 10000, cuerpoSiempre: true });
    let embeds = [];
    if (!r.text || !/const\s+enlaces|streamhj\.top/i.test(r.text)) {
      /* v0.9.9 «LOS BOTONES DEL CAPITULO»: la radiografía (Registro
       * 23:11) sentenció dónde vive el player del dominio nuevo:
       * atributos data-player (8 por página) que activa capitulo.js.
       * Los valores viajan en base64 o URL pelada; se decodifican y
       * los que parecen embeds entran al flujo de servidores de
       * abajo. Si no, la radiografía ampliada enseña los valores
       * crudos y el arranque de capitulo.js para la siguiente cura. */
      const tRad = r.text || '';
      const brutosDP = [];
      const dpRe = /data-player\s*=\s*["']([^"']{4,500})["']/gi;
      let dpm;
      while ((dpm = dpRe.exec(tRad)) && brutosDP.length < 10) brutosDP.push(dpm[1]);
      const candidatas = [];
      for (const bruto of brutosDP) {
        let u = '';
        if (/^https?:\/\//i.test(bruto)) u = bruto;
        else if (/^[A-Za-z0-9+/=_-]{8,}$/.test(bruto)) {
          const dec = b64Texto(String(bruto).replace(/-/g, '+').replace(/_/g, '/')) || b64Latin1(String(bruto).replace(/-/g, '+').replace(/_/g, '/'));
          if (/^https?:\/\//i.test(dec)) u = dec;
        }
        if (u && candidatas.indexOf(u) < 0) candidatas.push(u);
      }
      if (candidatas.length) {
        log('jara episodio «' + epslug + '»: ' + brutosDP.length + ' data-player → ' + candidatas.length + ' embeds: ' + candidatas.slice(0, 4).join(' | ').slice(0, 400));
        embeds = candidatas.slice(0, 4);
      } else {
        const iframes = (tRad.match(/<iframe\b/gi) || []).length;
        const marcas = (tRad.match(/streamhj|streamtape|dood|mega\.nz|mp4upload|filemoon|vidmoly|solidfile|smoothpre|playvrms|animejara|hj\./gi) || []).length;
        const muestraDP = brutosDP.slice(0, 4).join(' § ').slice(0, 400);
        let cabezaJs = '';
        if (!kino.storage.get('ajJaraCapJs')) {
          try {
            const rc = await traer(jaraBaseDe() + '/js/capitulo.js', { headers: { Referer: jaraBaseDe() + '/', 'User-Agent': UA }, timeoutMs: 9000 });
            if (rc.ok && rc.text) {
              cabezaJs = rc.text.slice(0, 700);
              try { kino.storage.set('ajJaraCapJs', rc.text.slice(0, 4000)); } catch (eCJ) {}
            }
          } catch (eCap) {}
        } else {
          cabezaJs = String(kino.storage.get('ajJaraCapJs') || '').slice(0, 700);
        }
        log('jara episodio «' + epslug + '»: sin player legible (letras=' + tRad.length + ' iframes=' + iframes + ' marcas=' + marcas + ' data-player=' + brutosDP.length + '); valores: ' + (muestraDP || '(ninguno)') + '; capitulo.js: ' + (cabezaJs.replace(/\s+/g, ' ').slice(0, 500) || '(no llegó)'));
        throw kino.error('not_found', 'AnimeJara no entregó el episodio', {
          userMessage: 'No se pudo abrir este episodio en AnimeJara.'
        });
      }
    }
    /* El player vive en streamhj.top: la página trae el array «enlaces»
     * (un embed por idioma; japonés, latino, castellano) y su botón
     * correspondiente con el nombre del idioma. Cada embed lista sus
     * hosters en onclick playVideo('URL'). */
    const enlacesM = /const\s+enlaces\s*=\s*\[([\s\S]{0,4000}?)\]/.exec(r.text);
    if (enlacesM) {
      const uRe = /["']([^"']+)["']/g;
      let um;
      while ((um = uRe.exec(enlacesM[1])) && embeds.length < 4) {
        let u = um[1].replace(/\\\//g, '/').replace(/&#0?38;/g, '&');
        if (/streamhj\.top/i.test(u)) embeds.push(u);
      }
    }
    if (!embeds.length) {
      const ifM = /<iframe\b[^>]*src\s*=\s*["']([^"']*streamhj\.top[^"']*)["']/i.exec(r.text);
      if (ifM) embeds.push(ifM[1].replace(/&#0?38;/g, '&'));
    }
    const idiomas = [];
    const idRe = /lang-name["'][^>]*>([^<]{2,20})</gi;
    let idm;
    while ((idm = idRe.exec(r.text)) && idiomas.length < 4) idiomas.push(limpio(idm[1]));
    const servers = [];
    const vistos = {};
    for (let e = 0; e < embeds.length; e++) {
      if (queda() < 12000) break;
      let txtEmb = '';
      try {
        const re2 = await traer(embeds[e], { headers: { Referer: jaraBaseDe() + '/', 'User-Agent': UA }, timeoutMs: 9000, cuerpoSiempre: true });
        if (re2.text) txtEmb = re2.text;
      } catch (e2) {
        log('embed de AnimeJara falló', (e2 && e2.message) || String(e2));
      }
      if (!txtEmb) continue;
      const sufijo = (embeds.length > 1 && idiomas[e]) ? ' · ' + idiomas[e] : '';
      const pvRe = /playVideo\((?:&quot;|["'])(https?:\/\/(?:[^"'<&]|\&(?!quot;))+)/gi;
      let pm;
      while ((pm = pvRe.exec(txtEmb))) {
        const u = desescapar(pm[1]);
        const tipo = detectarTipo('', u);
        if (!tipo || tipo === 'generic' || tipo === 'multi') continue;
        const clave = tipo + '|' + u;
        if (vistos[clave]) continue;

        vistos[clave] = true;
        servers.push({ nombre: '', url: u, tipo: tipo, sufijo: sufijo });
      }
      log('jara embed ' + (e + 1) + ' de ' + embeds.length + ': ' + servers.length + ' servidores');
    }
    /* v0.6.11: los «multi» que la página trae de propina (los iframes de
     * streamhj) son landings, no reproductores: cada captura se come 20 s
     * y nunca pesca nada (el teléfono lo demostró tres veces seguidas).
     * Los embeds ya entregaron los hosters de verdad; los multis fuera. */
    const todos = servers.concat(servidoresDePagina(r.text).filter(function (s) { return s.tipo !== 'multi'; }));
    return await probarConCaptura(epUrl, todos, idx, function (i) {
      return 'jara:' + epslug + ':' + (n || 1) + ':' + i;
    }, 'AnimeJara', jaraBaseDe());
  }
});

/* ---------- fuente: Anime-JL (anime-jl.net, descargas Mega/Mediafire) ---------- */

/* v0.6.60 «El relevo»: sale VerAnime (su muro de Cloudflare nunca cedió:
 * ni galleta ni navegador oculto pasaron el reto) y entra Anime-JL, un
 * catálogo ordenado con fichas /anime/<id>/<slug>/, lista de episodios
 * con anclas /anime/<id>/<slug>/episodio-N/ y página de episodio con
 * opciones de servidores online (filemoon, mp4upload, vidhide, streamwish,
 * filelions…) que el cosechador genérico lee. Sus descargas son VIP,
 * así que la reproducción vive en las opciones online. */
const BASE_JL = 'https://www.anime-jl.net';

function jlTarjetas(html) {
  /* Las tarjetas del catálogo son anclas /anime/<id>/<slug>/ (SIN
   * /episodio-) con el póster dentro de la ventana; el título viene en
   * el h3 o en el alt de la imagen. */
  const re = /<a\b[^>]*href\s*=\s*["'][^"']*\/anime\/(\d+)\/([^"'?#]+)\/?["'][^>]*>([\s\S]{0,3200}?)<\/a>/gi;
  const items = [];
  const indice = {};
  let m;
  while ((m = re.exec(String(html || ''))) && items.length < 40) {
    const slug = m[1] + '/' + m[2];
    if (indice[slug]) continue;
    const ventana = m[3];
    let poster = posterEnVentana(ventana);
    if (!poster) poster = posterAntesDe(String(html || ''), m.index);
    let titulo = '';
    const h = /<h[1-6][^>]*>([\s\S]{1,200}?)<\/h[1-6]>/i.exec(ventana);
    if (h) titulo = limpio(h[1]);
    if (!titulo) {
      const al = /alt\s*=\s*["']([^"']{2,})["']/i.exec(ventana);
      if (al) titulo = decHtml(al[1]);
    }
    if (!titulo || titulo.length < 2) titulo = slugATitulo(m[2]);
    const item = {
      id: 'jl-' + slug.replace(/\//g, '-'),
      ref: 'jl:' + slug,
      title: titulo.slice(0, 200),
      kind: 'series'
    };
    if (poster) item.poster = absolutizar(poster, BASE_JL);
    indice[slug] = item;
    items.push(item);
  }
  return items;
}

function jlCaminoConPagina(camino, num) {
  const base = String(camino || '/animes');
  if (num > 1) return base + (base.indexOf('?') >= 0 ? '&' : '?') + 'page=' + num;
  return base;
}

registrarFuente({
  id: 'jl',
  etiqueta: 'Anime-JL',

  async buscar(q) {
    const texto = String(q || '').trim().slice(0, 100);
    if (texto.length < 2) return [];
    try {
      const r = await traer(BASE_JL + '/animes?q=' + encodeURIComponent(texto), { timeoutMs: 12000, cuerpoSiempre: true });
      if (!r.ok) return [];
      const items = jlTarjetas(r.text).slice(0, 25);
      for (const it of items) it.badges = ['Anime-JL'];
      return items;
    } catch (e) {
      log('jl buscar', (e && e.message) || String(e));
      return [];
    }
  },

  async portada(solo) {
    /* Dos filas verificadas: el catálogo entero (/animes) y su orden
     * «Recientemente actualizados» (?order=created, visto en el sitio).
     * En «Todas» solo el núcleo (tope de peticiones de Kino). */
    let defs = [
      { id: 'jl-catalogo', titulo: 'Catálogo · Anime-JL', camino: '/animes' },
      { id: 'jl-recientes', titulo: 'Recientes · Anime-JL', camino: '/animes?order=created' }
    ];
    if (solo === true) {
      const nucleo = NUCLEO_TODAS.jl;
      if (nucleo) defs = defs.filter(function (d) { return nucleo.indexOf(d.id) >= 0; });
    }
    const rtas = await Promise.all(defs.map(async (def) => {
      try {
        const r = await traer(BASE_JL + jlCaminoConPagina(def.camino, 1), { timeoutMs: 12000, cuerpoSiempre: true });
        const items = r && r.ok ? jlTarjetas(r.text).slice(0, 20) : [];
        if (!items.length && r && r.text) {
          log('jl fila «' + def.titulo + '»: status ' + r.status + ', ' + r.text.length + ' letras, 0 tarjetas');
        }
        return items.length ? { id: def.id, title: def.titulo, ref: def.id, camino: def.camino, items: items } : null;
      } catch (e) {
        log('jl fila «' + def.titulo + '» falló', (e && e.message) || String(e));
        return null;
      }
    }));
    const filas = [];
    for (const fila of rtas) if (fila) filas.push(fila);
    return filas;
  },

  async hoja(ref, cursor) {
    const defs = { 'jl-catalogo': '/animes', 'jl-recientes': '/animes?order=created' };
    const camino = defs[ref];
    if (!camino) return null;
    const pagina = parseInt(cursor, 10);
    const num = Number.isFinite(pagina) && pagina > 1 ? pagina : 1;
    /* v0.6.64 «El segundo intento»: el catálogo de Anime-JL tropieza a
     * ratos (status 500 del sitio y status 0 de red en el teléfono, uno
     * tras otro al bajar por el catálogo). Antes de rendir, un segundo
     * intento tras una pausa corta: un 500 pasajero no debe cortar el
     * scroll. */
    let r = await traer(BASE_JL + jlCaminoConPagina(camino, num), { timeoutMs: 12000, cuerpoSiempre: true });
    if (!r.ok) {
      log('jl hoja «' + ref + '» página ' + num + ': status ' + r.status + ' — segundo intento');
      await pausa(1500); /* v0.6.95: kino.sleep si está — el runtime no tiene setTimeout. */
      r = await traer(BASE_JL + jlCaminoConPagina(camino, num), { timeoutMs: 12000, cuerpoSiempre: true });
    }
    if (!r.ok) {
      throw kino.error('unavailable', 'Anime-JL no respondió (status ' + r.status + ')', {
        userMessage: 'Anime-JL no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    const items = jlTarjetas(r.text).slice(0, 60);
    /* El catálogo no anuncia «Página X de Y»: hay siguiente si la página
     * vino llena (Kino corta solo cuando una página vuelve vacía). */
    const next = items.length >= 8 ? String(num + 1) : null;
    return { items: items, next: next };
  },

  async detalle(slug) {
    const r = await traer(BASE_JL + '/anime/' + slug + '/', { timeoutMs: 12000, cuerpoSiempre: true });
    if (!r.ok || !r.text) return null;
    const serie = { title: slugATitulo(slug.split('/').pop() || slug) };
    const h = /<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i.exec(r.text);
    if (h) serie.title = limpio(h[1]) || serie.title;
    const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(r.text);
    if (og) serie.poster = og[1].indexOf('//') === 0 ? 'https:' + og[1] : og[1];
    const sinM = /<p[^>]*>([\s\S]{30,600}?)<\/p>/i.exec(r.text);
    if (sinM) serie.overview = limpio(sinM[1]).slice(0, 400);
    return serie;
  },

  async episodios(slug) {
    /* v0.9.47: el fetch de la ficha tropieza a ratos (el log del
     * usuario: «Anime-JL no entregó la serie» a la primera, la ficha
     * cargó bien un minuto después). Mismo remedio que la hoja desde
     * 0.6.64: un segundo intento tras una pausa corta. */
    let r = await traer(BASE_JL + '/anime/' + slug + '/', { timeoutMs: 12000, cuerpoSiempre: true });
    if (!r.ok || !r.text) {
      log('jl ficha «' + slug + '»: status ' + r.status + ' — segundo intento');
      /* v0.9.50: pausaDique también aquí — el reintento respeta el
       * descanso del dique si el fallo fue el tope de Kino. */
      await pausaDique(1500);
      r = await traer(BASE_JL + '/anime/' + slug + '/', { timeoutMs: 12000, cuerpoSiempre: true });
    }
    if (!r.ok || !r.text) {
      if (topeActivo()) {
        throw kino.error('unavailable', 'Anime-JL: tope de Kino activo', {
          userMessage: TOPE_MSJ
        });
      }
      throw kino.error('unavailable', 'Anime-JL no entregó la serie', {
        userMessage: 'Anime-JL no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    /* La ficha trae «Lista de episodios»: anclas
     * /anime/<id>/<slug-ep>/episodio-N/. El slug del episodio puede
     * diferir del de la ficha (re-subidas), así que el ref guarda el
     * camino completo del episodio. v0.6.61: regex floja sobre el href
     * (el teléfono dio 0 capítulos con la estricta) y diagnóstico en
     * el log con conteos y una muestra. */
    const texto = String(r.text || '');
    const vistos = new Set();
    const lista = [];
    /* v0.6.62: el teléfono mostró 12 menciones de episodio y 0 anclas con
     * la regex con comillas — los href de Anime-JL pueden ir sin comillas.
     * Ahora se acepta href pelado (con o sin comillas). */
    const re = /href\s*=\s*["']?([^"'\s>]*\/anime\/[^"'\s>]*\/episodio-(\d+)[^"'\s>]*)["']?/gi;
    let m;
    while ((m = re.exec(texto)) && lista.length < 400) {
      let camino = decHtml(m[1]);
      const num = parseInt(m[2], 10);
      if (num < 1 || num > 9999 || vistos.has(num)) continue;
      /* del href se queda solo con el camino /anime/<id>/<slug>/episodio-N */
      const cm = /\/anime\/[^"']*\/episodio-\d+/.exec(camino);
      if (!cm) continue;
      camino = cm[0].replace(/\/$/, '');
      camino = camino.replace(/^\/anime\//, '');
      vistos.add(num);
      lista.push({ season: 1, number: num, ref: 'jl:' + camino + ':' + num, title: 'Episodio ' + num });
    }
    /* v0.6.63 «La lista escondida»: la ficha de Anime-JL NO trae anclas —
     * los episodios viven en un script: var episodes = [[12,"episodio-12",
     * "episodes_tumbl/….jpg",""],…] y renderEpisodes() los pinta con
     * JavaScript. Se lee la variable (JSON con comillas simples no hay;
     * los elementos son [num, "episodio-N", portada, ""]) y el camino se
     * arma con var anime_info = ["2624", título, "slug", …]. */
    if (!lista.length) {
      const aiM = /var\s+anime_info\s*=\s*\[\s*"(\d+)"\s*,[\s\S]{0,300}?"([a-z0-9-]+)"/i.exec(texto);
      const epRe = /\[\s*(\d{1,4})\s*,\s*"episodio-\d+"/g;
      let e;
      while ((e = epRe.exec(texto)) && lista.length < 400) {
        const num = parseInt(e[1], 10);
        if (num < 1 || num > 9999 || vistos.has(num)) continue;
        vistos.add(num);
        const camino = aiM ? (aiM[1] + '/' + aiM[2]) : slug;
        lista.push({ season: 1, number: num, ref: 'jl:' + camino + ':' + num, title: 'Episodio ' + num });
      }
      if (lista.length) log('jl ficha «' + slug + '»: ' + lista.length + ' episodios leídos del script var episodes');
    }
    log('jl ficha «' + slug + '»: ' + lista.length + ' episodios de ' + (texto.match(/episodio-\d+/gi) || []).length + ' menciones (' + texto.length + ' letras)');
    if (!lista.length) {
      /* v0.6.62: la muestra apunta a la PRIMERA mención de episodio-N
       * (250 letras atrás y 350 adelante).
       * v0.9.14 «El censo de la ficha»: la ficha nueva ya no trae NI
       * anclas NI el script var episodes (Registro 08:41:52: 106 mil
       * letras y CERO menciones de episodio). Sin mención alguna no hay
       * muestra que valga: se censa lo que la ficha SÍ tiene — los
       * caminos href más comunes y la primera palabra pista — y con ese
       * censo del Registro se escribe la cura exacta. */
      const mM = /episodio-\d+/i.exec(texto);
      const iM = mM ? mM.index : -1;
      if (iM >= 0) {
        log('jl diagnóstico: ' + texto.slice(Math.max(0, iM - 250), iM + 350).replace(/\s+/g, ' '));
      } else {
        const censo = {};
        const reH = /href\s*=\s*["']?([^"'\s>#]+)/gi;
        let h;
        const animes = [];
        const jl2s = [];
        while ((h = reH.exec(texto))) {
          const c = String(h[1] || '').replace(/^https?:\/\/[^\/]+/i, '');
          if (!c || c.charAt(0) !== '/') continue;
          if (/^\/anime\//i.test(c) && animes.length < 3) animes.push(c.slice(0, 100));
          if (/animejl2/i.test(c) && jl2s.length < 3) jl2s.push(c.slice(0, 100));
          const forma = '/' + (c.split('?')[0].split('/').filter(Boolean).slice(0, 2).join('/') || '…');
          censo[forma] = (censo[forma] || 0) + 1;
        }
        const formas = Object.keys(censo).sort(function (a, b) { return censo[b] - censo[a]; }).slice(0, 8);
        const engM = /(episode|cap\u00edtulo|data-ep|player)/i.exec(texto);
        log('jl censo: ' + formas.map(function (f) { return f + '×' + censo[f]; }).join(' ') + (engM ? ' | pista: ' + engM[0] + ' @' + engM.index : ' | sin pistas'));
        /* v0.9.15 «RADIOGRAFÍA V2»: el censo de la 0.9.14 dio las pistas
         * (/animejl2×5, /animeflv/css, la palabra «Episode» en el char
         * 78890) pero no el punto exacto. Ahora se publica el contexto
         * de la pista (300 letras alrededor, que delatan el script o el
         * JSON donde viven los episodios), los hrefs COMPLETOS bajo
         * /anime/<id> y /animejl2/ y los scripts .js de la página. */
        if (engM) {
          log('jl censo v2 pista: …' + texto.slice(Math.max(0, engM.index - 150), engM.index + 250).replace(/\s+/g, ' ').trim().slice(0, 380) + '…');
        }
        const jsRe = /src\s*=\s*["']([^"'\s>]+\.js[^"'\s>]*)/gi;
        const jss = [];
        let j;
        while ((j = jsRe.exec(texto)) && jss.length < 4) jss.push(String(j[1]).slice(0, 90));
        log('jl censo v2 enlaces: ' + (animes.length ? '/anime/ ' + animes.join(' § ') + ' | ' : '') + (jl2s.length ? 'jl2 ' + jl2s.join(' § ') + ' | ' : '') + (jss.length ? 'js ' + jss.join(' § ') : 'sin js'));
      }
    }
    /* v0.9.16 «LA PRUEBA DEL AJAX»: el censo v2 del teléfono (09:52)
     * sentenció que la ficha nueva es la plantilla animeflv
     * (/animeflv/css, barra «Mayor a menor» con sortEpisodes) con el
     * contenedor de episodios VACÍO en el HTML: la lista llega por
     * AJAX. Se prueba el endpoint canónico de esa plantilla; SOLO se
     * leen episodios de un JSON verificado en vivo con números de
     * episodio dentro (nada de fe). */
    if (!lista.length) {
      const idNum = String(slug).split('/')[0];
      if (/^\d+$/.test(idNum)) {
        let rA = null;
        try {
          rA = await traer(BASE_JL + '/api/anime/episodes?id=' + idNum, { timeoutMs: 8000, cuerpoSiempre: true, headers: { Referer: BASE_JL + '/anime/' + slug + '/', 'X-Requested-With': 'XMLHttpRequest' } });
        } catch (eA3) { rA = null; }
        log('jl ajax: status ' + (rA ? rA.status : 0) + (rA && rA.text ? ', dice: ' + String(rA.text).replace(/\s+/g, ' ').trim().slice(0, 160) : ', sin cuerpo'));
        if (rA && rA.ok && rA.text) {
          let jA = null;
          try { jA = JSON.parse(rA.text); } catch (eJ4) { jA = null; }
          const candA = jA ? (Array.isArray(jA) ? jA : (jA && Array.isArray(jA.episodes) ? jA.episodes : (jA && Array.isArray(jA.data) ? jA.data : null))) : null;
          if (candA) {
            let nuevosA = 0;
            for (let iA = 0; iA < candA.length && lista.length < 400; iA++) {
              const cE = candA[iA];
              let nCrudo = null;
              if (typeof cE === 'number') nCrudo = cE;
              else if (Array.isArray(cE)) nCrudo = cE[0];
              else if (cE && typeof cE === 'object') {
                if (typeof cE.number === 'number') nCrudo = cE.number;
                else if (typeof cE.num === 'number') nCrudo = cE.num;
                else if (typeof cE.episode === 'number') nCrudo = cE.episode;
                else if (typeof cE.number === 'string') nCrudo = cE.number;
                else if (typeof cE.num === 'string') nCrudo = cE.num;
              }
              const nE = parseInt(nCrudo, 10);
              if (!(nE >= 1 && nE <= 9999) || vistos.has(nE)) continue;
              vistos.add(nE);
              lista.push({ season: 1, number: nE, ref: 'jl:' + slug + ':' + nE, title: 'Episodio ' + nE });
              nuevosA++;
            }
            if (nuevosA) log('jl ficha «' + slug + '»: ' + nuevosA + ' episodios del ajax /api/anime/episodes (id ' + idNum + ')');
          }
        }
      }
      /* v0.9.16 «CENSO V3»: si el ajax no bastó, se publican TODOS los
       * scripts .js (el v2 solo vio 4 y faltaba el script propio de la
       * app, que delata el endpoint real), la rebanada desde la barra de
       * orden (el contenedor vacío y sus data-atributos) y la primera
       * mención de api/ajax en el HTML. */
      const jsRe3 = /src\s*=\s*["']([^"'\s>]+\.js[^"'\s>]*)/gi;
      const jss3 = [];
      let j3;
      while ((j3 = jsRe3.exec(texto)) && jss3.length < 8) jss3.push(String(j3[1]).slice(0, 90));
      log('jl censo v3 js: ' + (jss3.length ? jss3.join(' § ') : 'sin js'));
      const lM = /lstopt-frm/i.exec(texto);
      if (lM) log('jl censo v3 lista: …' + texto.slice(lM.index, lM.index + 420).replace(/\s+/g, ' ').trim().slice(0, 400) + '…');
      const aM = /(\/api\/[a-z0-9\/_-]+|XMLHttpRequest)/i.exec(texto);
      if (aM) log('jl censo v3 api: …' + texto.slice(Math.max(0, aM.index - 120), aM.index + 220).replace(/\s+/g, ' ').trim().slice(0, 320) + '…');
      /* v0.9.17 «CENSO V4 + SONDEO DE HENTAIJL»: la v3 del teléfono
       * (22:41) delató el corazón de la ficha nueva: su script propio
       * hace $.getJSON("https://hentaijl.com/api/episodes", …) contra
       * el DOMINIO HERMANO. Se publica una rebanada LARGA alrededor de
       * esa llamada (los parámetros y el cuerpo de $.each: cómo filtra
       * y qué href construye) y se SONDEA el endpoint directo (status,
       * cabeza del JSON, entradas que casen con nuestra serie). */
      const hM = /api\/episodes/.exec(texto);
      if (hM) log('jl censo v4 llamada: …' + texto.slice(Math.max(0, hM.index - 500), hM.index + 500).replace(/\s+/g, ' ').trim().slice(0, 900) + '…');
      let rH = null;
      try { rH = await traer('https://hentaijl.com/api/episodes', { timeoutMs: 8000, cuerpoSiempre: true, headers: { Referer: BASE_JL + '/anime/' + slug + '/' } }); } catch (eH) { rH = null; }
      log('jl hentaijl: status ' + (rH ? rH.status : 0) + (rH && rH.text ? ', dice: ' + String(rH.text).replace(/\s+/g, ' ').trim().slice(0, 240) : ', sin cuerpo'));
      if (rH && rH.ok && rH.text) {
        let jH = null; try { jH = JSON.parse(rH.text); } catch (eJ5) { jH = null; }
        if (Array.isArray(jH)) {
          log('jl hentaijl: JSON con ' + jH.length + ' entradas; entrada 0: ' + String(JSON.stringify(jH[0])).replace(/\s+/g, ' ').slice(0, 260));
          const sSlug = String(slug.split('/').pop() || '');
          const enH = jH.filter(v => v && v.post && (String(v.post.id) === idNum || (v.post.url && String(v.post.url).indexOf(sSlug) >= 0)));
          log('jl hentaijl: ' + enH.length + ' entradas casan con «' + slug + '»' + (enH.length ? '; muestra: ' + String(JSON.stringify(enH[0])).replace(/\s+/g, ' ').slice(0, 260) : ''));
        } else if (jH && typeof jH === 'object') {
          log('jl hentaijl: JSON objeto con claves ' + String(Object.keys(jH)).slice(0, 180));
        }
      }
      /* v0.9.18 «LAS PUERTAS FINALES DE JL»: la sonda de la 0.9.17
       * sentenció que /api/episodes SIN parámetros solo devuelve las 8
       * últimas novedades del sitio hermano (0 casaban con nuestra
       * serie) y el censo v4 dio la receta completa del enlace:
       * /hentai/<post.id>/<post.url>/<episodio-N>. Quedan tres puertas
       * por tantear: el endpoint CON id, el rastro /animejl2 (5
       * menciones en la ficha, camino aún no visitado) y la ficha
       * hermana en el dominio hentai. */
      let rH2 = null;
      try { rH2 = await traer('https://hentaijl.com/api/episodes?id=' + idNum, { timeoutMs: 8000, cuerpoSiempre: true, headers: { Referer: BASE_JL + '/anime/' + slug + '/' } }); } catch (eH2) { rH2 = null; }
      log('jl puerta id: status ' + (rH2 ? rH2.status : 0) + (rH2 && rH2.text ? ', dice: ' + String(rH2.text).replace(/\s+/g, ' ').trim().slice(0, 180) : ', sin cuerpo'));
      if (rH2 && rH2.ok && rH2.text) {
        let jH2 = null; try { jH2 = JSON.parse(rH2.text); } catch (eJ6) { jH2 = null; }
        if (Array.isArray(jH2)) {
          const sS2 = String(slug.split('/').pop() || '');
          const enH2 = jH2.filter(v => v && v.post && (String(v.post.id) === idNum || (v.post.url && String(v.post.url).indexOf(sS2) >= 0)));
          log('jl puerta id: ' + jH2.length + ' entradas, ' + enH2.length + ' casan con «' + slug + '»' + (enH2.length ? '; muestra: ' + String(JSON.stringify(enH2[0])).replace(/\s+/g, ' ').slice(0, 240) : ''));
        }
      }
      const a5M = /animejl2[^"'\s>]*/i.exec(texto);
      if (a5M) log('jl censo v5 animejl2: …' + texto.slice(Math.max(0, a5M.index - 250), a5M.index + 350).replace(/\s+/g, ' ').trim().slice(0, 550) + '…');
      let rA5 = null;
      try { rA5 = await traer(BASE_JL + '/animejl2/' + slug + '/', { timeoutMs: 8000, cuerpoSiempre: true }); } catch (eA5) { rA5 = null; }
      if (rA5 && rA5.ok && rA5.text) {
        const epM5 = /episodio-\d+/i.exec(rA5.text);
        log('jl animejl2: status ' + rA5.status + ', letras ' + rA5.text.length + (epM5 ? ', pista: …' + rA5.text.slice(Math.max(0, epM5.index - 160), epM5.index + 240).replace(/\s+/g, ' ').trim().slice(0, 380) + '…' : ', sin menciones de episodio; dice: ' + String(rA5.text).replace(/\s+/g, ' ').trim().slice(0, 140)));
      } else {
        log('jl animejl2: status ' + (rA5 ? rA5.status : 0) + (rA5 && rA5.text ? ', dice: ' + String(rA5.text).replace(/\s+/g, ' ').trim().slice(0, 140) : ', sin cuerpo'));
      }
      let rH3 = null;
      try { rH3 = await traer('https://hentaijl.com/hentai/' + slug + '/', { timeoutMs: 8000, cuerpoSiempre: true, headers: { Referer: BASE_JL + '/anime/' + slug + '/' } }); } catch (eH3) { rH3 = null; }
      if (rH3 && rH3.ok && rH3.text) {
        const epM6 = /episodio-\d+/i.exec(rH3.text);
        log('jl hermana: status ' + rH3.status + ', letras ' + rH3.text.length + (epM6 ? ', pista: …' + rH3.text.slice(Math.max(0, epM6.index - 160), epM6.index + 240).replace(/\s+/g, ' ').trim().slice(0, 380) + '…' : ', sin menciones de episodio; dice: ' + String(rH3.text).replace(/\s+/g, ' ').trim().slice(0, 140)));
      } else {
        log('jl hermana: status ' + (rH3 ? rH3.status : 0) + (rH3 && rH3.text ? ', dice: ' + String(rH3.text).replace(/\s+/g, ' ').trim().slice(0, 140) : ', sin cuerpo'));
      }
      /* v0.9.47 «LA PUERTA PROPIA»: la hermana hentaijl sirve su lista
       * en /api/episodes con forma {post_id, number, post:{id,url}};
       * Anime-JL es la misma plantilla con dominio propio, así que la
       * puerta canónica aquí sería BASE_JL + '/api/episodes?id=' —
       * distinta de la /api/anime/episodes (404 en el log) que probó
       * 0.9.16. Solo se aceptan entradas que casen con NUESTRO id y
       * refs con el camino de la ficha (que existe). */
      let rP = null;
      try { rP = await traer(BASE_JL + '/api/episodes?id=' + idNum, { timeoutMs: 8000, cuerpoSiempre: true, headers: { Referer: BASE_JL + '/anime/' + slug + '/', 'X-Requested-With': 'XMLHttpRequest' } }); } catch (eP2) { rP = null; }
      log('jl puerta propia: status ' + (rP ? rP.status : 0) + (rP && rP.text ? ', dice: ' + String(rP.text).replace(/\s+/g, ' ').trim().slice(0, 180) : ', sin cuerpo'));
      if (rP && rP.ok && rP.text) {
        let jP = null; try { jP = JSON.parse(rP.text); } catch (eJ7) { jP = null; }
        const candP = jP ? (Array.isArray(jP) ? jP : (Array.isArray(jP.episodes) ? jP.episodes : (Array.isArray(jP.data) ? jP.data : null))) : null;
        if (candP) {
          let propios = 0;
          for (let iP = 0; iP < candP.length && lista.length < 400; iP++) {
            const cP = candP[iP];
            if (!cP || typeof cP !== 'object') continue;
            const idP = String(cP.post_id != null ? cP.post_id : (cP.post && cP.post.id));
            if (idP !== idNum) continue;
            const nP = parseInt(cP.number != null ? cP.number : (cP.episode || cP.num), 10);
            if (!(nP >= 1 && nP <= 9999) || vistos.has(nP)) continue;
            vistos.add(nP);
            lista.push({ season: 1, number: nP, ref: 'jl:' + slug + ':' + nP, title: 'Episodio ' + nP });
            propios++;
          }
          if (propios) log('jl ficha «' + slug + '»: ' + propios + ' episodios de la puerta propia /api/episodes (id ' + idNum + ')');
        }
      }
      /* v0.9.47 «CENSO V6 — LOS ENDPOINTS DE VERDAD»: el 404 de la
       * puerta 0.9.16 y las 8 entradas ajenas de la hermana dicen que
       * el patrón ya no es el que era. Antes de sentenciar, se publican
       * TODOS los caminos /api/ del HTML y TODAS las llamadas
       * getJSON/fetch/ajax de los scripts inline (el widget de la
       * hermana se delató así): con esa lista, la próxima ronda tira
       * a la puerta exacta. */
      if (!lista.length) {
        const apis = {};
        const reApi = /\/api\/[a-z0-9\/_.-]+/gi;
        let a6;
        while (a6 = reApi.exec(texto)) apis[a6[0]] = (apis[a6[0]] || 0) + 1;
        const listaApis = Object.keys(apis).sort(function (x, y) { return apis[y] - apis[x]; }).slice(0, 5);
        const reLlam = /(?:getJSON|fetch|\.ajax)\s*\(\s*["']([^"']{4,120})/gi;
        const llams = [];
        let l6;
        while ((l6 = reLlam.exec(texto)) && llams.length < 5) llams.push(String(l6[1]).slice(0, 110));
        const tbM = /lstopt-frm/i.test(texto);
        const aiM6 = /var\s+anime_info\s*=\s*\[\s*"(\d+)"/i.exec(texto);
        log('jl censo v6: apis ' + (listaApis.length ? listaApis.map(function (a) { return a + '×' + apis[a]; }).join(' § ') : 'ninguna') + ' | llamadas ' + (llams.length ? llams.join(' § ') : 'ninguna') + ' | toolbar episodios ' + (tbM ? 'sí' : 'no') + ' | anime_info ' + (aiM6 ? 'con id ' + aiM6[1] : (texto.indexOf('var anime_info') >= 0 ? 'VACÍO' : 'ausente')));
      }
    }
    if (!lista.length) {
      /* v0.9.47 «LA VERDAD HONESTA»: si la ficha cargó bien y no hay
       * NI anclas NI script NI ninguna puerta con capítulos, lo más
       * probable (el log del usuario lo sentenció: ficha de 81 mil
       * letras, toolbar de episodios y lista VACÍA) es que la serie
       * aún no emite: Anime-JL anuncia fichas de estrenos futuros.
       * Decir la verdad en vez de un error espantoso. */
      throw kino.error('not_found', 'Anime-JL: 0 capítulos', {
        userMessage: 'Anime-JL aún no tiene capítulos publicados de esta serie (las fichas de estrenos futuros llegan vacías).'
      });
    }
    lista.sort(function (a, b) { return a.number - b.number; });
    return { series: { title: slugATitulo(slug.split('/').pop() || slug) }, episodes: lista };
  },

  async resolver(camino, n, idx) {
    const epUrl = BASE_JL + '/anime/' + camino + '/episodio-' + (n || 1) + '/';
    const r = await traer(epUrl, { timeoutMs: 12000, cuerpoSiempre: true });
    if (!r.ok || !r.text) {
      throw kino.error('not_found', 'Anime-JL no entregó el episodio', {
        userMessage: 'No se pudo abrir este episodio en Anime-JL.'
      });
    }
    /* Las «Opciones» del episodio son embeds de los hosters de siempre:
     * el cosechador genérico los lee y el extractor de cada uno hace el
     * resto; si ninguno cede, captura del navegador oculto. */
    const servers = servidoresDePagina(r.text);
    return await probarConCaptura(epUrl, servers, idx, function (i) {
      return 'jl:' + camino + ':' + (n || 1) + ':' + i;
    }, 'Anime-JL', BASE_JL);
  }
});

/* ---------- fuente: MundoDonghua (www.mundodonghua.com, el imperio del donghua en español) ---------- */

/* v0.6.68 «El dragón oriental»: entran DOS fuentes de donghua a pedido
 * del usuario — subtitulado y latino. MundoDonghua es la más completa
 * (384 series, con versiones «Latino» y «Castellano» en el catálogo).
 * Su mecánica salió a la luz leyendo el plugin no oficial de Kino
 * (xuper-plugin/kino-plugin-mundodonghua): catálogo /lista-donghuas con
 * tarjetas md-card, ficha /donghua/<slug> con la lista md-episode-item,
 * y el capítulo /ver/<slug>/<n> guarda sus servidores DENTRO de packers
 * p.a.c.k.e.r (eval(function(p,a,c,k,e,…))) — el mismo baile de Dean
 * Edwards que AniJing ya desempaca desde Voe; cada bloque trae
 * $("#<id>_tab") con el id del servidor (asura=VOE, fmoon=Filemoon,
 * vhide=VidHide, swish=StreamWish…) y su iframe o un file:"…m3u8"
 * directo. La búsqueda vive en /busquedas?donghua=q. */
const BASE_MD = 'https://www.mundodonghua.com';
const MD_NOMBRES = { asura: 'VOE', fmoon: 'Filemoon', vhide: 'VidHide', swish: 'StreamWish', kaga: 'VGEmbed', sp2p: 'StreamP2P' };

function mdTarjetas(html) {
  const bloques = String(html || '').split(/<div class="md-card">/i).slice(1);
  const items = [];
  const indice = {};
  for (const bloque of bloques) {
    if (items.length >= 40) break;
    const href = (/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/i.exec(bloque) || [])[1] || '';
    const ver = /\/ver\/([^\/?#"]+)\/(\d+)/i.exec(href);
    const sl = ver ? ver[1] : (/\/donghua\/([^\/?#"]+)/i.exec(href) || [])[1];
    if (!sl) continue;
    let slug = decHtml(sl);
    try { slug = decodeURIComponent(slug); } catch (e) {}
    if (indice[slug]) continue;
    let titulo = limpio((/<h[1-6][^>]*class="md-card-title"[^>]*>([\s\S]{1,300}?)<\/h[1-6]>/i.exec(bloque) || [])[1]);
    titulo = titulo.replace(/\s+Episodio\s+\d+\s*$/i, '').trim();
    if (!titulo) {
      const al = /alt\s*=\s*["']([^"']{2,})["']/i.exec(bloque);
      if (al) titulo = decHtml(al[1]).replace(/\s+Episodio\s+\d+\s*$/i, '').trim();
    }
    if (!titulo || titulo.length < 2) titulo = slugATitulo(slug);
    const item = { id: 'md-' + slug.replace(/\//g, '-'), ref: 'md:' + slug, title: titulo.slice(0, 200), kind: 'series' };
    const img = posterEnVentana(bloque);
    if (img) item.poster = absolutizar(img, BASE_MD);
    const ins = [];
    if (ver) ins.push('Ep. ' + parseInt(ver[2], 10));
    if (/latino/i.test(titulo)) ins.push('Latino');
    else if (/castellano/i.test(titulo)) ins.push('Castellano');
    const badge = limpio((/<span class="md-card-badge[^"]*"[^>]*>([\s\S]{1,120}?)<\/span>/i.exec(bloque) || [])[1]);
    if (badge && !/^donghua$/i.test(badge)) ins.push(badge);
    if (ins.length) item.badges = ins;
    indice[slug] = item;
    items.push(item);
  }
  return items;
}

/* Los servidores del capítulo viven en packers individuales; cada uno se
 * desempaca por separado para que su $("#<id>_tab") no se cruce con el
 * vecino. */
function mdServidores(html) {
  const src = String(html || '');
  const partes = src.split(/eval\(function\(p,a,c,k,e,/i).slice(1);
  const servers = [];
  const vistos = {};
  for (const parte of partes) {
    const desemp = jsUnpack('eval(function(p,a,c,k,e,' + parte.slice(0, 20000));
    if (!desemp) continue;
    const idM = /\$\("#([a-z0-9_]+?)_tab"\)/i.exec(desemp);
    if (!idM) continue;
    const id = idM[1];
    const fr = /<iframe\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i.exec(desemp);
    const fl = /file\s*:\s*["']([^"']+)["']/i.exec(desemp);
    let url = String((fr ? fr[1] : (fl ? fl[1] : '')) || '').replace(/\\\//g, '/').trim();
    if (url.indexOf('//') === 0) url = 'https:' + url;
    if (!/^https?:\/\//i.test(url) || vistos[id]) continue;
    vistos[id] = true;
    servers.push({ id: id, url: url, hls: !fr && /\.m3u8/i.test(url) });
  }
  return servers;
}

registrarFuente({
  id: 'md',
  etiqueta: 'MundoDonghua',

  async buscar(q) {
    const texto = String(q || '').trim().slice(0, 100);
    if (texto.length < 2) return [];
    try {
      const r = await traer(BASE_MD + '/busquedas?donghua=' + encodeURIComponent(texto), { timeoutMs: 12000, cuerpoSiempre: true });
      if (!r.ok) return [];
      const items = mdTarjetas(r.text).slice(0, 25);
      for (const it of items) it.badges = (it.badges || []).concat(['MundoDonghua']);
      return items;
    } catch (e) {
      log('md buscar', (e && e.message) || String(e));
      return [];
    }
  },

  async portada(solo) {
    /* Tres filas: nuevos episodios, en emisión y el catálogo entero
     * (384 series). En «Todas» solo el núcleo (tope de peticiones). */
    let defs = [
      { id: 'md-recientes', titulo: 'Nuevos episodios · MundoDonghua', camino: '/lista-episodios' },
      { id: 'md-emision', titulo: 'En emisión · MundoDonghua', camino: '/lista-donghuas-emision' },
      { id: 'md-todas', titulo: 'Donghuas · MundoDonghua', camino: '/lista-donghuas' }
    ];
    if (solo === true) {
      const nucleo = NUCLEO_TODAS.md;
      if (nucleo) defs = defs.filter(function (d) { return nucleo.indexOf(d.id) >= 0; });
    }
    const rtas = await Promise.all(defs.map(async (def) => {
      try {
        const r = await traer(BASE_MD + def.camino, { timeoutMs: 12000, cuerpoSiempre: true });
        const items = r && r.ok ? mdTarjetas(r.text).slice(0, 20) : [];
        if (!items.length && r && r.text) {
          log('md fila «' + def.titulo + '»: status ' + r.status + ', ' + r.text.length + ' letras, 0 tarjetas');
        }
        return items.length ? { id: def.id, title: def.titulo, ref: def.id, items: items } : null;
      } catch (e) {
        log('md fila «' + def.titulo + '» falló', (e && e.message) || String(e));
        return null;
      }
    }));
    const filas = [];
    for (const fila of rtas) if (fila) filas.push(fila);
    return filas;
  },

  async hoja(ref, cursor) {
    const defs = { 'md-recientes': '/lista-episodios', 'md-emision': '/lista-donghuas-emision', 'md-todas': '/lista-donghuas', 'md-finalizadas': '/lista-donghuas-finalizados' };
    const camino = defs[ref];
    if (!camino) return null;
    const pagina = parseInt(cursor, 10);
    const num = Number.isFinite(pagina) && pagina > 1 ? pagina : 1;
    const url = BASE_MD + camino + (num > 1 ? '?page=' + num : '');
    const r = await traer(url, { timeoutMs: 12000, cuerpoSiempre: true });
    /* Una página que no existe es el final callado del scroll (el
     * catálogo no anuncia su tamaño). */
    if (!r.ok) {
      if (num > 1) return { items: [], next: null };
      throw kino.error('unavailable', 'MundoDonghua no respondió (status ' + r.status + ')', {
        userMessage: 'MundoDonghua no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    const items = mdTarjetas(r.text).slice(0, 60);
    const next = items.length >= 8 ? String(num + 1) : null;
    return { items: items, next: next };
  },

  async detalle(slug) {
    const r = await traer(BASE_MD + '/donghua/' + encodeURIComponent(slug), { timeoutMs: 12000, cuerpoSiempre: true });
    if (!r.ok || !r.text) return null;
    const serie = { title: slugATitulo(slug) };
    const h = /class="md-detail-title"[^>]*>([\s\S]{1,300}?)<\//i.exec(r.text);
    if (h) serie.title = limpio(h[1]) || serie.title;
    const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(r.text);
    if (og) serie.poster = absolutizar(og[1], BASE_MD);
    const sinM = /class="md-detail-synopsis"[^>]*>([\s\S]{1,900}?)<\/(?:p|div)>/i.exec(r.text);
    if (sinM) serie.overview = limpio(sinM[1]).slice(0, 400);
    return serie;
  },

  async episodios(slug) {
    const r = await traer(BASE_MD + '/donghua/' + encodeURIComponent(slug), { timeoutMs: 12000, cuerpoSiempre: true });
    if (!r.ok || !r.text) {
      throw kino.error('unavailable', 'MundoDonghua no entregó la serie', {
        userMessage: 'MundoDonghua no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    /* La ficha trae la lista completa: <li class="md-episode-item…"><a
     * href="/ver/<slug>/<n>">. Regex floja sobre el href (lección jl:
     * los href pueden ir sin comillas). */
    const texto = String(r.text || '');
    const vistos = new Set();
    const lista = [];
    const re = /href\s*=\s*["']?([^"'\s>]*\/ver\/([^"'\s>\/]+)\/(\d{1,4}))/gi;
    let m;
    while ((m = re.exec(texto)) && lista.length < 900) {
      const num = parseInt(m[3], 10);
      if (num < 1 || num > 9999 || vistos.has(num)) continue;
      vistos.add(num);
      lista.push({ season: 1, number: num, ref: 'md:' + slug + ':' + num, title: 'Episodio ' + num });
    }
    log('md ficha «' + slug + '»: ' + lista.length + ' episodios de ' + (texto.match(/\/ver\//g) || []).length + ' menciones /ver/ (' + texto.length + ' letras)');
    if (!lista.length) {
      const mM = /md-episode-item/i.exec(texto);
      const iM = mM ? mM.index : -1;
      log('md diagnóstico: ' + (iM >= 0 ? texto.slice(Math.max(0, iM - 200), iM + 500).replace(/\s+/g, ' ') : 'sin md-episode-item en el HTML'));
    }
    if (!lista.length) {
      throw kino.error('not_found', 'MundoDonghua: 0 capítulos', {
        userMessage: 'No se pudieron leer los capítulos de esta serie en MundoDonghua.'
      });
    }
    lista.sort(function (a, b) { return a.number - b.number; });
    const serie = { title: slugATitulo(slug) };
    const h = /class="md-detail-title"[^>]*>([\s\S]{1,300}?)<\//i.exec(texto);
    if (h) serie.title = limpio(h[1]) || serie.title;
    const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(texto);
    if (og) serie.poster = absolutizar(og[1], BASE_MD);
    return { series: serie, episodes: lista };
  },

  async resolver(slug, n, idx) {
    const epUrl = BASE_MD + '/ver/' + encodeURIComponent(slug) + '/' + (n || 1);
      log('dlf sin embeds en el crudo (' + r.text.length + ' letras) — probando la captura');
      if (puedeCapturar() && queda() > 8000) {
        try {
          const st = await capturar(epUrl, 'DonghuaLife', BASE_DLF);
          const salida = { url: st.url, label: 'DonghuaLife (captura)', expiresInSeconds: 1800 };
          if (st.mime) salida.mime = st.mime;
          salida.headers = st.headers || { 'User-Agent': UA };
          log('resolve por captura: DonghuaLife');
          return salida;
        } catch (e2) {
          log('la captura de DonghuaLife falló', (e2 && e2.message) || String(e2));
        }
      }
      throw kino.error('unavailable', 'DonghuaLife: sin servidores abribles', {
        userMessage: 'Este episodio no trae reproductores que AniJing sepa abrir. Prueba otra fuente.'
      });
    }
    return await probarConCaptura(epUrl, servers, idx, function (i) {
      return 'dlf:' + codigo + ':' + (n || 1) + ':' + i;
    }, 'DonghuaLife', BASE_DLF);
  }
});

/* ---------- fuente: IvAnime (ivanime.buzz, espejo de ivanime.top) ---------- */

const BASE_IVA = 'https://ivanime.buzz';
/* v0.6.81 «El relevo de IvAnime»: la ventanita de la 0.6.80 murió en el
 * teléfono con net::ERR_CONNECTION_REFUSED — eso NO es Cloudflare (un
 * reto carga una página; esto es la red rechazando la conexión: bloqueo
 * del proveedor o del dominio). La ventanita se retira. En su lugar,
 * traerIva() intenta el directo con el disfraz de navegador y, si la
 * conexión se cae, releva con espejos de lectura (los mismos que ya usa
 * BeatZ: codetabs; más allorigins). Un espejo trae la página desde SU
 * red, que no está bloqueada. Si el espejo también trae un reto de
 * Cloudflare, se descarta ese espejo. */
const IVA_UA = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';
function ivaCabeceras(extra) {
  const h = Object.assign({ Referer: BASE_IVA + '/', 'User-Agent': IVA_UA }, extra || {});
  const g = configDe('ivaCookie');
  if (g) h.Cookie = String(g);
  return h;
}
function ivaEsReto(texto) {
  return /performing security verification|just a moment|cf-browser-verification|cf-chl/i.test(texto || '');
}
/* v0.6.83 «La cadena completa»: el Registro de la 0.6.82 dijo la verdad
 * de cada eslabón — codetabs status 0 desde el teléfono, allorigins
 * status 200 PERO con reto de Cloudflare (le tocó a la IP del espejo,
 * no a la nuestra). La cadena ahora: (1) directo a ivanime.buzz;
 * (2) directo a ivanime.top (el sitio original — el manifiesto ya lo
 * aprueba y aquí responde SIN reto); (3) el traductor de Google
 * (<host-con-guiones>.translate.goog — IPs de Google, las que
 * Cloudflare menos desafía); (4) codetabs; (5) allorigins. Y CADA
 * fallo deja su motivo real en el log (traer esconde la excepción en
 * status 0 — aquí se confiesa). */
/* v0.6.84 «Los espejos que sí están aprobados»: el Registro de la
 * 0.6.83 sentenció — «host not allowed: ivanime.buzz» y «host not
 * allowed: ivanime.top» con AMBOS en el manifiesto, mientras los hosts
 * NUEVOS (allorigins, translate.goog) sí pasan: el almacén de
 * aprobación de Kino del teléfono perdió los dominios viejos. La
 * cadena ya no toca los dominios negados salvo el directo de cortesía:
 * los espejos van EN PARALELO (una tanda, gana el mejor) y todos
 * apuntan a hosts aprobados — traductor y allorigins contra .buzz Y
 * contra .top (el original, cuya nube de CF es intermitente: aquí
 * responde sin reto). codetabs, lento, con un poco más de margen. */
function ivaAlternas(url, opciones) {
  const s = String(url || '');
  const enTop = s.replace('https://ivanime.buzz', 'https://ivanime.top');
  const colaB = s.slice('https://ivanime.buzz'.length);
  const colaT = enTop.slice('https://ivanime.top'.length);
  const qB = colaB.indexOf('?') >= 0 ? '&' : '?';
  const qT = colaT.indexOf('?') >= 0 ? '&' : '?';
  const base = Math.min(Number(opciones && opciones.timeoutMs) || 10000, 15000);
  /* v0.6.86: codetabs FUERA de la tanda — cuatro Registros seguidos lo
   * muestran «took too long» (nunca sirvió para iva) y su espera de 12 s
   * es peso muerto en cada lote. El traductor es el que sirve (probeta
   * en vivo: la portada de .top via translate llegó entera) pero Google
   * le pone ritmo: ~1 petición a la vez, las demás 403. */
  return [
    ['traductor (.top)', 'https://ivanime-top.translate.goog' + colaT + qT + '_x_tr_sl=auto&_x_tr_tl=es&_x_tr_hl=es', Math.min(base + 4000, 15000)],
    ['allorigins (.top)', 'https://api.allorigins.win/raw?url=' + encodeURIComponent(enTop), Math.min(base, 8000)],
    ['traductor (.buzz)', 'https://ivanime-buzz.translate.goog' + colaB + qB + '_x_tr_sl=auto&_x_tr_tl=es&_x_tr_hl=es', Math.min(base + 4000, 15000)],
    ['allorigins (.buzz)', 'https://api.allorigins.win/raw?url=' + encodeURIComponent(s), Math.min(base, 8000)]
  ];
}
function ivaMotivo(r) {
  if (!r) return 'sin respuesta';
  if (r.error) return String((r.error && r.error.message) || r.error);
  return 'status ' + r.status + (ivaEsReto(r.text) ? ' (reto CF)' : '') + (r.text && r.text.length <= 300 ? ' (respuesta corta)' : '');
}
/* v0.6.87 «La memoria de iva» — el Registro del teléfono (20:18) contó
 * la vida real con el relevo de uno: la portada arma (¡ya no tumba!),
 * pero el traductor de Google sirve ~UNA página por minuto y la ficha
 * que detalles() ya trajo se volvía a pedir para episodios() — y esa
 * segunda petición comía el 403 del ritmo de Google («IvAnime no
 * entregó la serie»). La memoria guarda las páginas ya servidas
 * (directo o espejo) y las reusa por 10 minutos: una sola victoria del
 * traductor alimenta ficha + episodios + la hoja del riel, y el
 * refresco de portada no vuelve a rogarle a Google por lo que ya tiene
 * en casa. En memoria viva (se limpia sola al reiniciar Kino), tope de
 * 20 páginas y 300 KB por página para no afanar la RAM del teléfono. */
const IVA_MEM = new Map();
function ivaMemoriaDe(url) {
  const m = IVA_MEM.get(url);
  if (!m) return null;
  if (Date.now() - m.t > 10 * 60 * 1000) { IVA_MEM.delete(url); return null; }
  return m.text;
}
function ivaGuarda(url, text) {
  try {
    if (!text || text.length > 300000) return;
    if (IVA_MEM.size >= 20 && !IVA_MEM.has(url)) {
      const masVieja = IVA_MEM.keys().next().value;
      IVA_MEM.delete(masVieja);
    }
    IVA_MEM.delete(url);
    IVA_MEM.set(url, { t: Date.now(), text: text });
  } catch (eM) {}
}
async function traerIva(url, opciones) {
  const o = opciones || {};
  /* v0.6.87: la memoria primero — una página ya traída no se pide de
   * nuevo (TTL 10 min). Con o.fresco se fuerza la lectura por si un día
   * hace falta. */
  if (o.fresco !== true) {
    const mem = ivaMemoriaDe(url);
    if (mem) return { ok: true, status: 200, text: mem, headers: {} };
  }
  let r = null;
  try { r = await traer(url, o); } catch (eD) { r = { ok: false, status: 0, text: '', error: eD }; }
  if (r && r.ok && r.text && r.text.length > 300 && !ivaEsReto(r.text)) { ivaGuarda(url, r.text); return r; }
  /* v0.6.86: relevo opcional — la portada de iva pide 6 filas a la vez
   * y el traductor solo aguanta una: 6 tandas = 30 s = Kino corta el
   * screenEvent a los 20 s («tumbó el plugin»). Las filas de la portada
   * que no son la primera viajan con relevo:false y fallan rápido. */
  if (o.relevo === false) return r;
  /* El directo falló: se confiesa el porqué y salta la tanda de
   * espejos EN PARALELO — gana el primero que traiga la página buena. */
  log('iva directo falló para ' + url + ': ' + ivaMotivo(r));
  /* v0.9.14 «El 404 no se releva»: el sitio CONTESTÓ 404 sin cuerpo —
   * la URL está mal, no bloqueada; los espejos no arreglan un 404 y la
   * tanda entera quemaba el tope de 20 s de Kino (el sondeo de
   * capítulos corrió 4 espejos POR capítulo: timeout del Registro
   * 08:43:29). Un 404 CON cuerpo (el mentiroso de la familia) sigue
   * derecho al relevo, como siempre. */
  if (r && !r.ok && r.status === 404 && !r.text) return r;
  const tandas = ivaAlternas(url, o);
  const rts = await Promise.all(tandas.map(async function (par) {
    try {
      return { nombre: par[0], r: await traer(par[1], { timeoutMs: par[2], maxBytes: o.maxBytes, headers: o.headers }) };
    } catch (eM) {
      return { nombre: par[0], r: { ok: false, status: 0, text: '', error: eM } };
    }
  }));
  for (let i = 0; i < rts.length; i++) {
    const rj = rts[i].r;
    if (rj && rj.ok && rj.text && rj.text.length > 300 && !ivaEsReto(rj.text)) {
      ivaGuarda(url, rj.text);
      log('iva relevo: ' + rts[i].nombre + ' sirvió para ' + url);
      return rj;
    }
  }
  for (let i = 0; i < rts.length; i++) {
    log('iva relevo: ' + rts[i].nombre + ' no sirvió (' + ivaMotivo(rts[i].r) + ')');
  }
  if (r) return r; /* el fallo original manda (para status/ivaCayo). */
  throw kino.error('unavailable', 'IvAnime no alcanzable ni por espejos', {
    userMessage: 'IvAnime va al ritmo de Google (~1 página por minuto). Espera un minuto y toca Reintentar: lo que ya cargó queda guardado.'
  });
}
/* v0.6.62 «El corta-corriente»: IvAnime respondió status 0 en TODAS sus
 * filas y sus esperas de 13 s tumbaron el screenEvent de Kino (tope de
 * 20 s) con la pantalla roja «Tardó demasiado». Si el sitio no responde,
 * se marca la caída y durante 5 minutos las demás peticiones se saltan
 * sin esperar: la pantalla se arma con lo que haya y Kino no se pasa
 * del tope. */
let IVA_CAIDA = 0;
function ivaViva() { return Date.now() >= IVA_CAIDA; }
function ivaCayo() { IVA_CAIDA = Date.now() + 5 * 60 * 1000; IVA_CAIDA_LOG = false; }
/* v0.6.82: el Registro se inundaba — cada fila saltada escribía su línea
 * y la portada de iva repite filas en cada refresco (decenas por
 * segundo). Ahora la caída se anuncia UNA vez por ventana de 5 min. */
let IVA_CAIDA_LOG = false;
function ivaSalta(mensaje) {
  if (IVA_CAIDA_LOG) return;
  IVA_CAIDA_LOG = true;
  log(mensaje);
}
/* v0.6.12: el epslug de los capítulos de IvAnime NO es el slug de la
 * serie (la ficha de «…-sub-espanol» enlaza /ver/… SIN el sufijo): el
 * prefijo real se aprende en episodios() y se guarda aquí para que
 * resolver() no vuelva a leer la ficha. */
const IVA_EPS = {};

/* v0.6.13: el póster del héroe de IvAnime se llama como su serie: las
 * URLs de /portada/ llevan el nombre dentro
 * (.../portada/to-aru-anbu-no-item-portada-123.jpg, y a veces sin el
 * «-portada»: tokyo-…-hen-123.jpg — sondeo v31, los dos casos). Con
 * las imágenes de todos los héroes amontonadas a miles de letras de
 * sus anclas, ninguna ventana las alcanza; buscar por nombre sí.
 * v0.6.23 «Sin dobleces»: renombrada — la 0.6.22 declaró su cosecha
 * con el MISMO nombre (ivaPosterDe) y el motor del teléfono (Hermes)
 * no carga un global declarado dos veces («invalid redefinition of
 * global identifier»); el motor del banco deja ganar a la última y
 * el duplicado pasó 43/43. Un global, un nombre. */
function ivaPosterPorNombre(html, slug) {
  const s = String(slug || '');
  if (!s) return '';
  const bases = [s];
  const corto = s.replace(/-(?:sub-)?(?:espanol|castellano|latino)$/i, '');
  if (corto && corto !== s) bases.push(corto);
  const texto = String(html || '');
  for (let i = 0; i < bases.length; i++) {
    try {
      const re = new RegExp('https?:\\/\\/[^\\s\\x27"<>]*\\/portada\\/[^\\s\\x27"<>]*' + bases[i] + '-[^\\s\\x27"<>]*?\\.(?:jpe?g|png|webp)', 'i');
      const m = re.exec(texto);
      if (m) return m[0];
    } catch (e) {}
  }
  return '';
}

/* v0.6.15: el póster de IvAnime viaja como referencia propia
 * ({source:'plugin', handle:<URL>}): Kino le pide los bytes al
 * plugin, que baja la imagen con presentación (Referer + UA, la
 * llave que la sonda v35 encontró: desnudo 403, con Referer 200).
 * Las imágenes de otros hosts viajan peladas como siempre. */
function ivaRefDe(url) {
  const u = String(url || '');
  if (u.indexOf('https://ivanime.buzz/') !== 0) return u || undefined;
  return { source: 'plugin', handle: u };
}

/* v0.6.22 «La ficha en pie»: Kino llama a episodes() en CADA ficha
 * (el log del teléfono lo confiesa: «iva: <slug> -> N capítulos») y
 * el contrato documenta que el póster de una ficha también vive en
 * episodes().series (KinoSeriesInfo: poster acepta la referencia
 * servida, igual que overview). La ficha abierta desde el Inicio
 * llega fría — sin el póster del item — y si ni details() ni su
 * póster pintan, episodes().series es la fuente que Kino SÍ consulta.
 * La cosecha (misma página que episodios ya baja, sin fetch extra):
 * og:image por si un día aparece (la sonda v38 probó que hoy NO
 * existe, en cualquiera de los dos órdenes de atributos), el PULGAR
 * del héroe (/assets/thumbs/imagen/…, 40–90 KB, bajo el tope), y de
 * último una portada grande. */
function ivaPosterDe(html) {
  const texto = String(html || '');
  const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(texto) ||
    /content=["']([^"']+)["'][^>]*property=["']og:image["']/i.exec(texto);
  if (og) {
    const u = og[1].indexOf('//') === 0 ? 'https:' + og[1] : og[1];
    return u || null;
  }
  const pul = /https?:\/\/ivanime\.buzz\/assets\/thumbs\/imagen\/[a-z0-9-]+\.jpe?g(?:\.webp)?/i.exec(texto);
  if (pul) return pul[0];
  const por = /https?:\/\/ivanime\.buzz\/assets\/img\/serie\/portada\/[a-z0-9-]+\.jpe?g/i.exec(texto);
  return por ? por[0] : null;
}

/* La sinopsis de la ficha vive en el primer <p> con cuerpo DESPUÉS
 * del h1 (antes del título hay menús y avisos que también usan <p>). */
function ivaSinopsisDe(html) {
  const texto = String(html || '');
  const h = /<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i.exec(texto);
  const zona = h ? texto.slice(h.index) : texto;
  const sinM = /<p[^>]*>([\s\S]{30,600}?)<\/p>/i.exec(zona);
  return sinM ? limpio(sinM[1]).slice(0, 400) : null;
}

function ivaTarjetas(html) {
  /* v0.6.14: las tarjetas de /emision y /animes son anclas «card-wrap»
   * que llevan TODO dentro (div, imagen, insignias y título) y su
   * cierre </a> cae a ~1600 letras del href — la ventana de 900 las
   * dejaba fuera y las filas salían vacías. La ventana crece a 3000
   * (sonda v33: la longitud del ancla real); en la home los héroes
   * cierran pronto y siguen casando igual. */
  const re = /<a\b[^>]*href\s*=\s*["'][^"']*\/anime\/([^"\/?#]+)[^>]*>([\s\S]{0,3000}?)<\/a>/gi;
  const items = [];
  const vistos = new Set();
  let m;
  while ((m = re.exec(String(html || ''))) && items.length < 40) {
    const slug = m[1];
    if (!slug || vistos.has(slug)) continue;
    vistos.add(slug);
    const ventana = m[2];
    let titulo = '';
    const al = /alt\s*=\s*["']([^"']{2,})["']/i.exec(ventana);
    const tt = /title\s*=\s*["']([^"']{2,})["']/i.exec(ventana);
    if (tt) titulo = decHtml(tt[1]);
    else if (al) titulo = decHtml(al[1]);
    if (!titulo) {
      const h = /<h[1-6][^>]*>([\s\S]{1,200}?)<\/h[1-6]>/i.exec(ventana);
      if (h) titulo = limpio(h[1]);
    }
    if (!titulo || titulo.length < 2) titulo = slugATitulo(slug);
    const item = {
      id: 'iva-' + slug,
      ref: 'iva:' + slug,
      title: titulo.slice(0, 200),
      kind: 'series'
    };
    /* v0.6.5: el src de sus tarjetas es un anime.png de relleno y el
     * póster de verdad vive en data-src: se mira primero en la ventana
     * con los criterios de siempre y hacia atrás, y se cose con la
     * base porque a veces llega relativo. */
    let poster = posterEnVentana(ventana);
    if (!poster) poster = posterAntesDe(String(html || ''), m.index);
    if (!poster) {
      /* v0.6.12: en la home las tarjetas son los héroes del slider: la
       * imagen vive lejos del ancla (después del título, los géneros y
       * la sinopsis; la sonda la midió a ~1200–2000 letras). Se mira
       * 3500 letras atrás por la última imagen con extensión, y el
       * anime.png de relleno, logos, iconos y botones de play no
       * cuentan. */
      const antes = String(html || '').slice(Math.max(0, m.index - 3500), m.index);
      const urls = antes.match(/https?:\/\/[^\s"'<>]+\.(?:jpe?g|png|webp)(?:\?[^\s"'<>]*)?/gi) || [];
      for (let k = urls.length - 1; k >= 0; k--) {
        if (!/\/img\/anime\.png|logo|icon|playbtn/i.test(urls[k])) { poster = urls[k]; break; }
      }
    }
    if (!poster) {
      /* v0.6.13: en la home de IvAnime las imágenes de los héroes
       * viven TODAS JUNTAS al principio del HTML, a miles de letras de
       * sus anclas — pero cada URL lleva el nombre de la serie en
       * /portada/: se busca por nombre en toda la página (sondeo v31,
       * verificado con y sin el «-portada» en el nombre del archivo). */
      poster = ivaPosterPorNombre(String(html || ''), slug);
    }
    /* v0.6.15: el póster va como referencia servida por el plugin —
     * Kino pide los bytes con nuestra presentación y lo cachea. */
    if (poster) item.poster = ivaRefDe(absolutizar(poster, BASE_IVA));
    items.push(item);
  }
  return items;
}

registrarFuente({
  id: 'iva',
  etiqueta: 'IvAnime',

  async buscar(q) {
    const texto = String(q || '').trim().slice(0, 100);
    if (texto.length < 2) return [];
    /* v0.6.62: corta-corriente en la búsqueda también. */
    if (!ivaViva()) {
      ivaSalta('iva corta-corriente: búsqueda saltada (caída reciente)');
      return [];
    }
    try {
      /* Se prueba el ?s= de siempre; si el sitio lo ignora, se filtra el
       * Inicio por título como plan B honesto. */
      const r = await traerIva(BASE_IVA + '/?s=' + encodeURIComponent(texto), { headers: ivaCabeceras(), timeoutMs: 10000 });
      if (r.ok) {
        /* v0.6.1: las anclas de IvAnime también casan con el patrón de
         * AnimeYT (ambos son /anime/<slug>/); esas tarjetas son de aquí:
         * se reetiquetan para no mandarlas al resolver equivocado. */
        const brutos = aytTarjetas(r.text).concat(ivaTarjetas(r.text)).slice(0, 40);
        const items = [];
        const vistos = new Set();
        for (const it of brutos) {
          /* v0.6.17: el slice era de 3 y las refs de aquí llevan el
           * prefijo de 4 letras («iva:», «ayt:») — los resultados de
           * búsqueda salían con doble dos puntos y partirRef los
           * botaba al abrirlos. Astilla vieja de la 0.6.1, curada. */
          const ref = 'iva:' + String(it.ref || '').slice(4);
          if (!ref || vistos.has(ref)) continue;
          vistos.add(ref);
          it.ref = ref;
          if (String(it.id || '').indexOf('ayt-') === 0) it.id = 'iva-' + String(it.id).slice(4);
          if (!titulosParecen(texto, it.title)) continue;
          items.push(it);
        }
        for (const it of items) it.badges = ['IvAnime'];
        if (items.length) return items.slice(0, 25);
      }
    } catch (e) {
      log('iva buscar', (e && e.message) || String(e));
    }
    try {
      const r2 = await traerIva(BASE_IVA + '/', { headers: ivaCabeceras(), timeoutMs: 10000 });
      const items = ivaTarjetas(r2.text).filter((it) => titulosParecen(texto, it.title));
      for (const it of items) it.badges = ['IvAnime'];
      return items.slice(0, 25);
    } catch (e2) {
      return [];
    }
  },

  async portada(solo) {
    /* v0.6.5: la sección se llena con tres rieles (en emisión,
     * directorio y últimos agregados) traídos en paralelo. */
    let defs = [
      { id: 'iva-emision', titulo: 'En emisión · IvAnime', ref: 'iva-emision', camino: '/emision' },
      { id: 'iva-directorio', titulo: 'Directorio · IvAnime', ref: 'iva-directorio', camino: '/animes' },
      { id: 'iva-nuevos', titulo: 'Últimos agregados · IvAnime', ref: 'iva-nuevos', camino: '/' },
      /* v0.6.24: géneros verificados por sonda v39c — responden 200 y
       * pagan con ?p=N (igual que el directorio). */
      { id: 'iva-genero-accion', titulo: 'Acción · IvAnime', ref: 'iva-genero-accion', camino: '/genero/accion' },
      { id: 'iva-genero-romance', titulo: 'Romance · IvAnime', ref: 'iva-genero-romance', camino: '/genero/romance' },
      { id: 'iva-genero-comedia', titulo: 'Comedia · IvAnime', ref: 'iva-genero-comedia', camino: '/genero/comedia' }
    ];
    /* v0.6.26: en «Todas» solo se consulta el núcleo (tope de Kino:
     * 60 peticiones por llamada — la 0.6.25 lo reventó). */
    if (solo === true) {
      const nucleo = NUCLEO_TODAS.iva;
      if (nucleo) defs = defs.filter(function (d) { return nucleo.indexOf(d.id) >= 0; });
    }
    const rtas = await Promise.all(defs.map(async (def) => {
      try {
        /* v0.6.62: corta-corriente — si IvAnime está caída, las filas se
         * saltan sin esperar y el timeout baja de 13 s a 8 s para no
         * pisar el tope de 20 s del screenEvent de Kino.
         * v0.6.87: la memoria vale aunque haya corta-corriente — lo ya
         * traído se sirve sin rogarle de nuevo a Google. */
        if (!ivaViva() && !ivaMemoriaDe(BASE_IVA + def.camino)) {
          ivaSalta('iva corta-corriente: filas saltadas (caída reciente)');
          return null;
        }
        /* v0.6.86: solo la fila «/» (Últimos agregados) lleva relevo —
         * es la única que el traductor sirvió en vivo. Las otras cinco
         * viajan con relevo:false: fallan rápido y la portada arma en
         * <20 s aunque IvAnime esté negada por Kino. */
        const r = await traerIva(BASE_IVA + def.camino, { headers: ivaCabeceras(), timeoutMs: 8000, cuerpoSiempre: true, relevo: def.camino === '/' });
        /* v0.6.87: solo la fila con relevo («/») puede marcar la caída —
         * la negación de Kino sobre .buzz es PERMANENTE y las filas sin
         * relevo fallan rápido por ella; marcar caída por cada una
         * convertía el siguiente refresco en «Nada por ahora» (captura
         * 20:20 del teléfono). */
        if (r.status === 0 && def.camino === '/') ivaCayo();
        const items = ivaTarjetas(r.text).slice(0, 20);
        if (!items.length && r.text) {
          log('iva fila «' + def.camino + '»: status ' + r.status + ', ' + r.text.length + ' letras, 0 tarjetas' +
            (/cloudflare|just a moment|cf-chl/i.test(r.text) ? ' (huele a reto de Cloudflare)' : ''));
        } else if (!items.length) {
          log('iva fila «' + def.camino + '» no respondió (status ' + (r ? r.status : 'null') + ')');
        }
        return items.length ? { id: def.id, title: def.titulo, ref: def.ref, items: items } : null;
      } catch (e) {
        log('iva fila «' + def.titulo + '» falló', (e && e.message) || String(e));
        return null;
      }
    }));
    const filas = [];
    for (const fila of rtas) if (fila) filas.push(fila);
    return filas;
  },

  async hoja(ref, cursor) {
    /* v0.6.5: cada riel abre su propio camino.
     * v0.6.24 «El escaparate lleno»: la sonda v39c probó la paginación
     * de IvAnime y la encontró: /animes?p=2 responde 200 con títulos
     * DISTINTOS (!page= no existe; ?p= sí). El directorio y los géneros
     * pagan con ?p=N; /emision y la home no (página 2 idéntica) y
     * quedan de una página, honesto. Fin de riel callado: si una
     * página N ya no existe, la hoja se cierra sin escándalo. */
    const caminos = {
      'iva-emision': '/emision',
      'iva-directorio': '/animes',
      'iva-nuevos': '/',
      'iva-genero-accion': '/genero/accion',
      'iva-genero-romance': '/genero/romance',
      'iva-genero-comedia': '/genero/comedia'
    };
    const camino = caminos[ref];
    if (!camino) return null;
    const paginado = ref === 'iva-directorio' || ref.indexOf('iva-genero-') === 0;
    const pag = parseInt(String(cursor || '1'), 10) || 1;
    const num = paginado && pag > 1 ? pag : 1;
    const urlHoja = BASE_IVA + camino + (paginado && num > 1 ? '?p=' + num : '');
    /* v0.6.62: corta-corriente también en la hoja (espera 12 s → 8 s).
     * v0.6.87: la memoria vale aunque haya corta-corriente. */
    if (!ivaViva() && !ivaMemoriaDe(urlHoja)) {
      ivaSalta('iva corta-corriente: hoja «' + ref + '» saltada (caída reciente)');
      return { items: [], next: null };
    }
    const r = await traerIva(urlHoja, { headers: ivaCabeceras(), timeoutMs: 8000 });
    if (r.status === 0) ivaCayo();
    if (!r.ok) {
      if (paginado && num > 1) return { items: [], next: null };
      const reto = /cloudflare|just a moment|cf-chl|cf-browser-verification/i.test(r.text || '');
      log('iva hoja «' + ref + '»: status ' + r.status + (reto ? ' (reto de Cloudflare)' : ''));
      throw kino.error('unavailable', 'IvAnime no respondió (status ' + r.status + (reto ? ', reto CF' : '') + ')', {
        userMessage: reto
          ? 'IvAnime está tras un reto de Cloudflare que ni el directo ni los espejos pasan. Prueba en un rato.'
          : 'IvAnime no responde desde tu conexión ahora mismo. Prueba en un rato o con otra red (datos/wifi).'
      });
    }
    const items = ivaTarjetas(r.text).slice(0, 60);
    let next = null;
    if (paginado && items.length >= 20) next = String(num + 1);
    return { items: items, next: next };
  },

  async detalle(slug) {
    const r = await traerIva(BASE_IVA + '/anime/' + slug + '/', { headers: ivaCabeceras(), timeoutMs: 10000 });
    if (!r.ok || !r.text) return null;
    const serie = { title: slugATitulo(slug) };
    const h = /<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i.exec(r.text);
    if (h) serie.title = limpio(h[1]) || serie.title;
    /* v0.6.21: la sonda v38 midió la ficha real y NO trae og:image.
     * v0.6.22: la cosecha vive en ivaPosterDe (compartida con
     * episodios) y el detalle deja bitácora — un export sin línea
     * en el log es indistinguible de un export muerto. */
    const poster = ivaPosterDe(r.text);
    if (poster) serie.poster = ivaRefDe(poster);
    const sin = ivaSinopsisDe(r.text);
    if (sin) serie.overview = sin;
    log('iva ficha «' + slug + '»: ' + (poster ? 'póster (' + poster.split('/').pop() + ')' : 'sin póster') + (sin ? ' + sinopsis' : ' sin sinopsis'));
    return serie;
  },

  async episodios(slug) {
    const r = await traerIva(BASE_IVA + '/anime/' + slug + '/', { headers: ivaCabeceras(), timeoutMs: 10000 });
    if (!r.ok || !r.text) {
      throw kino.error('unavailable', 'IvAnime no entregó la serie', {
        userMessage: 'IvAnime va al ritmo de Google (~1 página por minuto). Espera un minuto y toca Reintentar: lo que ya cargó queda guardado.'
      });
    }
    /* v0.6.12: los capítulos viven en /ver/<epslug>-episodio-N SIN
     * barra final, y el epslug no es el slug de la serie (la ficha de
     * «…-sub-espanol» enlaza /ver/… sin el sufijo). La ficha solo
     * enseña el «Ver ahora» del primer capítulo: de ahí sale el
     * prefijo, y el total se averigua preguntando (un capítulo que no
     * existe da un 404 DE VERDAD, probado por sonda). */
    const em = /href\s*=\s*["'][^"']*\/ver\/([^"'\/?#]+)-episodio-(\d+)/i.exec(r.text);
    if (!em) {
      throw kino.error('not_found', 'IvAnime: 0 capítulos', {
        userMessage: 'No se pudieron leer los capítulos de esta serie en IvAnime.'
      });
    }
    const prefijo = em[1];
    IVA_EPS[slug] = prefijo;
    async function ivaExisteCap(n) {
      try {
        const p = await traerIva(BASE_IVA + '/ver/' + prefijo + '-episodio-' + n,
          { headers: ivaCabeceras(), timeoutMs: 7000 });
        return !!(p && p.ok && p.text && /data-player|Cap\u00edtulo/i.test(p.text));
      } catch (e) { return false; }
    }
    /* sondeo exponencial hacia arriba y búsqueda binaria fina: una
     * serie de 24 cuesta ~6 lecturas, una de 200 ~16. Techo 2000. */
    let total = parseInt(em[2], 10) || 1;
    let salto = 1;
    while (total + salto <= 2000) {
      if (await ivaExisteCap(total + salto)) { total += salto; salto *= 2; }
      else break;
    }
    if (salto > 1) {
      let a = total + 1;
      let b = Math.min(total + salto - 1, 2000);
      while (a <= b) {
        const mid = Math.floor((a + b) / 2);
        if (await ivaExisteCap(mid)) { a = mid + 1; total = mid; }
        else { b = mid - 1; }
      }
    }
    log('iva: ' + slug + ' -> ' + total + ' capítulos (prefijo ' + prefijo + ')');
    const lista = [];
    for (let n = 1; n <= total; n++) {
      lista.push({ season: 1, number: n, ref: 'iva:' + slug + ':' + n, title: 'Episodio ' + n });
    }
    /* v0.6.22 «La ficha en pie»: Kino llama a episodes() en CADA
     * ficha — el póster y la sinopsis viajan también aquí, cosechados
     * de la MISMA página que ya se bajó para contar los capítulos
     * (sin fetch extra). La ficha fría — abierta desde el Inicio,
     * sin el póster del item — se viste sola: KinoSeriesInfo
     * documenta poster (referencia servida incluida) y overview. */
    const serie = { title: slugATitulo(slug) };
    const poster = ivaPosterDe(r.text);
    if (poster) serie.poster = ivaRefDe(poster);
    const sin = ivaSinopsisDe(r.text);
    if (sin) serie.overview = sin;
    if (poster) log('iva ficha «' + slug + '»: póster en episodes().series (' + poster.split('/').pop() + ')');
    return { series: serie, episodes: lista };
  },

  async resolver(slug, n, idx) {
    const num = n || 1;
    /* v0.6.12: el epslug real (aprendido en episodios(); si el módulo
     * se acaba de recargar, se relee de la ficha). La URL sin barra
     * final: con la barra el sitio también sirve, pero la buena es la
     * que enseña su propio HTML. */
    let prefijo = IVA_EPS[slug];
    if (!prefijo) {
      const r0 = await traerIva(BASE_IVA + '/anime/' + slug + '/', { headers: ivaCabeceras(), timeoutMs: 10000 });
      const em = r0.ok && r0.text ? /href\s*=\s*["'][^"']*\/ver\/([^"'\/?#]+)-episodio-(\d+)/i.exec(r0.text) : null;
      if (!em) {
        throw kino.error('not_found', 'IvAnime no entregó el episodio', {
          userMessage: 'No se pudo abrir este episodio en IvAnime.'
        });
      }
      prefijo = em[1];
      IVA_EPS[slug] = prefijo;
    }
    const epUrl = BASE_IVA + '/ver/' + prefijo + '-episodio-' + num;
    const r = await traerIva(epUrl, { headers: ivaCabeceras(), timeoutMs: 10000 });
    if (!r.ok || !r.text) {
      throw kino.error('not_found', 'IvAnime no entregó el episodio', {
        userMessage: 'No se pudo abrir este episodio en IvAnime.'
      });
    }
    const servers = servidoresDePagina(r.text);
    /* v0.6.1: mismo criterio que OtakusTV: sin guard, la captura del
     * navegador oculto queda como red de seguridad. */
    return await probarConCaptura(epUrl, servers, idx, function (i) {
      return 'iva:' + slug + ':' + num + ':' + i;
    }, 'IvAnime', BASE_IVA);
  }
});

/* ---------- fuente: Az-Animex (www.az-animex.com, descargas vía mirrored.to) ---------- */

const BASE_AZ = 'https://www.az-animex.com';
/* Espejo de lectura: renderiza el JavaScript de mirrored.to (el
 * multilink y la tabla del ?hash= no existen en el HTML crudo) y
 * devuelve la página en texto plano. */
const AZ_JINA = 'https://r.jina.ai/';
/* Los hostid de mirrored.to con su nube (sonda v47: el ?hash= lista
 * 8 nubes, todas «streamable» menos Buzzheavier). El orden es el
 * orden de preferencia del resolve. */
const AZ_HOST_NOMBRE = {
  '156': 'Voe', '149': 'StreamTape', '168': 'StreamWish', '177': 'LuluStream',
  '165': 'Byse', '191': 'VikingFile', '137': 'GoFile', '172': 'Buzzheavier'
};
const AZ_HOST_PREF = ['156', '149', '168', '177', '165', '191', '137', '172'];
/* El multilink se consulta en episodios() y otra vez en resolver():
 * cache corto (10 minutos), como IVA_EPS. */
const AZ_EPS = {};

function azTarjetas(html) {
  const texto = String(html || '');
  const items = [];
  const vistos = new Set();
  /* Fase a: las cards del query loop (géneros) — el <a> de la figura
   * trae el póster (img de /wp-content/uploads/) y el título en el
   * alt (sonda v46: «<figure…><a href=…><img… src=…/106565l.jpg…
   * alt="Gleipnir"»). */
  const reA = /<a href="(https:\/\/www\.az-animex\.com\/([a-z0-9-]+)\/?)"[^>]*>\s*<img\b[^>]*?\bsrc="([^"]+)"[^>]*?\balt="([^"]{0,200})"/gi;
  let m;
  while ((m = reA.exec(texto)) && items.length < 40) {
    const slug = m[2];
    if (!slug || vistos.has(slug) || !/\/uploads\//i.test(m[3])) continue;
    vistos.add(slug);
    items.push({
      id: 'az-' + slug,
      ref: 'az:' + slug,
      title: (decHtml(m[4]).trim() || slugATitulo(slug)).slice(0, 200),
      poster: m[3],
      kind: azKindCerca(texto, m.index)
    });
  }
  if (items.length) return items;
  /* Fase b: listados donde el ancla solo lleva el título (la búsqueda
   * renderiza el h2 entradas-titulo): el póster más cercano hacia
   * atrás, como en EstrenosAnime. */
  const reB = /entradas-titulo[^>]*>\s*<a href="(https:\/\/www\.az-animex\.com\/([a-z0-9-]+)\/?)"[^>]*>([^<]{1,200})<\/a>/gi;
  while ((m = reB.exec(texto)) && items.length < 40) {
    const slug = m[2];
    if (!slug || vistos.has(slug)) continue;
    vistos.add(slug);
    const poster = posterAntesDe(texto, m.index);
    items.push({
      id: 'az-' + slug,
      ref: 'az:' + slug,
      title: (decHtml(m[3]).trim() || slugATitulo(slug)).slice(0, 200),
      poster: poster ? absolutizar(poster, BASE_AZ) : '',
      kind: azKindCerca(texto, m.index)
    });
  }
  return items;
}

/* v0.6.29 «El bibliotecario»: el catálogo COMPLETO de az por el
 * REST API de WordPress — 1831 fichas ordenadas A-Z, 40 por
 * página (sonda v51: el endpoint es público y no pide cuenta;
 * los títulos viajan en title.rendered y a veces traen corchetes
 * promocionales como «[Oshi no Ko]» que se pelan igual que el
 * h1 de la ficha). Sin póster: la API no lo trae y la ficha
 * viste el suyo al abrirse. */
async function azDirectorio(pag, conPoster) {
  const num = Number.isFinite(pag) && pag > 0 ? pag : 1;
  const url = BASE_AZ + '/wp-json/wp/v2/posts?per_page=40&orderby=title&order=asc&page=' + num + '&_fields=slug,title,_links';
  const r = await traer(url, { headers: { Referer: BASE_AZ + '/', Accept: 'application/json,*/*' }, timeoutMs: 12000 });
  if (!r.ok || !r.text) return { items: [], next: null };
  let j = null;
  try { j = JSON.parse(r.text); } catch (e) { j = null; }
  if (!Array.isArray(j)) return { items: [], next: null };
  /* v0.6.31 «El galerista»: _links declara el wp:featuredmedia de
   * cada ficha (sonda v54) — con media?include= se cosechan TODOS
   * los pósters de la página en UNA petición (sonda v55), y el póster
   * viaja como URL directa: Kino la carga solo, sin gasto del
   * plugin (az sirve las imágenes sin Referer, sonda v54). */
  const slugAId = {};
  for (const p of j) {
    if (!p || !p.slug) continue;
    const fm = p._links && Array.isArray(p._links['wp:featuredmedia']) ? p._links['wp:featuredmedia'][0] : null;
    const m = fm && fm.href ? /media\/(\d+)$/.exec(String(fm.href)) : null;
    if (m) slugAId[p.slug] = m[1];
  }
  const mapa = {};
  const ids = [];
  for (const s in slugAId) if (ids.indexOf(slugAId[s]) < 0) ids.push(slugAId[s]);
  if (ids.length) {
    const mr = await traer(BASE_AZ + '/wp-json/wp/v2/media?include=' + ids.join(',') + '&per_page=' + (ids.length > 40 ? 40 : ids.length) + '&_fields=id,source_url,media_details', { headers: { Referer: BASE_AZ + '/', Accept: 'application/json,*/*' }, timeoutMs: 12000 });
    if (mr.ok && mr.text) {
      let mj = null;
      try { mj = JSON.parse(mr.text); } catch (eM) { mj = null; }
      if (Array.isArray(mj)) {
        const idAUrl = {};
        for (const m of mj) {
          if (!m || !m.id) continue;
          const md = m.media_details || {};
          const sizes = md.sizes || {};
          /* medium (212x300, ~20 KB) es el equilibrio; si pesa más
           * de 230 KB, thumbnail; si nada cabe, la original. */
          let u = '';
          let peso = Infinity;
          for (const clave of ['medium', 'thumbnail']) {
            const s = sizes[clave];
            if (s && s.source_url) {
              const fs = Number(s.filesize) || 0;
              if (fs < 230000 && fs < peso) { peso = fs; u = s.source_url; }
            }
          }
          if (!u && m.source_url) u = sizes.medium && sizes.medium.source_url ? sizes.medium.source_url : (sizes.thumbnail && sizes.thumbnail.source_url ? sizes.thumbnail.source_url : m.source_url);
          idAUrl[String(m.id)] = u;
        }
        for (const s in slugAId) {
          const u = idAUrl[slugAId[s]];
          if (u) mapa[s] = u;
        }
      }
    }
  }
  const items = [];
  const vistos = new Set();
  for (const p of j) {
    const slug = p && p.slug;
    if (!slug || vistos.has(slug)) continue;
    const tit = limpio((p.title && p.title.rendered) || '').replace(/^\[/, '').replace(/\]\s*$/, '').trim();
    vistos.add(slug);
    const it = {
      id: 'az-' + slug,
      ref: 'az:' + slug,
      title: (tit || slugATitulo(slug)).slice(0, 200),
      kind: 'series'
    };
    if (mapa[slug]) it.poster = mapa[slug];
    else if (conPoster === true) it.poster = { source: 'plugin', handle: 'az-poster-' + slug };
    items.push(it);
  }
  /* X-WP-Total es 1831 (46 páginas de 40): mientras la página
   * venga llena, hay más biblioteca detrás. */
  return { items: items, next: items.length >= 40 ? String(num + 1) : null };
}

/* v0.6.30 «El retratista»: el póster de una tarjeta del Directorio
 * A-Z. El handle es «az-poster-<slug>» y aquí se resuelve la cadena
 * ficha → og:image → bytes. El mapa slug→og:image se guarda en
 * kino.storage (la segunda visita cuesta una sola petición) y un
 * grifo limita el caudal — 14 pósters por ventana de 10 minutos —
 * para no reventar el tope de 60 peticiones de Kino (la 0.6.25
 * murió de eso). Si el grifo se llena, Kino pone el handle cinco
 * minutos en cuarentena y lo reintenta: los pósters van llegando
 * conforme se recorre el directorio, sin matar la pantalla. */
const AZ_POSTER_VENTANA_MS = 600000;
const AZ_POSTER_TOPE = 14;
let azPosterMarcas = [];
async function azPosterDe(slug) {
  const ahora = Date.now();
  azPosterMarcas = azPosterMarcas.filter(function (t) { return ahora - t < AZ_POSTER_VENTANA_MS; });
  if (azPosterMarcas.length >= AZ_POSTER_TOPE) {
    throw kino.error('unavailable', 'az póster «' + slug + '»: grifo de peticiones lleno (Kino reintenta en unos minutos)');
  }
  azPosterMarcas.push(ahora);
  let og = '';
  let fichaTxt = '';
  try { og = String(kino.storage.get('ajAzPoster:' + slug) || ''); } catch (eS) { og = ''; }
  if (og.indexOf('http') !== 0) {
    const r = await traer(BASE_AZ + '/' + slug + '/', { headers: { Referer: BASE_AZ + '/' }, timeoutMs: 12000 });
    if (!r.ok || !r.text) {
      log('az póster «' + slug + '»: la ficha no llegó (status ' + (r && r.status) + ')');
      throw kino.error('unavailable', 'az póster «' + slug + '»: la ficha no llegó');
    }
    fichaTxt = r.text;
    const m = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(fichaTxt) || /content=["']([^"']+)["'][^>]*property=["']og:image["']/i.exec(fichaTxt);
    if (!m) {
      log('az póster «' + slug + '»: la ficha no declara og:image');
      throw kino.error('unavailable', 'az póster «' + slug + '»: la ficha no declara og:image');
    }
    og = m[1].indexOf('//') === 0 ? 'https:' + m[1] : m[1];
    try { kino.storage.set('ajAzPoster:' + slug, og); } catch (eS2) {}
  }
  const nombre = og.split('/').pop() || slug;
  let r = null;
  try {
    r = await kino.fetch(og, {
      headers: { Referer: BASE_AZ + '/', 'User-Agent': UA },
      timeoutMs: 9000,
      maxBytes: 262145
    });
  } catch (eF) {
    log('az póster «' + slug + '»: la imagen no llegó (' + ((eF && eF.message) || String(eF)) + ')');
    throw kino.error('unavailable', 'az póster «' + slug + '»: la imagen no llegó');
  }
  /* v0.6.31: hay og:image que pesan más de los 256 KB de Kino
   * («status 200» del teléfono) — la propia ficha declara la
   * variante pequeña de WordPress (base-212x300.jpg en el srcset),
   * se prueba esa antes de rendirse (lección del pulgar de iva). */
  if (r && r.status === 200 && r.truncated === true && fichaTxt) {
    const baseOg = (og.split('/').pop() || '').replace(/\.\w+$/, '');
    const baseEsc = baseOg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const mv = new RegExp('(https?:\\/\\/www\\.az-animex\\.com\\/wp-content\\/uploads\\/[^"\'\\s]*' + baseEsc + '-\\d{2,3}x\\d{2,3}\\.(?:jpg|png|webp))').exec(fichaTxt);
    if (mv) {
      let rV = null;
      try {
        rV = await kino.fetch(mv[1], { headers: { Referer: BASE_AZ + '/', 'User-Agent': UA }, timeoutMs: 9000, maxBytes: 262145 });
      } catch (eV) { rV = null; }
      if (rV && rV.status === 200 && rV.truncated !== true) {
        const bytesV = (function () { try { return rV.base64(); } catch (eB) { return ''; } })();
        if (bytesV) {
          const ctV = ((rV.headers && (rV.headers['content-type'] || rV.headers['Content-Type'])) || '') || 'image/jpeg';
          let mimeV = 'image/jpeg';
          if (/webp/i.test(ctV)) mimeV = 'image/webp';
          else if (/png/i.test(ctV)) mimeV = 'image/png';
          const kbV = Math.round((bytesV.length * 3 / 4) / 102.4) / 10;
          log('az póster servido «' + slug + '» (variante pequeña «' + (mv[1].split('/').pop() || '') + '», ' + kbV + ' KB): la original pesaba de más');
          return { bytes: bytesV, mime: mimeV };
        }
      }
    }
  }
  if (!r || r.status !== 200 || r.truncated === true) {
    log('az póster «' + slug + '»: status ' + (r && r.status) + (r && r.truncated ? ' (pesa más del tope de Kino, 256 KB)' : ''));
    throw kino.error('unavailable', 'az póster «' + slug + '»: la imagen no llegó (status ' + (r && r.status) + ')');
  }
  const ct = ((r.headers && (r.headers['content-type'] || r.headers['Content-Type'])) || '');
  if (/text\/html/i.test(ct)) {
    log('az póster «' + slug + '»: llegó HTML en vez de imagen');
    throw kino.error('unavailable', 'az póster «' + slug + '»: llegó HTML, no imagen');
  }
  let bytes = '';
  try { bytes = r.base64(); } catch (eB) { bytes = ''; }
  if (!bytes) {
    log('az póster «' + slug + '»: llegó 200 pero sin bytes');
    throw kino.error('unavailable', 'az póster «' + slug + '»: sin bytes');
  }
  let mime = 'image/jpeg';
  if (/webp/i.test(ct)) mime = 'image/webp';
  else if (/png/i.test(ct)) mime = 'image/png';
  const kb = Math.round((bytes.length * 3 / 4) / 102.4) / 10;
  log('az póster servido «' + slug + '» (' + nombre + '): ' + kb + ' KB, ' + mime);
  return { bytes: bytes, mime: mime };
}

/* v0.6.29: el kind de verdad vive en la clase del <li> que
 * envuelve la tarjeta (tipo-pelicula / tipo-serie / tipo-
 * especial, sonda v51) — se mira el li más cercano hacia atrás
 * para no mancharse con la tarjeta vecina. */
function azKindCerca(texto, indice) {
  const li = texto.lastIndexOf('<li ', indice);
  if (li < 0) return 'series';
  const seg = texto.slice(li, indice);
  if (/tipo-pelicula/.test(seg)) return 'movie';
  return 'series';
}

/* v0.6.29: el espejo de lectura devuelve markdown — las tarjetas
 * llegan como [Título](https://www.az-animex.com/<slug>/) y se
 * filtran los caminos que no son fichas (géneros, feeds, páginas
 * del sitio, imágenes). Es el bote salvavidas de la búsqueda
 * cuando el ?s= crudo no llega al teléfono. */
function azTarjetasJina(texto) {
  const t = String(texto || '');
  const items = [];
  const vistos = new Set();
  const ajenos = /\/(genero|feed|tag|category|author|page|wp-content|wp-json|wp-admin|wp-login|acerca-de|preguntas-frecuentes|registrarse|comentarios|search|sitemap)/i;
  const re = /\[([^\][\n]{1,200})\]\((https:\/\/www\.az-animex\.com\/([a-z0-9-]+)\/?)\)/gi;
  let m;
  while ((m = re.exec(t)) && items.length < 40) {
    const slug = m[3];
    if (!slug || vistos.has(slug) || ajenos.test(m[2])) continue;
    vistos.add(slug);
    const tit = limpio(m[1]).trim();
    items.push({
      id: 'az-' + slug,
      ref: 'az:' + slug,
      title: (tit || slugATitulo(slug)).slice(0, 200),
      poster: '',
      kind: 'series'
    });
  }
  return items;
}

/* El espejo de lectura con un reinterno: el gratis a veces se queda
 * sin aliento (la sonda v44 lo vio devolver 0 bytes). */
async function azJina(url) {
  for (let i = 0; i < 2; i++) {
    const r = await traer(AZ_JINA + url, { timeoutMs: 24000 });
    if (r.ok && r.text && r.text.length > 200) return r.text;
  }
  return '';
}

/* Los episodios de una colección: cada files/<FID>/<nombre>.mp4_links
 * es un episodio. El nombre trae el número («…_-_01_[BD]…»). */
function azEpsDeTexto(texto) {
  const lista = [];
  const vistos = new Set();
  const re = /files\/([A-F0-9]{8})\/(\S{1,300}?\.mp4)_links/g;
  let m;
  while ((m = re.exec(String(texto || '')))) {
    if (vistos.has(m[1])) continue;
    vistos.add(m[1]);
    const nm = /_-_(\d{1,4})(?=[_.\[])/.exec(m[2]);
    lista.push({ fid: m[1], nombre: m[2], num: nm ? parseInt(nm[1], 10) : 0 });
  }
  lista.sort(function (a, b) { return a.num - b.num; });
  for (let i = 0; i < lista.length; i++) if (!lista[i].num) lista[i].num = i + 1;
  return lista;
}

/* v0.6.28 «El archivista»: la API pública de carpetas de MediaFire
 * lista los archivos de una carpeta compartida sin pedir cuenta
 * (sonda v50: files[].filename + links.normal_download por episodio,
 * .mp4 con número « - 01 [»; chunk_size 100 con total_chunks por si
 * la serie es larga). */
async function azMfEpis(folderKey) {
  const lista = [];
  const vistos = new Set();
  let chunk = 1;
  while (chunk <= 6) {
    const url = 'https://www.mediafire.com/api/1.4/folder/get_content.php?folder_key=' + folderKey +
      '&content_type=files&response_format=json&chunk_size=100&chunk_number=' + chunk;
    const r = await traer(url, { headers: { Referer: 'https://www.mediafire.com/' }, timeoutMs: 15000 });
    if (!r.ok) break;
    let j = null;
    try { j = JSON.parse(r.text); } catch (e) { j = null; }
    const fc = j && j.response && j.response.folder_content;
    const files = (fc && fc.files) || [];
    for (const f of files) {
      if (!f || !f.filename || !/\.mp4$/i.test(f.filename)) continue;
      const dl = f.links && f.links.normal_download;
      if (!dl || vistos.has(dl)) continue;
      vistos.add(dl);
      const nm = /[-_ ]0*(\d{1,4})\s*\[/.exec(f.filename) || /[-_ ]0*(\d{1,4})(?:[-_.\s]|$)/.exec(f.filename) || /(\d{1,4})/.exec(f.filename);
      lista.push({ num: nm ? parseInt(nm[1], 10) : 0, mf: dl });
    }
    const total = parseInt(fc && fc.total_chunks, 10) || 1;
    if (chunk >= total || !files.length) break;
    chunk++;
  }
  lista.sort(function (a, b) { return a.num - b.num; });
  for (let i = 0; i < lista.length; i++) if (!lista[i].num) lista[i].num = i + 1;
  return lista;
}

/* La cosecha completa de una serie: ficha → multilink → episodios.
 * Devuelve { lista, serie } con la serie vestida (título, póster y
 * sinopsis leídos de la ficha: lección de la 0.6.22, episodes() es
 * quien viste la ficha en Kino). */
async function azEpsDe(slug) {
  const cache = AZ_EPS[slug];
  if (cache && Date.now() - cache.t < 600000) return cache;
  const r = await traer(BASE_AZ + '/' + slug + '/', { headers: { Referer: BASE_AZ + '/' }, timeoutMs: 12000 });
  if (!r.ok || !r.text) {
    throw kino.error('not_found', 'Az-Animex no entregó la ficha', {
      userMessage: 'No se pudo abrir esta ficha en Az-Animex.'
    });
  }
  const serie = { title: slugATitulo(slug) };
  const h = /<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i.exec(r.text);
  if (h) serie.title = limpio(h[1]).replace(/^\[/, '').replace(/\]\s*$/, '').trim() || serie.title;
  const og = /property=["']og:image["'][^>]*content=["']([^"']+)["']/i.exec(r.text);
  if (og) serie.poster = og[1].indexOf('//') === 0 ? 'https:' + og[1] : og[1];
  const sin = /post-excerpt__excerpt">\s*<p>([\s\S]{30,2000}?)<\/p>/i.exec(r.text) || /<p[^>]*>([\s\S]{80,1500}?)<\/p>/i.exec(r.text);
  if (sin) serie.overview = limpio(sin[1]).slice(0, 400);
  /* v0.6.25: el mensajero clásico — el botón «Mirrored» de la ficha
   * apunta a mirrored.to/multilinks/<id> y allí vive la lista. */
  let mensajero = '';
  const ml = /mirrored\.to\/multilinks\/([a-z0-9]+)/i.exec(r.text);
  if (ml) mensajero = 'https://www.mirrored.to/multilinks/' + ml[1];
  let lista = azEpsDeTexto(r.text);
  if (!lista.length && mensajero) {
    const crudo = await traer(mensajero, { timeoutMs: 12000 });
    if (crudo.ok) lista = azEpsDeTexto(crudo.text);
  }
  if (!lista.length && mensajero) lista = azEpsDeTexto(await azJina(mensajero));
  /* v0.6.27: las fichas nuevas (oct 2026+) mandan el «Mirrored» a un
   * paste de rentry.co con los files/<FID>/…mp4_links de siempre, uno
   * por episodio — mismo formato, otro mensajero (sonda v48). */
  if (!lista.length) {
    const rn = /rentry\.co\/([a-z0-9]+)/i.exec(r.text);
    if (rn) {
      mensajero = 'https://rentry.co/' + rn[1];
      const pr = await traer(mensajero, { timeoutMs: 15000 });
      if (pr.ok) lista = azEpsDeTexto(pr.text);
      if (!lista.length) lista = azEpsDeTexto(await azJina(mensajero));
    }
  }
  /* v0.6.28: fichas viejas (2021–2023) mandan a una CARPETA de
   * MediaFire — su API pública lista los .mp4 por episodio (v50). */
  let tipo = 'mirrored';
  if (!lista.length) {

    const mf = /mediafire\.com\/folder\/([a-z0-9]+)/i.exec(r.text);
    if (mf) {
      const eps = await azMfEpis(mf[1]);
      if (eps.length) { lista = eps; tipo = 'mf'; }
    }
  }
  /* v0.6.32 «El prestamista»: fichas de películas traen un ARCHIVO
   * suelto de MediaFire — /file/<clave>/, ?<clave> o /download/<clave>
   * (censo v56: ao-no-exorcist-movie, bakemono-no-ko, BnHA the Movie 1…
   * ~10 solo en A-C) — la página del archivo ya se abre en el resolve
   * tipo mf (v50); aquí solo faltaba cosechar la clave. */
  if (!lista.length) {
    const clavesMf = [];
    const vistosMf = new Set();
    const reMf = /mediafire\.com\/(?:file\/([a-z0-9]{5,20})\/?|(?:\?|download\/)([a-z0-9]{5,20}))/gi;
    let mMf;
    while ((mMf = reMf.exec(r.text))) {
      const k = (mMf[1] || mMf[2] || '').toLowerCase();
      if (!k || vistosMf.has(k)) continue;
      vistosMf.add(k);
      clavesMf.push(k);
    }
    if (clavesMf.length) {
      lista = clavesMf.slice(0, 12).map(function (k, i) {
        return {
          num: i + 1,
          mf: 'https://www.mediafire.com/file/' + k + '/archivo.mp4',
          titulo: clavesMf.length === 1 ? 'Película' : 'Parte ' + (i + 1)
        };
      });
      tipo = 'mf';
    }
  }
  /* v0.6.33 «La aduana»: TeraBox — 26 fichas en A-C viven aquí; con
   * la sesión de la ventanilla cada botón /s/<código> es un episodio
   * y el resolve consigue el dlink directo. */
  if (!lista.length) {
    const tbxUrls = [];
    const vistosTbx = new Set();
    const reTbx = /https?:\/\/(?:www\.)?(?:1024terabox|teraboxapp|terabox)\.com\/s\/([A-Za-z0-9_-]{5,60})\/?/gi;
    let mTbx;
    while ((mTbx = reTbx.exec(r.text))) {
      if (!vistosTbx.has(mTbx[1])) { vistosTbx.add(mTbx[1]); tbxUrls.push(mTbx[0]); }
    }
    if (tbxUrls.length) {
      /* v0.6.37 «El padrón»: con sesión, cada share se EXPANDE a sus
       * archivos (Ben-To: un share con toda la serie ya no es
       * «Película»); sin sesión o si el share no se pudo leer, un
       * episodio por share con el aviso de siempre. */
      const galletaT = String(configDe('teraboxCookie') || '').trim();
      const expandidos = [];
      if (/ndus=/.test(galletaT)) {
        for (let ti = 0; ti < tbxUrls.length && ti < 4; ti++) {
          try {
            const sesT = await azTbxLista(tbxUrls[ti]);
            for (let ai = 0; ai < sesT.archivos.length; ai++) {
              expandidos.push({ tbx: tbxUrls[ti], tbxi: ai, nombre: sesT.archivos[ai].nombre });
            }
          } catch (eT) { /* share caído o sesión caducada: formato simple */ }
        }
      }
      if (expandidos.length > 1) {
        /* Un share con toda la serie → los nombres de archivo mandan;
         * varios shares → «Parte N» como siempre (aoki: 2 partes). */
        const unShare = tbxUrls.length === 1;
        lista = expandidos.map(function (x, i) {
          return {
            num: azFldNum(x.nombre || '', i),
            tbx: x.tbx,
            tbxi: x.tbxi,
            titulo: unShare ? azFldTitulo(x.nombre || '') : 'Parte ' + (i + 1)
          };
        }).sort(function (a, b) { return a.num - b.num; });
        tipo = 'tbx';
        log('az ficha «' + slug + '»: ' + lista.length + ' archivo(s) de TeraBox (share expandido)');
      } else {
        lista = tbxUrls.slice(0, 12).map(function (u, i) {
          return { num: i + 1, tbx: u, titulo: tbxUrls.length === 1 ? 'Película' : 'Parte ' + (i + 1) };
        });
        tipo = 'tbx';
        log('az ficha «' + slug + '»: ' + tbxUrls.length + ' archivo(s) de TeraBox (necesita sesión)');
      }
    }
  }
  /* v0.6.33: FireLoad archivo suelto — /<16-hex>/ es PÁGINA DE
   * ARCHIVO con reCaptcha invisible (la sonda v57 la llamó carpeta;
   * la comprobación viva enseñó el título «…mp4 - shared via
   * Fireload»). El captcha se resuelve en la ventanilla; el enlace
   * queda guardado en kino.storage y Play reproduce. */
  if (!lista.length) {
    const fldUrls = [];
    const vistosFld = new Set();
    const reFld = /https?:\/\/(?:www\.)?fireload\.com\/([a-f0-9]{16})\/[^\s"'<>]*\/?/gi;
    let mFld;
    while ((mFld = reFld.exec(r.text))) {
      if (!vistosFld.has(mFld[1])) { vistosFld.add(mFld[1]); fldUrls.push('https://www.fireload.com/' + mFld[1] + '/'); }
    }
    if (fldUrls.length) {
      lista = fldUrls.slice(0, 12).map(function (u, i) {
        return { num: i + 1, fld: u, titulo: fldUrls.length === 1 ? 'Película' : 'Parte ' + (i + 1) };
      });
      tipo = 'fld';
      log('az ficha «' + slug + '»: ' + fldUrls.length + ' archivo(s) de FireLoad (captcha en la ventanilla)');
    }
  }
  /* v0.6.36 «El recadero»: fichas con CARPETA de FireLoad — el
   * regex de muros las llamaba «FireLoad» y eran casi todas las
   * fichas grises (sondas v63-v68). El listado AJAX de la carpeta
   * trae cada archivo, y cada archivo reproduce igual que los
   * sueltos que la mudanza ya canjea. */
  let azCarpetas = [];
  if (!lista.length) {
    const vistosCarpetas = new Set();
    /* v0.6.37 «El padrón»: las carpetas vienen con hash32 (sonda
     * v68) o con ID numérico que redirige 302 a la de hash32
     * (sonda v72: /folder/24361/… → /folder/636d47ee…/…). El /f/ de
     * 16 hex es archivo suelto y ya se cosechó arriba. */
    const reCarpetas = /https?:\/\/(?:www\.)?fireload\.com\/(?:folder\/([A-Za-z0-9]{2,40})|f\/([a-f0-9]{32}))\/?([^\s"'<>]*)?/gi;
    let mCarpetas;
    while ((mCarpetas = reCarpetas.exec(r.text))) {
      const idCarpeta = mCarpetas[1] || mCarpetas[2] || '';
      if (idCarpeta && !vistosCarpetas.has(idCarpeta)) {
        vistosCarpetas.add(idCarpeta);
        azCarpetas.push(mCarpetas[0]);
      }
    }
    const epsCarpeta = [];
    for (let ci = 0; ci < azCarpetas.length && ci < 4; ci++) {
      const mas = await azFldCarpeta(azCarpetas[ci]);
      for (let ei = 0; ei < mas.length; ei++) epsCarpeta.push(mas[ei]);
    }
    if (epsCarpeta.length) {
      epsCarpeta.sort(function (a, b) { return a.num - b.num; });
      lista = epsCarpeta.map(function (ep) {
        return { num: ep.num, fld: 'https://www.fireload.com/' + ep.id + '/', titulo: ep.titulo };
      });
      tipo = 'fld';
      log('az ficha «' + slug + '»: ' + lista.length + ' archivo(s) en ' + azCarpetas.length + ' carpeta(s) de FireLoad (el recadero)');
    } else if (azCarpetas.length) {
      log('az ficha «' + slug + '»: ' + azCarpetas.length + ' carpeta(s) de FireLoad sin listado (¿caído?)');
    }
  }
  if (!lista.length) {
    if (mensajero) {
      throw kino.error('not_found', 'Az-Animex: 0 episodios', {
        userMessage: 'No se pudieron leer los episodios de esta serie en Az-Animex.'
      });
    }
    /* v0.6.28: el inventario de la sonda v49 — si la ficha solo
     * ofrece mensajeros que AniJing no sabe abrir, se dice la
     * verdad con sus nombres, no un «sin descargas» falso.
     * v0.6.30 (sonda v53): FireLoad también enlaza archivos sueltos
     * con /d<hash>/ y hay fichas con ovas.az-animex.com — ambas
     * cuentan como nube no soportada.
     * v0.6.32 (censo v56/v57/v58): el aviso da nombre y apellido —
     * dice QUÉ servicios usa esta ficha y avisa cuando los
     * servidores propios de az están caídos (peliculas, onas,
     * series-am, especiales y ovas ya ni resuelven DNS). */
    const muros = [];
    if (/dire\.az-animex\.com\//i.test(r.text)) muros.push('el Server Az premium');
    if (/multiup\.(io|org)\//i.test(r.text)) muros.push('MultiUp');
    if (/filemoon\.[a-z]{2,3}\/[fd]\//i.test(r.text)) muros.push('FileMoon');
    if (/mega\.nz\//i.test(r.text)) muros.push('Mega');
    const caidos = /(series-am|peliculas|onas|especiales|ovas)\.az-animex\.com\//i.test(r.text);
    const carpetaCaida = azCarpetas.length > 0;
    if (muros.length || caidos || carpetaCaida) {
      let aviso = '';
      if (muros.length) aviso = 'Esta ficha solo publica descargas en servicios que AniJing todavía no sabe abrir: ' + muros.join(', ') + '.';
      else if (carpetaCaida) aviso = 'La carpeta de FireLoad de esta ficha no respondió. Inténtalo en un rato.';
      else aviso = 'Esta ficha solo publica descargas en servidores de Az-Animex que están caídos.';
      if (carpetaCaida && muros.length) aviso += ' La carpeta de FireLoad de esta ficha no respondió; inténtalo en un rato.';
      if (caidos && (muros.length || carpetaCaida)) aviso += ' Sus otros servidores propios están caídos.';
      log('az ficha «' + slug + '» con muros: ' + (muros.join(', ') || (carpetaCaida ? 'carpeta de FireLoad sin listado' : '')) + (caidos ? ' + servidores caídos' : ''));
      /* v0.9.1 — los muros NO son un error de AniJing: la ficha está
       * viva, solo publica en servicios que el plugin todavía no sabe
       * abrir. Se devuelve la lista vacía con el aviso en la sinopsis:
       * Kino pinta la ficha sin diálogo rojo y el Registro guarda el
       * porqué (muros, servidores caídos, carpeta sin listado). */
      return { lista: [], serie: serie, tipo: '', muros: aviso };
    }
    /* v0.6.30: si de verdad no hay botones, el log confiesa el
     * hallazgo — que la próxima ficha gris no sea un misterio. */
    const nBot = (String(r.text).match(/col1-boton/g) || []).length;
    log('az ficha «' + slug + '» sin descargas: ' + nBot + ' botones y ninguno con mensajero conocido');
    /* v0.9.1 — igual que los muros: una ficha sin descargas tampoco
     * es un error, es una ficha a la que aún no le publicaron nada. */
    return { lista: [], serie: serie, tipo: '', muros: 'Esta ficha de Az-Animex todavía no tiene descargas publicadas.' };
  }
  const datos = { t: Date.now(), lista: lista, serie: serie, tipo: tipo };
  AZ_EPS[slug] = datos;
  return datos;
}

/* ---------- v0.6.33 «La aduana»: TeraBox y FireLoad ---------- */

/* Trozo entre dos marcas (el jsToken de TeraBox va escondido como
 * fn%28%22…%22%29, URL-encoded, en el crudo de su página). */
function azEntre(texto, a, b) {
  const t = String(texto || '');
  const i = t.indexOf(a);
  if (i < 0) return '';
  const j = t.indexOf(b, i + a.length);
  if (j < 0) return '';
  return t.slice(i + a.length, j);
}

/* TeraBox con sesión: página del share (con la galleta ndus) →
 * jsToken/logid escondidos → /share/list → dlink directo. El baile
 * es el mismo que usan las herramientas públicas de la comunidad
 * (TeraboxDL y compañía), reimplementado; la galleta la gana la
 * persona en la ventanilla y Kino la guarda sellada.
 * v0.6.37 «El padrón»: la lista de archivos se separa del resolve —
 * un share puede guardar TODA la serie (Ben-To: 12 capítulos en un
 * share) y episodes la expande; el resolve pide su archivo por
 * índice. */
async function azTbxLista(url) {
  const galleta = String(configDe('teraboxCookie') || '').trim();
  if (!/ndus=/.test(galleta)) {
    log('az terabox: sin galleta de sesión — el aviso manda a «Vincular TeraBox»');
    throw kino.error('unavailable', 'Az-Animex: TeraBox sin sesión', {
      userMessage: 'TeraBox pide iniciar sesión. En los ajustes del plugin AniJing toca «Vincular TeraBox»: la ventanita se cierra sola cuando entres, y este episodio ya reproduce.'
    });
  }
  const base = String(url).replace(/^(https?:\/\/[^\/]+).*/, '$1');
  const cabeceras = { 'Cookie': galleta, 'User-Agent': UA, 'Referer': base + '/' };
  const r1 = await traer(url, { headers: cabeceras, timeoutMs: 15000 });
  if (!r1.ok) {
    throw kino.error('not_found', 'Az-Animex: TeraBox no respondió', {
      userMessage: 'TeraBox no respondió. Inténtalo en un rato.'
    });
  }
  const jsToken = azEntre(r1.text, 'fn%28%22', '%22%29') || azEntre(r1.text, 'fn("', '")');
  const logid = azEntre(r1.text, 'dp-logid=', '&');
  const mS = /\/s\/([A-Za-z0-9_-]+)/.exec(String(url));
  const surls = mS ? [mS[1]] : [];
  if (surls.length && surls[0].charAt(0) === '1' && surls[0].length > 1) surls.push(surls[0].slice(1));
  const archivos = [];
  for (let si = 0; si < surls.length && !archivos.length; si++) {
    const surl = surls[si];
    const api = base + '/share/list?app_id=250528&web=1&channel=dubox&clienttype=0&jsToken=' +
      encodeURIComponent(jsToken) + '&dp-logid=' + encodeURIComponent(logid) +
      '&page=1&num=20&by=name&order=asc&site_referer=' + encodeURIComponent(url) +
      '&shorturl=' + encodeURIComponent(surl) + '&root=1';
    const r2 = await traer(api, { headers: cabeceras, timeoutMs: 15000 });
    let j = null;
    try { j = JSON.parse(r2.text); } catch (eJ) { j = null; }
    const l = j && Array.isArray(j.list) ? j.list : [];
    for (let ii = 0; ii < l.length; ii++) {
      if (l[ii] && l[ii].dlink) archivos.push({ dlink: l[ii].dlink, nombre: l[ii].server_filename || '' });
    }
  }
  return { base: base, galleta: galleta, archivos: archivos };
}

async function azTbxDlink(url, idx) {
  const ses = await azTbxLista(url);
  const i = Number(idx) > 0 ? Number(idx) : 0;
  const a = ses.archivos[i] || ses.archivos[0];
  if (!a || !a.dlink) {
    log('az terabox: sin dlink (surl ' + String(url).replace(/^.*\/s\//, '').replace(/\/$/, '') + ') — ¿galleta caducada?');
    throw kino.error('not_found', 'Az-Animex: TeraBox no entregó el archivo', {
      userMessage: 'TeraBox no entregó el archivo (quizás la sesión caducó). Vuelve a «Vincular TeraBox» en los ajustes del plugin y reintenta.'
    });
  }
  log('az terabox: dlink listo' + (a.nombre ? ' («' + a.nombre + '»)' : '') + (i > 0 ? ' [archivo ' + (i + 1) + ']' : ''));
  return { url: a.dlink, label: 'TeraBox', headers: { 'Cookie': ses.galleta, 'User-Agent': UA, 'Referer': ses.base + '/' } };
}

/* FireLoad: el reCaptcha invisible de la página del archivo se
 * resuelve en la ventanilla («Preparar FireLoad») y el enlace directo
 * (?pt=…) queda guardado aquí con su hora; el Play posterior lo
 * encuentra sin más vueltas. */
function azFldHash(url) {
  const m = /fireload\.com\/([a-f0-9]{16})/i.exec(String(url || ''));
  return m ? m[1] : '';
}

/* v0.6.36 «El recadero»: el listado de una CARPETA de FireLoad
 * (sonda v68). La página de la carpeta siembra la galleta
 * filehosting en el frasco; el POST del listado AJAX devuelve el
 * HTML con cada archivo — <hash16>/[Az-Animex]_Serie_-_NN_[BD]
 * [JPU].mp4 — y el mismo archivo aparece varias veces en ese HTML
 * (href, script y BBCode), así que se deduplica por su hash. El
 * número del episodio sale del nombre; sin número manda el orden
 * alfabético del listado. El resolve no cambia: cada archivo se
    }
  }
  const nombre = slug.replace(/-/g, ' ');
  const nombreNorm = nombre.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const fichas = [BASE_BTZ + '/bd/' + slug + '.html'];
  try {
    const mapa = await btzMapaWeb();
    for (const par of mapa) {
      const tituloNorm = String(par.titulo || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
      if (tituloNorm.length >= 4 && (tituloNorm.indexOf(nombreNorm) >= 0 || (nombreNorm.length >= 4 && nombreNorm.indexOf(tituloNorm) >= 0))) {
        fichas.push(BASE_BTZ + '/bd/' + par.slug + '.html');
      }
    }
  } catch (eMap) {}
  for (const ficha of fichas) {
    let r2 = null;
    try {
      r2 = await traer(ficha, { headers: { Referer: BASE_BTZ + '/' }, timeoutMs: 10000 });
    } catch (eF2) { r2 = null; }
    if (!r2 || !r2.ok || !r2.text) { log('btz póster «' + slug + '»: ficha sin cuerpo ' + ficha + ' (status ' + (r2 && r2.status) + (r2 && r2.error ? ' — ' + r2.error.message : '') + ')'); continue; }
    const og = /<meta property="og:image" content="([^"]+)"/i.exec(r2.text) || /<meta content="([^"]+)" property="og:image"/i.exec(r2.text);
    if (!og || !og[1]) { log('btz póster «' + slug + '»: ficha sin og:image ' + ficha); continue; }
    let r3 = null;
    try {
      r3 = await kino.fetch(og[1], { headers: { Referer: BASE_BTZ + '/', 'User-Agent': UA }, timeoutMs: 9000, maxBytes: 262145 });
    } catch (eF3) { r3 = null; log('btz póster «' + slug + '»: og:image EXCEPCIÓN ' + ((eF3 && eF3.message) || String(eF3))); }
    if (r3 && (r3.status !== 200 || r3.truncated === true)) log('btz póster «' + slug + '»: og:image status ' + (r3 && r3.status) + (r3 && r3.truncated === true ? ' (pesa más del tope de 256 KB)' : ''));
    if (r3 && r3.status === 200 && r3.truncated !== true) {
      const ct3 = String((r3.headers && (r3.headers['content-type'] || r3.headers['Content-Type'])) || '');
      if (!/text\/html/i.test(ct3)) {
        let bytes3 = '';
        try { bytes3 = r3.base64(); } catch (eB3) { bytes3 = ''; }
        if (bytes3) {
          log('btz póster «' + slug + '»: rescatado de ' + ficha);
          return { bytes: bytes3, mime: /png/i.test(ct3) ? 'image/png' : (/webp/i.test(ct3) ? 'image/webp' : 'image/jpeg') };
        }
      }
    }
  }
  try {
    malMapa[slug] = Date.now();
    kino.storage.set('btzPosterMal', JSON.stringify({ v: VERSION, mal: malMapa }));
  } catch (eQ) {}
  log('btz póster «' + slug + '»: ni el patrón, ni la ficha, ni el mapa lo dieron — placeholder honesto');
  throw kino.error('unavailable', 'BeatZ no entregó la imagen');
}

/* Ficha web: og:image y og:description de /bd/<slug>.html (el slug se
 * adivina del nombre de carpeta; si no existe la ficha, la serie va
 * sin póster y sin sinopsis — honesto). */
async function btzFicha(nombre) {
  if (Object.prototype.hasOwnProperty.call(BTZ_FICHA, nombre)) return BTZ_FICHA[nombre];
  const slug = String(nombre).toLowerCase().replace(/[.']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  let out = null;
  try {
    const r = await traer(BASE_BTZ + '/bd/' + slug + '.html', { headers: { Referer: BASE_BTZ + '/' }, timeoutMs: 10000 });
    if (r.ok && r.text) {
      out = {};
      const og = /<meta property="og:image" content="([^"]+)"/i.exec(r.text);
      if (og) out.poster = og[1];
      const sin = /<meta (?:property="og:description"|name="description") content="([^"]+)"/i.exec(r.text);
      if (sin) out.overview = decHtml(sin[1]).slice(0, 400);
    }
  } catch (e) {}
  BTZ_FICHA[nombre] = out;
  return out;
}

function btzVideosDe(data) {
  const vids = (data || []).filter((x) => x && !x.is_dir && /\.(mkv|mp4|avi|mov|wmv|mpg|flv)$/i.test(String(x.name || '')));
  vids.sort((a, b) => (btzNumDe(a.name) - btzNumDe(b.name)) || String(a.name).localeCompare(String(b.name)));
  return vids.map((x) => String(x.name));
}

registrarFuente({
  id: 'btz',
  etiqueta: 'BeatZ-Anime',

  async buscar(q) {
    const texto = String(q || '').trim().slice(0, 100);
    if (texto.length < 2) return [];
    try {
      const series = await btzSeries();
      return series.filter((n) => titulosParecen(texto, n)).map(btzItemDe).slice(0, 25);
    } catch (e) {
      log('btz buscar', (e && e.message) || String(e));
      return [];
    }
  },

  async portada(solo) {
    let defs = [
      { id: 'btz-catalogo', titulo: 'Catálogo BD · BeatZ-Anime', ref: 'btz-catalogo' }
    ];
    if (solo === true) {
      const nucleo = NUCLEO_TODAS.btz;
      if (nucleo) defs = defs.filter(function (d) { return nucleo.indexOf(d.id) >= 0; });
    }
    const data = await btzListar(BTZ_RAIZ, 1);
    const items = data.filter((x) => x && x.is_dir).map((x) => btzItemDe(String(x.name || '').trim())).filter((x) => x.title).slice(0, 24);
    if (!items.length) return [];
    const filas = [{ id: defs[0].id, title: defs[0].titulo, ref: defs[0].ref, items: items }];
    /* v0.6.42: los hermanos de la carpeta Anime en la raíz del almacén
     * (Películas, OVA…), si los hay. La sonda del teléfono (log v0.6.42)
     * mostró que la raíz solo tiene «Anime» — por eso la 0.6.43 añade
     * las secciones de letras de abajo. */
    try {
      const raiz = await btzListar('BeatZ-Anime', 1);
      const otros = raiz.filter((x) => x && x.is_dir && String(x.name || '').trim() !== 'Anime').slice(0, 4);
      for (const o of otros) {
        const nombre = String(o.name || '').trim();
        if (!nombre) continue;
        const ruta = 'BeatZ-Anime/' + nombre;
        const d2 = await btzListar(ruta, 1);
        const its = d2.filter((x) => x && x.is_dir).map((x) => btzItemDe(String(x.name || '').trim(), ruta)).filter((x) => x.title).slice(0, 24);
        if (its.length) {
          filas.push({
            id: 'btz-sec-' + nombre.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            title: nombre + ' · BeatZ-Anime',
            ref: 'btz-raiz:' + ruta,
            items: its
          });
        }
      }
    } catch (e) {
      log('btz secciones', (e && e.message) || String(e));
    }
    /* v0.6.43: secciones por letras, servidas del padrón cacheado —
     * cero peticiones extra y cada fila con su «Ver más» que pagina
     * dentro de su rango. */
    /* v0.6.44: las letras aparecen SIEMPRE — la captura del teléfono
     * mostró que con «solo !== true» no se veían en la vista de fuente
     * única, que es la que de verdad usa la gente. */
    try {
      const series = await btzSeries();
      for (const rango of BTZ_RANGOS) {
        const enRango = series.filter((n) => btzEnRango(n, rango.id));
        if (!enRango.length) continue;
        filas.push({
          id: 'btz-letra-' + rango.id,
          title: rango.titulo + ' · BeatZ-Anime',
          ref: 'btz-letra:' + rango.id,
          items: enRango.slice(0, 24).map((n) => btzItemDe(n))
        });
      }
    } catch (e2) {
      log('btz letras', (e2 && e2.message) || String(e2));
    }
    return filas;
  },

  async hoja(ref, cursor) {
    const s = String(ref || '');
    if (s.indexOf('btz-letra:') === 0) {
      /* v0.6.43: paginado dentro del rango de letras, desde el padrón
       * cacheado (sin peticiones al almacén). */
      const id = s.slice('btz-letra:'.length);
      const rango = BTZ_RANGOS.filter((r) => r.id === id)[0];
      if (!rango) return null;
      const series = await btzSeries();
      const enRango = series.filter((n) => btzEnRango(n, id));
      const off = Math.max(0, parseInt(String(cursor || '0'), 10) || 0);
      const items = enRango.slice(off, off + 60).map((n) => btzItemDe(n));
      return { items: items, next: off + 60 < enRango.length ? String(off + 60) : null };
    }
    const esRaiz = s.indexOf('btz-raiz:') === 0;
    if (ref !== 'btz-catalogo' && !esRaiz) return null;
    const ruta = esRaiz ? s.slice('btz-raiz:'.length) : BTZ_RAIZ;
    const pag = parseInt(String(cursor || '1'), 10) || 1;
    const data = await btzListar(ruta, pag);
    const items = data.filter((x) => x && x.is_dir).map((x) => btzItemDe(String(x.name || '').trim(), ruta)).filter((x) => x.title).slice(0, 60);
    return { items: items, next: data.length >= 200 ? String(pag + 1) : null };
  },

  async detalle(ruta) {
    const partes = String(ruta).split('/');
    const nombre = partes[partes.length - 1] || String(ruta);
    const serie = { title: nombre };
    const ficha = await btzFicha(nombre);
    if (ficha) {
      if (ficha.poster) serie.poster = ficha.poster;
      if (ficha.overview) serie.overview = ficha.overview;
    }
    return serie;
  },

  async episodios(ruta) {
    const data = await btzListar(ruta, 1);
    const nombres = btzVideosDe(data);
    if (!nombres.length) {
      throw kino.error('not_found', 'BeatZ: carpeta sin videos', {
        userMessage: 'Esta serie no tiene episodios publicados en BeatZ-Anime.'
      });
    }
    BTZ_EPS[ruta] = nombres;
    const lista = nombres.map((x, i) => {
      const n = btzNumDe(x) || (i + 1);
      return { season: 1, number: n, ref: 'btz:' + ruta + ':' + n, title: btzTituloDe(x) };
    });
    const partes = String(ruta).split('/');
    const nombre = partes[partes.length - 1] || String(ruta);
    const serie = { title: nombre };
    const ficha = await btzFicha(nombre);
    if (ficha) {
      if (ficha.poster) serie.poster = ficha.poster;
      if (ficha.overview) serie.overview = ficha.overview;

    }
    log('btz ficha «' + nombre + '»: ' + lista.length + ' archivo(s) del almacén');
    return { series: serie, episodes: lista };
  },

  async resolver(ruta, n, idx) {
    const num = n || 1;
    let nombres = BTZ_EPS[ruta];
    if (!nombres || !nombres.length) {
      const data = await btzListar(ruta, 1);
      nombres = btzVideosDe(data);
      BTZ_EPS[ruta] = nombres;
    }
    let nombre = '';
    for (const x of nombres) if (btzNumDe(x) === num) { nombre = x; break; }
    if (!nombre) nombre = nombres[Math.min(num, nombres.length) - 1] || '';
    if (!nombre) {
      throw kino.error('not_found', 'BeatZ: episodio ausente', {
        userMessage: 'No se encontró ese episodio en el almacén de BeatZ-Anime.'
      });
    }
    const url = BTZ_API + '/d/' + ruta + '/' + encodeURIComponent(nombre);
    log('btz resolve «' + nombre + '» (el almacén)');
    return { url: url, label: 'BeatZ-Anime', headers: { 'User-Agent': UA } };
  }
});

/* ---------- fuente: NekoStream ---------- */

/* v0.9.32 «NekoStream entra»: el proyecto de streaming de Zhuchii
 * (ani-es), sub español con HLS firmado y fase temprana. El sitio es
 * SSR de verdad (las fichas y los catálogos llegan armados), pero su
 * reproductor es 100 % JavaScript («Cargando episodio…») y las URLs
 * de /hls van firmadas: por eso el video sale por CAPTURA del
 * navegador oculto, sin API externa (no tiene — se probaron
 * __data.json, .json y /api/*: 404).
 * El mapa verificado: fichas /es/anime/<id>, búsqueda /es/buscar?q=
 * (SSR, SIN paginar), catálogos /es/catalogo/<slug> con ?page=N,
 * reproductor /es/reproductor/<idAnime>/<ep>, e imágenes
 * /imagenes/<hash sha256> SIN extensión (el póster regex propio).
 * Los títulos de tarjetas y episodios viajan en <strong>. */

const BASE_NKS = 'https://nekostream.win';

/* Las filas fijas del sitio también viven en /es/catalogo/<slug>:
 * los géneros de una ficha son enlaces /es/catalogo/<slug> y hay que
 * escribir fuera las filas fijas para no confundirlas con géneros.
 * Los slugs de género del sitio son INGLESES (vistos en las fichas). */
const NKS_FILAS_FIJAS = { semanal: 1, populares: 1, peliculas: 1, 'peliculas-global': 1 };
const NKS_GENEROS = {
  accion: 'action',
  romance: 'romance',
  fantasia: 'fantasy',
  'ciencia-ficcion': 'sci-fi',
  drama: 'drama',
  comedia: 'comedy'
};

async function traerNks(camino, timeoutMs) {
  return await traer(BASE_NKS + camino, {
    headers: { Referer: BASE_NKS + '/' },
    timeoutMs: timeoutMs || 10000
  });
}

/* v0.9.35 «LA ESPERA HONESTA»: cuando Kino alcanza el tope de 60
 * peticiones traer() calla 8 s (topePausaHasta) y NekoStream mentía:
 * la ficha que SÍ existe salía como «ficha ausente» — 180136 y
 * 205909 lo confesaron (existen, la cosecha estaba bien). Se espera
 * a que pase la pausa (kino.sleep si el aparato la trae) y se
 * reintenta UNA vez; el que llame decide qué hacer si persiste. */
async function traerNksPaciente(camino) {
  const enPausa = (r) => !!(r && r.error && /(AniJing en pausa|too many requests|at most 60)/i.test(String(r.error.message || '')));
  /* v0.9.43: dos reintentos en vez de uno - el telefono confeso
   * fichas rojas cuando la pausa del tope de 60 seguia viva al
   * volver del primer reintento. */
  for (let i = 0; i < 3; i++) {
    const r = await traerNks(camino);
    if (r.ok || !enPausa(r)) return r;
    if (i === 2) return r;
    const falta = Math.max(0, topePausaHasta - Date.now());
    log('nks: Kino pausó las peticiones (' + falta + ' ms), espero y reintento (' + (i + 2) + '/3)');
    if (typeof kino.sleep === 'function' && falta > 0) {
      try { await kino.sleep(Math.min(falta + 300, 8300)); } catch (eD) {}
    }
  }
  return await traerNks(camino);
}

/* v0.9.32: las imágenes de NekoStream viven en /imagenes/<hash> SIN
 * extensión — posterEnVentana exige .jpg/.png/.webp y las dejaría
 * grises. El hash es hex de 32 a 128; Brave las indexa sin Referer,
 * así que el póster directo sirve. */
function nksPosterEn(ventana) {
  const v = String(ventana || '');
  const m = /\/imagenes\/([0-9a-f]{32,128})/i.exec(v);
  if (m) return BASE_NKS + '/imagenes/' + m[1];
  const p = posterEnVentana(v);
  return p ? absolutizar(p, BASE_NKS) : '';
}

/* v0.9.33: el título de la tarjeta viaja en <strong> (Brave lo
 * confesó en sus snippets) y los textos de los BOTONES no son
 * títulos; la lista creció con lo que traen las fichas («Ver
 * ahora», «Ver tráiler») y el reproductor («Siguiente episodio»).
 * Las sondas title/aria-label/alt se fueron: eran las que tomaban
 * el título del vecino. */
const NKS_TITULO_MALO = /^(ver todos|ver ahora|ver tr[aá]iler|ver m[aá]s|reproducir|m[aá]s informaci[oó]n|siguiente episodio|episodio anterior|episodio\s+\d+|cargar m[aá]s|limpiar filtros|todos los g[eé]neros|resultados)$/i;

/* v0.9.33 «LA COSECHA VECINA»: el teléfono confesó que la cosecha por
 * anclas SANGRABA entre tarjetas — la ventana de ±1200 tomaba el
 * título del vecino y su póster (y el de relleno del sitio repetido
 * en toda la fila). La tarjeta ahora nace del <strong> del título,
 * el único elemento propio de cada tarjeta: el ancla /es/anime/<id>
 * y el póster /imagenes/<hash> se toman MÁS CERCANOS al strong
 * mirando a ambos lados. Un hash repetido 3+ veces en la página es
 * el póster de relleno del sitio («Sin miniatura»): se ignora antes
 * que clonarlo en toda la fila; sin hash propio la tarjeta queda
 * gris, que es la confesión honesta. */
function nksTarjetas(html) {
  const src = String(html || '');
  const anclas = [];
  const reA = /<a\b[^>]*href\s*=\s*["']\/es\/anime\/(\d+)["'][^>]*>/gi;
  let m;
  while ((m = reA.exec(src))) anclas.push({ id: m[1], idx: m.index });
  const posters = [];
  const veces = {};
  const reP = /\/imagenes\/([0-9a-f]{32,128})/gi;
  while ((m = reP.exec(src))) {
    posters.push({ hash: m[1], idx: m.index });
    veces[m[1]] = (veces[m[1]] || 0) + 1;
  }
  const items = [];
  const vistos = {};
  let conPoster = 0;
  let ultimoFin = -1;
  const reS = /<strong[^>]*>([\s\S]{1,300}?)<\/strong>/gi;
  while ((m = reS.exec(src))) {
    const ini = m.index;
    const fin = m.index + m[0].length;
    const frontera = ultimoFin;
    ultimoFin = fin;
    const titulo = limpio(m[1]);
    if (!titulo || titulo.length < 2 || NKS_TITULO_MALO.test(titulo)) continue;
    let ancla = null;
    let dAncla = 2501;
    for (let i = 0; i < anclas.length; i++) {
      const d = anclas[i].idx >= fin ? anclas[i].idx - fin : ini - anclas[i].idx;
      if (d < dAncla) { dAncla = d; ancla = anclas[i]; }
    }
    /* v0.9.37: el ancla que VA ANTES del strong (lo contiene o lo
     * abraza) es la dueña de la tarjeta: el vecino pegado por
     * delante queda a distancia 0 y con «más cercano» a ciegas le
     * robaba el ref a la tarjeta anterior. Ventana de 600: la
     * tarjeta es compacta; si no hay ancla antes, el más cercano
     * de siempre decide. */
    let contenedora = null;
    for (let i = 0; i < anclas.length; i++) {
      if (anclas[i].idx <= ini && ini - anclas[i].idx < 600) contenedora = anclas[i];
    }
    if (contenedora) ancla = contenedora;
    if (!ancla || vistos[ancla.id]) continue;
    vistos[ancla.id] = true;
    const item = { id: 'nks-' + ancla.id, ref: 'nks:' + ancla.id, title: titulo.slice(0, 200), kind: 'series' };
    /* v0.9.36: el orden del sitio es [rango][strong][img] — el póster
     * PROPIO va DESPUÉS del strong y el del vecino de atrás, ANTES:
     * con «más cercano» a ciegas el img ajeno ganaba cuando quedaba
     * más pegado al strong que el propio (el póster de Bleach en la
     * fila semanal de Apothecary). Ahora GANA el hash que va después
     * del fin del strong; si no hay ninguno (tarjeta rara) se cae al
     * más cercano de siempre para no dejar la fila gris. */
    let dPoster = 2501;
    let dAntes = 2501;
    let posterAntes = '';
    for (let i = 0; i < posters.length; i++) {
      const p = posters[i];
      if (veces[p.hash] >= 3) continue;
      const d = p.idx >= fin ? p.idx - fin : ini - p.idx;
      if (d < dPoster) { dPoster = d; item.poster = BASE_NKS + '/imagenes/' + p.hash; }
      if (p.idx > frontera && p.idx < ini && d < dAntes) { dAntes = d; posterAntes = BASE_NKS + '/imagenes/' + p.hash; }
    }
    /* v0.9.37: el póster propio va ANTES del strong (la 0.9.36 lo
     * buscó después y corrió todas las portadas un lugar — el
     * teléfono lo confesó); si no hay ninguno antes se cae al más
     * cercano de siempre para no dejar la fila gris. */
    if (posterAntes) item.poster = posterAntes;
    if (item.poster) conPoster++;
    items.push(item);
  }
  log('nks: ' + items.length + ' tarjetas (' + conPoster + ' con póster)');
  return items;
}

/* v0.9.32: la ficha SSR — h1, og:description (con <p> de respaldo),
 * Formato TV|MOVIE, el año de «Emisión dd/mm/aaaa» y los géneros de
 * sus enlaces /es/catalogo/<slug> (las filas fijas afuera). */
function nksInfoSerie(html) {
  const src = String(html || '');
  const serie = {};
  const h1 = /<h1[^>]*>([\s\S]{1,300}?)<\/h1>/i.exec(src);
  if (h1) serie.title = limpio(h1[1]).slice(0, 200);
  const ogd = /property\s*=\s*["']og:description["'][^>]*content\s*=\s*["']([^"']*)["']/i.exec(src)
    || /content\s*=\s*["']([^"']*)["'][^>]*property\s*=\s*["']og:description["']/i.exec(src);
  const parr = /<p[^>]*>([\s\S]{1,1200}?)<\/p>/i.exec(src);
  const desc = ogd ? limpio(ogd[1]) : (parr ? limpio(parr[1]) : '');
  if (desc && desc.length >= 20) serie.overview = desc.slice(0, 600);
  if (/Formato[\s\S]{0,120}?\bMOVIE\b/i.test(src)) serie.kind = 'movie';
  /* v0.9.32: la fecha puede vivir separada de su rótulo por etiquetas
   * (<dt>/<dd>): ventana corta y defensiva. */
  const emis = /Emisi[oó]n[\s\S]{0,80}?(\d{1,2})\/(\d{1,2})\/((?:19|20)\d{2})/i.exec(src);
  if (emis) serie.year = emis[3];
  const generos = [];
  const gre = /href\s*=\s*["']\/es\/catalogo\/([a-z0-9-]+)["'][^>]*>([\s\S]{1,120}?)<\/a>/gi;
  let g;
  while ((g = gre.exec(src)) && generos.length < 5) {
    const slug = g[1];
    if (NKS_FILAS_FIJAS[slug]) continue;
    const label = limpio(g[2]) || slugATitulo(slug);
    if (label && generos.indexOf(label) === -1) generos.push(label);
  }
  if (generos.length) serie.genres = generos;
  /* v0.9.33: og:image es el póster que la ficha declara de sí misma;
   * el primer hash de la página puede ser del chrome o del relleno. */
  const ogi = /property\s*=\s*["']og:image["'][^>]*content\s*=\s*["']([^"']+)["']/i.exec(src)
    || /content\s*=\s*["']([^"']+)["'][^>]*property\s*=\s*["']og:image["']/i.exec(src);
  const poster = ogi ? absolutizar(ogi[1], BASE_NKS) : nksPosterEn(src);
  if (poster) serie.poster = poster;
  return serie;
}

/* v0.9.32: los episodios — cada «Episodio N» persigue su <strong>
 * de título (el lookahead templado no salta al episodio siguiente),
 * el strong «Episodio N» es botón sin título propio. Si la ficha no
 * trae marcadores, el conteo «Episodios emitidos N» arma la lista
 * sintética 1..N: el reproductor /es/reproductor/<id>/<n> es válido
 * para todos los números emitidos. */
function nksListaEpisodios(html, id) {
  const src = String(html || '');
  const eps = [];
  const vistos = {};
  const re = /Episodio\s+(\d+)((?:(?!Episodio\s+\d+)[\s\S]){0,700}?)<strong[^>]*>([\s\S]*?)<\/strong>/gi;
  let m;
  while ((m = re.exec(src))) {
    const n = parseInt(m[1], 10);
    if (!n || vistos[n]) continue;
    vistos[n] = true;
    const t = limpio(m[3]);
    const titulo = (!t || /^episodio\s+\d+$/i.test(t)) ? '' : t.slice(0, 200);
    eps.push({ season: 1, number: n, ref: 'nks:' + id + ':' + n, title: titulo });
  }
  if (!eps.length) {
    const conteo = /Episodios\s+emitidos[\s\S]{0,80}?(\d{1,4})/i.exec(src);
    const total = conteo ? parseInt(conteo[1], 10) : 0;
    for (let n = 1; n <= total && n <= 500; n++) {
      eps.push({ season: 1, number: n, ref: 'nks:' + id + ':' + n, title: '' });
    }
    if (eps.length) log('nks: sin marcadores de episodio, lista sintética de ' + eps.length);
  }
  return eps;
}

/* El camino de cada fila: las filas fijas del sitio y los géneros
 * (slugs propios → slugs del sitio). */
function nksCaminoDe(ref) {
  const s = String(ref || '');
  if (s.indexOf('nks-cat:') === 0) {
    const slug = s.slice(8);
    if (slug === 'semanal' || slug === 'populares' || slug === 'peliculas' || slug === 'peliculas-global') return '/es/catalogo/' + slug;
    return '';
  }
  if (s.indexOf('nks-gen:') === 0) {
    const slug = s.slice(8);
    const site = NKS_GENEROS[slug];
    return site ? '/es/catalogo/' + site : '';
  }
  return '';
}

/* v0.9.33: la captura del reproductor se quedó sin presupuesto para
 * el m3u8 firmado (llega tarde a la boca del navegador oculto).
 * Presupuestos propios y SONDA: cada pasada confiesa en el Registro
 * cuántas peticiones vio y cómo eran, y si el video no aparece el
 * error interno lleva el mismo resumen — curar sin adivinar. */
function nksSonda(pag) {
  if (!pag) return 'sin página';
  const media = pag.media || [];
  const reqs = pag.requests || [];
  /* v0.9.36: hasta 6 URLs SIN REPETIR — la sonda de la 0.9.35
   * enseñaba 4 y las otras 16 peticiones del reproductor quedaban
   * invisibles; el dedupe deja ver más ruido distinto. */
  const muestra = [];
  const vistosS = {};
  const todos = media.concat(reqs);
  for (let i = 0; i < todos.length && muestra.length < 6; i++) {
    const u = todos[i] && todos[i].url ? String(todos[i].url).slice(0, 130) : '';
    if (!u || vistosS[u]) continue;
    vistosS[u] = true;
    muestra.push(u);
  }
  return media.length + ' media, ' + reqs.length + ' req' + (muestra.length ? ' · ' + muestra.join(' · ') : ' vacío');
}

/* v0.9.35: patrones de alsoMatch para la 2ª y 3ª pasada: el reproductor
 * no declara su m3u8 firmado como video jugable a tiempo, pero la
 * petición a /hls/ viaja igual; con returnCookiesOnTimeout un timeout
 * RESPONDE (timedOut: true) en vez de reventar, y la sonda confiesa
 * en el Registro qué pidió la página aunque no haya video. */
const NKS_TAMBIEN = ['m3u8', '.mpd', '.mp4', '.webm', '/hls/', 'resource', '/api/', 'playback', 'manifest'];

async function nksCapturar(url) {
  const headers = { Referer: BASE_NKS + '/' };
  /* v0.9.34: Kino solo acepta timeoutMs de 1 a 25000 — la 0.9.33
   * pedía 28000 y la petición rebotaba al instante con
   * [invalid_request], sin captura alguna. Y un timeout de la 1ª
   * pasada ya no aborta: se anota y las demás corren igual.
   * v0.9.35: TRES pasadas (la 1ª de video jugable, la 2ª y la 3ª
   * captureAll con alsoMatch y respuesta aunque timeout). */
  const tope = () => Math.min(25000, Math.max(1000, queda() - 3000));
  let pag1 = null;
  let fallo1 = null;
  try {
    pag1 = await kino.browser.capture(url, {
      timeoutMs: tope(),
      headers: headers
    });
  } catch (e) {
    const code = String((e && e.code) || '');
    if (code === 'not_allowed' || code === 'browser_unavailable') {
      CAP_OFF = true;
      throw new Error('captura falló' + (code ? ' [' + code + ']' : '') + ': ' + String((e && e.message) || e).slice(0, 120));
    }
    fallo1 = e;
    log('nks: 1ª captura falló' + (code ? ' [' + code + ']' : '') + ': ' + String((e && e.message) || e).slice(0, 120));
  }
  if (pag1) log('nks sonda 1: ' + nksSonda(pag1));
  let pick = elegirMedia((pag1 && pag1.media) || []);
  let ultima = pag1;
  let rica = pag1;
  /* v0.9.35: la sonda del error final muestra la página MÁS
   * informativa de las vistas, no la última (que puede ser la más
   * vacía): el Registro se queda con lo que de verdad pidió el
   * reproductor aunque las pasadas mueran en blanco. */
  const riqueza = (p) => (p ? ((p.media || []).length + ((p.requests || []).length)) : -1);
  for (let pasada = 2; pasada <= 3 && (!pick || !esManifiesto(pick.url, pick.mime)) && queda() > 12000; pasada++) {
    if (!(kino.browser && kino.browser.captureAll)) {
      log('nks: este Kino no trae captureAll, sin pasada ' + pasada);
      break;
    }
    let pagN = null;
    try {
      pagN = await kino.browser.capture(url, {
        timeoutMs: tope(),
        captureAll: true,
        alsoMatch: NKS_TAMBIEN,
        returnCookiesOnTimeout: true,
        headers: headers
      });
    } catch (e) {
      log('nks: ' + pasada + 'ª captura falló', (e && e.message) || String(e));
      break;
    }
    if (pagN) {
      ultima = pagN;
      if (riqueza(pagN) > riqueza(rica)) rica = pagN;
      log('nks sonda ' + pasada + (pagN.timedOut ? ' (timeout, con respuesta): ' : ': ') + nksSonda(pagN));
      /* v0.9.35: el pool admite SOLO video de verdad (m3u8/mpd/mp4/
       * webm o mime video/): un /api/ o /resource/ del alsoMatch
       * cuenta en la sonda como DIAGNÓSTICO, pero jamás se hace
       * pasar por capítulo a la hora de elegir. */
      const esVideoNks = (x) => x && x.url && (esManifiesto(x.url, x.mime) ||
        /\.(?:mp4|webm|mkv|mov)(?:[?#]|$)/i.test(String(x.url)) ||
        /^video\//i.test(String(x.mime || '')));
      const pool = ((pagN.media || []).slice(0)).concat(pagN.requests || []).filter(esVideoNks);
      pick = elegirMedia(pool) || pick;
    }
  }
  if (!pick) {
    /* v0.9.37: /resource/<hash> es el VIDEO BINARIO que el
     * reproductor baja como blob (por eso la captura nunca vio
     * «media»): si el navegador de la sesión completó su flujo, el
     * hash quedó en las peticiones y Kino puede abrirlo directo —
     * los recursos viven 30+ min y se sirven sin auth. */
    const paginas = [rica, ultima, pag1];
    for (let iPag = 0; iPag < paginas.length; iPag++) {
      const reqs = (paginas[iPag] && paginas[iPag].requests) || [];
      for (let iR = reqs.length - 1; iR >= 0; iR--) {
        const mRes = /\/resource\/([0-9a-f]{32,128})/i.exec(String((reqs[iR] && reqs[iR].url) || ''));
        if (mRes) {
          log('nks captura: recurso propio pescado de las peticiones (' + mRes[1].slice(0, 8) + '…)');
          return { url: BASE_NKS + '/resource/' + mRes[1], mime: 'video/mp4', headers: { Referer: BASE_NKS + '/', 'User-Agent': UA } };
        }
      }
    }
    const detalle = (fallo1
      ? '1ª ' + String((fallo1 && fallo1.code) || 'sin código') + ' · '
      : '') + nksSonda(riqueza(ultima) > 0 ? ultima : rica);
    throw new Error('captura sin video (' + detalle + ')');
  }
  const origen = origenDe((pag1 && pag1.finalUrl) || url);
  return {
    url: pick.url,
    mime: mimeDe(pick.url),
    headers: (pick.headers && Object.keys(pick.headers).length) ? pick.headers : { Referer: origen + '/', 'User-Agent': UA }
  };
}

/* v0.9.36 «LA VÍA DIRECTA»: la sonda de la 0.9.35 confesó que el
 * reproductor llama a /api/play (sin query → POST) y NUNCA pide el
 * m3u8: la URL del video viaja en la RESPUESTA, invisible para la
 * captura, que solo ve peticiones. nksVideoEn pesca el video en un
 * texto cualquiera (m3u8 absoluto, relativo o campos JSON de url). */
function nksVideoEn(texto) {
  const t = String(texto || '');
  if (!t) return '';
  let m = /https?:\/\/[^\s"'<>\\)]+\.m3u8[^\s"'<>\\)]*/i.exec(t);
  if (m) return m[0];
  m = /["']([^"']*\/(?:hls|video|stream|resource)\/[^"']*\.m3u8[^"']*)["']/i.exec(t);
  if (m && m[1].indexOf('/') === 0) return BASE_NKS + m[1];
  let j = null;
  try { j = JSON.parse(t); } catch (eJ) {}
  if (j && typeof j === 'object') {
    const campos = ['url', 'src', 'video', 'stream', 'file', 'source', 'link', 'data'];
    const cola = [j];
    let pasos = 0;
    while (cola.length && pasos < 80) {
      pasos++;
      const o = cola.shift();
      if (!o || typeof o !== 'object') continue;
      for (const k of Object.keys(o)) {
        const v = o[k];
        if (typeof v === 'string' && (campos.indexOf(k) >= 0 || /\.(?:m3u8|mpd|mp4|webm)(?:[?#]|$)/i.test(v))) {
          if (/^https?:\/\//i.test(v)) return v;
          if (v.indexOf('/') === 0) return BASE_NKS + v;
        } else if (v && typeof v === 'object') {
          cola.push(v);
        }
      }
    }
  }
  return '';
}

/* v0.9.37 «LA FORMA EXACTA»: /static/player.js del sitio es PÚBLICO
 * y confesó la llamada tal cual: fetch(endpoint, {method:'POST',
 * headers:{'Content-Type':'application/json'}, body:JSON.stringify(
 * {id, episode, audio:'sub', provider, skip_servers:[]})}) — el
 * <video> del reproductor trae data-id, data-episode,
 * data-providers (lista) y data-preferred, y la respuesta es
 * {type:'mp4'|'dash'|'hls'|'embed', video:<URL>, subtitles…}. Sin
 * token: el reproductor no lo manda. */
function nksVideoTag(html) {
  const tag = /<video\b[^>]*>/i.exec(String(html || ''));
  const attrs = {};
  if (tag) {
    const re = /data-([a-z-]+)\s*=\s*"([^"]*)"/gi;
    let m;
    while ((m = re.exec(tag[0]))) attrs[m[1]] = m[2];
  }
  return attrs;
}

function nksAbsoluta(u) {
  const t = String(u || '');
  if (/^https?:\/\//i.test(t)) return t;
  if (t.indexOf('/') === 0) return BASE_NKS + t;
  return BASE_NKS + '/' + t;
}

/* v0.9.40 «MP4 PRIMERO»: el telefono confeso el fallo de la 0.9.39 -
 * el m3u8 del sitio es un MASTER y sus variantes viven en
 * /resource/<hash> SIN extension .m3u8: la sonda confundio la
 * variante con un segmento y dio un ABIERTO falso sin llegar jamas
 * al video de verdad. Ahora una entrada es PLAYLIST si su CUERPO
 * trae #EXTM3U y segmento si no: se baja nivel por nivel (max 3)
 * hasta el segmento real, y ese es el unico que hace ABIERTO. */
function nksRutaRelativa(base, camino) {
  const t = String(camino || '').trim();
  if (!t) return '';
  if (/^https?:\/\//i.test(t)) return t;
  if (t.charAt(0) === '/') return BASE_NKS + t;
  const b = String(base || '').split('#')[0].split('?')[0];
  const corte = b.lastIndexOf('/');
  return (corte >= 0 ? b.slice(0, corte) : BASE_NKS) + '/' + t;
}

async function nksVideoSirve(url, tipo, proveedor, server) {
  const esHls = tipo === 'hls' || /\.m3u8(?:[?#]|$)/i.test(url);
  const esDash = tipo === 'dash' || /\.mpd(?:[?#]|$)/i.test(url);
  const etiqueta = 'nks video [' + proveedor + (server ? ' · ' + server : '') + ']';
  try {
    const r = await traer(url, {
      maxBytes: (esHls || esDash) ? 16384 : 2048,
      headers: { Referer: BASE_NKS + '/' },
      timeoutMs: 8000,
      cuerpoSiempre: true
    });
    const cuerpo = String(r.text || '');
    let bien = false;
    if (r.ok) {
      if (esHls) bien = cuerpo.indexOf('#EXTM3U') >= 0;
      else if (esDash) bien = cuerpo.indexOf('<MPD') >= 0 || cuerpo.indexOf('xml') >= 0;
      else bien = true;
    }
    log(etiqueta + ': ' + (r.status || 'sin estado') + (bien ? ' · ABIERTO' : ' · no abre · ' + cuerpo.slice(0, 60).replace(/\s+/g, ' ')));
    if (!bien) return false;
    if (!esHls && !esDash) return true;
    if (esHls) {
      log('nks m3u8 [' + proveedor + (server ? ' · ' + server : '') + ']: ' + cuerpo.slice(0, 200).replace(/\s+/g, ' '));
      let cuerpoM = cuerpo;
      let urlM = String(url);
      for (let nivel = 0; nivel < 3; nivel++) {
        let entrada = '';
        for (const ln of cuerpoM.split(/\r?\n/)) {
          const t = ln.trim();
          if (t && t.charAt(0) !== '#') { entrada = t; break; }
        }
        if (!entrada) return true; /* manifiesto valido sin lista visible */
        const urlE = nksRutaRelativa(urlM, entrada);
        const rE = await traer(urlE, {
          maxBytes: 4096,
          headers: { Referer: BASE_NKS + '/' },
          timeoutMs: 6000,
          cuerpoSiempre: true
        });
        if (!rE.ok) {
          log('nks entrada [' + proveedor + (server ? ' · ' + server : '') + ' · nivel ' + (nivel + 1) + ']: ' + (rE.status || 'sin estado') + ' · no abre · ' + urlE.slice(0, 160));
          return false;
        }
        const cuerpoE = String(rE.text || '');
        if (cuerpoE.indexOf('#EXTM3U') >= 0) {
          log('nks variante [' + proveedor + (server ? ' · ' + server : '') + ']: ' + (rE.status || 'sin estado') + ' · ABIERTA · ' + urlE.slice(0, 160) + ' · ' + cuerpoE.slice(0, 120).replace(/\s+/g, ' '));
          cuerpoM = cuerpoE;
          urlM = urlE;
          continue;
        }
        /* sin #EXTM3U: esto ya es el SEGMENTO REAL de video */
        log('nks segmento [' + proveedor + (server ? ' · ' + server : '') + ']: ' + (rE.status || 'sin estado') + ' · ABIERTO · ' + urlE.slice(0, 160));
        return true;
      }
      return true;
    }
    if (esDash) {
      const m = /(?:media|source|href)\s*=\s*"([^"]+\.(?:m4s|mp4|ts))"/i.exec(cuerpo)
        || /https?:\/\/[^"'\s<>]+\.m4s/i.exec(cuerpo);
      if (m) {
        const urlE = nksRutaRelativa(url, m[1]);
        const rE = await traer(urlE, { maxBytes: 2048, headers: { Referer: BASE_NKS + '/' }, timeoutMs: 6000, cuerpoSiempre: true });
        log('nks segmento [' + proveedor + (server ? ' · ' + server : '') + ']: ' + (rE.status || 'sin estado') + (rE.ok ? ' · ABIERTO' : ' · no abre') + ' · ' + urlE.slice(0, 160));
        return !!(rE && rE.ok);
      }
      return true;
    }
    return true;
  } catch (e) {
    log(etiqueta + ': revento (' + String((e && e.message) || e).slice(0, 60) + ')');
    return false;
  }
}

/* LA VÍA DIRECTA con la forma exacta: fetch del HTML del reproductor,
 * video incrustado a la vista, y si no, proveedor por proveedor con
 * la llamada EXACTA del reproductor (embed → siguiente proveedor). */
/* v0.9.41 «SUBTITULOS EN ESPANOL»: el telefono confeso que los
 * animes FINALEMENTE salen (0.9.40, respaldo hls del reanime H-SUB
 * reproduciendo 1080p) pero con SUBTITULOS EN INGLES - el sitio en
 * el navegador si muestra espanol. Su player no se conforma: elige
 * la fuente por su pista espanola (chooseStream: spanishHls o una
 * pista es en data.subtitles) y si no hay consulta su despensa
 * /api/subtitulos-locales (local = almacen propio, open = busqueda
 * afuera; 202 = buscando todavia). Kino acepta pistas sueltas
 * vtt/srt junto al stream (subtitles del contrato), asi que el
 * plugin caza el espanol por tres puertas: la pista es de la
 * respuesta del proveedor, un proveedor vecino con espanol (el
 * relevo, como chooseStream), y la despensa del sitio. */
function nksSubsUtiles(j) {
  const lista = (j && typeof j === 'object' && Array.isArray(j.subtitles)) ? j.subtitles : [];
  const utiles = [];
  const convertibles = [];
  let descartadas = 0;
  for (let i = 0; i < lista.length; i++) {
    const t = lista[i];
    if (!t || typeof t.url !== 'string' || !t.url) continue;
    const lang = String(t.lang || '').toLowerCase().replace(/_/g, '-');
    if (!/^(es|spa|spanish)([-]|$)/i.test(lang)) continue;
    if (/forced|forzados/i.test(String(t.label || ''))) continue;
    const url = nksAbsoluta(t.url);
    if (url.indexOf(BASE_NKS + '/') !== 0) { descartadas++; continue; }
    let fmt = String(t.format || '').toLowerCase();
    if (fmt !== 'vtt' && fmt !== 'srt' && fmt !== 'ass') {
      fmt = /\.vtt(?:[?#]|$)/i.test(url) ? 'vtt' : (/\.srt(?:[?#]|$)/i.test(url) ? 'srt' : (/\.ass(?:[?#]|$)/i.test(url) ? 'ass' : ''));
    }
    if (fmt !== 'vtt' && fmt !== 'srt' && fmt !== 'ass') { descartadas++; continue; }
    let ya = false;
    for (let u = 0; u < utiles.length; u++) if (utiles[u].url === url) ya = true;
    for (let u = 0; u < convertibles.length; u++) if (convertibles[u].url === url) ya = true;
    /* v0.9.43 «EL ESPAÑOL ASS»: la despensa guarda el español de
     * algunos animes SOLO en formato .ass (The World's Strongest
     * Witch: es-419 y es-ES, las «2 descartadas» del Registro de la
     * 0.9.42) - Kino solo acepta vtt/srt por url, pero el contrato
     * apiVersion 25 acepta el TEXTO descifrado inline (format
     * vtt/srt, sin url, 2 MB). La pista ass viaja como CONVERTIBLE:
     * se baja y se convierte a vtt recién cuando no hay pistas es
     * vtt/srt por url y el aparato confiesa kino.pluginApiVersion
     * >= 25 (el manifiesto declara el enhancement 25). */
    if (fmt === 'ass') {
      if (!ya && convertibles.length < 2) convertibles.push({ lang: 'es', url: url, format: 'ass' });
      continue;
    }
    if (!ya) utiles.push({ lang: 'es', url: url, format: fmt });
    if (utiles.length >= 3) break;
  }
  return { utiles: utiles, convertibles: convertibles, descartadas: descartadas };
}

async function nksSubSirve(s) {
  try {
    const r = await traer(s.url, { maxBytes: 512, headers: { Referer: BASE_NKS + '/' }, timeoutMs: 6000, cuerpoSiempre: true });
    return !!(r && r.ok);
  } catch (e) { return false; }
}

async function nksSubsVerificadas(subs) {
  const buenas = [];
  for (let i = 0; i < subs.length && buenas.length < 2; i++) {
    if (await nksSubSirve(subs[i])) buenas.push(subs[i]);
    else log('nks subs: pista es no abre · ' + String(subs[i].url).slice(0, 130));
  }
  return buenas;
}

/* v0.9.43: ¿el aparato acepta pistas de subtitulos como TEXTO?
 * El contrato apiVersion 25 (Kino 0.9.86+) admite Stream.subtitles
 * con {lang, text, format} sin url - el manifiesto lo declara como
 * enhancement "25" y Kino lo reporta en kino.pluginApiVersion. Un
 * Kino viejo ni se entera (la clave se ignora) y aqui el gate de
 * runtime evita construir pistas text que no sabria leer. */
function nksTextoSubsOk() {
  try { return typeof kino.pluginApiVersion === 'number' && kino.pluginApiVersion >= 25; }
  catch (e) { return false; }
}

/* v0.9.44: el otro gate de runtime. El stream {embed, referer} (apiVersion
 * 34, enhancement "34") entrega la PÁGINA de un servidor de video y Kino
 * le pide el video a los resolutores instalados. En un Kino viejo el
 * embed se ignora y el stream falla como uno sin url — por eso solo se
 * entrega si el aparato confiesa kino.pluginApiVersion >= 34. */
function nksEmbedOk() {
  try { return typeof kino.pluginApiVersion === 'number' && kino.pluginApiVersion >= 34; }
  catch (e) { return false; }
}

/* v0.9.43: convierte un .ass a WEBVTT para entregarlo como texto.
 * Solo interesa [Events]: la linea Format: da el orden de campos
 * (con fallback al clasico Layer,Start,End,Style,Name,...,Text),
 * cada Dialogue: trae Start (0:MM:SS.cc), End y el Text con tags
 * {...} que se quitan, \\N que se vuelve salto de linea y \\h
 * espacio duro. Las lineas Comment: se ignoran. Sale ordenado por
 * inicio, con encabezado WEBVTT y tope ~1,9 MB por seguridad. */
function nksAssAVtt(textoAss) {
  const texto = String(textoAss || '');
  if (!texto) return '';
  const CAMPOS_STD = ['layer', 'start', 'end', 'style', 'name', 'marginl', 'marginr', 'marginv', 'effect', 'text'];
  let enEvents = false;
  let campos = null;
  const pares = [];
  const re = /^Dialogue\s*:\s*/i;
  for (let i = 0; i < texto.length; i) {
    let fin = texto.indexOf('\n', i);
    if (fin === -1) fin = texto.length;
    let linea = texto.slice(i, fin);
    if (linea.charAt(linea.length - 1) === '\r') linea = linea.slice(0, -1);
    i = fin + 1;
    const l = linea.replace(/^\uFEFF/, '');
    if (/^\s*\[Events\]/i.test(l)) { enEvents = true; continue; }
    if (/^\s*\[/.test(l)) { if (enEvents) break; continue; }
    if (!enEvents) continue;
    if (/^Format\s*:/i.test(l)) {
      campos = l.replace(/^Format\s*:\s*/i, '').split(',').map(function (c) { return c.trim().toLowerCase(); });
      continue;
    }
    if (/^Comment\s*:/i.test(l)) continue;
    if (!re.test(l)) continue;
    if (!campos) campos = CAMPOS_STD.slice();
    /* el Text es la ultima columna y puede llevar comas: se corta
     * por las primeras n-1 comas y el resto ES el texto. */
    const crudo = l.replace(re, '');
    const n = campos.length;
    const celdas = [];
    let resto = crudo;
    for (let p = 0; p < n - 1; p++) {
      const coma = resto.indexOf(',');
      if (coma === -1) { celdas.push(resto); resto = ''; break; }
      celdas.push(resto.slice(0, coma));
      resto = resto.slice(coma + 1);
    }
    const iStart = campos.indexOf('start');
    const iEnd = campos.indexOf('end');
    if (iStart < 0 || iEnd < 0) continue;
    const inicio = nksTiempoAssVtt(celdas[iStart]);
    const termina = nksTiempoAssVtt(celdas[iEnd]);
    if (!inicio || !termina) continue;
    const cuerpo = resto
      .replace(/\{[^}]*\}/g, '')
      .replace(/\\N|\\n/gi, '\n')
      .replace(/\\h/g, ' ')
      .trim();
    if (!cuerpo) continue;
    pares.push({ s: inicio, e: termina, t: cuerpo });
  }
  if (!pares.length) return '';
  pares.sort(function (a, b) { return a.s === b.s ? 0 : (a.s < b.s ? -1 : 1); });
  let vtt = 'WEBVTT\n\n';
  for (let p = 0; p < pares.length; p++) {
    vtt += pares[p].s + ' --> ' + pares[p].e + '\n' + pares[p].t + '\n\n';
    if (vtt.length > 1900000) break;
  }
  return vtt.slice(0, 1900000);
}

/* 0:MM:SS.cc del ass → 00:MM:SS.mmm del vtt */
function nksTiempoAssVtt(t) {
  const m = /^(\d+):(\d{1,2}):(\d{1,2})[.,](\d{1,3})$/.exec(String(t || '').trim());
  if (!m) return '';
  const cs = String(m[4]).padStart(2, '0').slice(0, 3);
  const mmm = (m[4].length === 2) ? (cs + '0') : cs;
  return m[1].padStart(2, '0') + ':' + m[2].padStart(2, '0') + ':' + m[3].padStart(2, '0') + '.' + mmm;
}

/* v0.9.43: baja la pista ass de la despensa y la entrega ya
 * convertida como {lang:'es', text, format:'vtt'} - o null si no
 * abre, no convierte o el aparato no acepta texto (gate). */
async function nksSubTexto(ass) {
  if (!ass || !ass.url || !nksTextoSubsOk()) return null;
  try {
    const r = await traer(ass.url, { maxBytes: 1000000, headers: { Referer: BASE_NKS + '/' }, timeoutMs: 8000, cuerpoSiempre: true });
    if (!r || !r.ok || !r.text) return null;
    const vtt = nksAssAVtt(r.text);
    if (!vtt) return null;
    log('nks subs: pista es ass convertida a vtt (' + Math.round(vtt.length / 1024) + ' KB de texto)');
    return { lang: 'es', text: vtt, format: 'vtt' };
  } catch (e) {
    log('nks subs: pista ass no abre · ' + String((e && e.message) || e).slice(0, 60));
    return null;
  }
}


async function nksSubsLocales(vidId, vidEp) {
  const fuentes = [{ source: 'local', extra: '' }, { source: 'open', extra: '&check_original=1' }];
  const salas = await Promise.all(fuentes.map(async function (f) {
    try {
      const r = await traer(BASE_NKS + '/api/subtitulos-locales/' + vidId + '/' + vidEp + '?source=' + f.source + f.extra, {
        headers: { Referer: BASE_NKS + '/es/reproductor/' + vidId + '/' + vidEp },
        timeoutMs: 6000,
        cuerpoSiempre: true
      });
      return { f: f.source, r: r };
    } catch (e) {
      return { f: f.source, r: null };
    }
  }));
  const utiles = [];
  const convertibles = [];
  for (let i = 0; i < salas.length; i++) {
    const r = salas[i].r;
    if (!r || r.status === 202) {
      log('nks subs locales [' + salas[i].f + ']: ' + (r ? 'aun buscando (202)' : 'sin respuesta'));
      continue;
    }
    if (!r.ok || !r.text) {
      log('nks subs locales [' + salas[i].f + ']: ' + (r ? r.status : 'sin estado'));
      continue;
    }
    let j = null;
    try { j = JSON.parse(r.text); } catch (eJ) {}
    const info = nksSubsUtiles(j);
    log('nks subs locales [' + salas[i].f + ']: ' + ((j && typeof j === 'object' && Array.isArray(j.subtitles)) ? j.subtitles.length : 0) + ' pista(s)' + (info.utiles.length ? ' · ES ' + info.utiles.map(function (x) { return x.format; }).join('/') : '') + (info.convertibles.length ? ' · ES ass convertible ' + info.convertibles.length : '') + (info.descartadas ? ' · ' + info.descartadas + ' descartada(s)' : ''));
    for (let u = 0; u < info.utiles.length; u++) {
      let ya = false;
      for (let y = 0; y < utiles.length; y++) if (utiles[y].url === info.utiles[u].url) ya = true;
      if (!ya) utiles.push(info.utiles[u]);
    }
    for (let u = 0; u < info.convertibles.length; u++) {
      let ya = false;
      for (let y = 0; y < convertibles.length; y++) if (convertibles[y].url === info.convertibles[u].url) ya = true;
      if (!ya) convertibles.push(info.convertibles[u]);
    }
  }
  return { urls: utiles.slice(0, 2), ass: convertibles.slice(0, 2) };
}

async function nksApiPlay(id, num) {
  const confesiones = [];
  const embeds = [];
  let html = '';
  try {
    const r = await traerNksPaciente('/es/reproductor/' + id + '/' + num);
    if (r.ok && r.text) html = r.text;
    else confesiones.push('reproductor sin cuerpo (' + (r.status || 'sin estado') + ')');
  } catch (e) {
    confesiones.push('reproductor reventó (' + String((e && e.message) || e).slice(0, 60) + ')');
  }
  if (!html) return { url: '', confesiones: confesiones.join(' | ') };
  const directo = nksVideoEn(html);
  if (directo) {
    log('nks vía directa: video incrustado en el reproductor');
    return { url: directo, tipo: 'incrustado', como: 'incrustado' };
  }
  const attrs = nksVideoTag(html);
  const endpoint = attrs['endpoint'] || '/api/play';
  const vidId = attrs['id'] || String(id);
  const vidEp = attrs['episode'] || String(num);
  let orden = String(attrs['providers'] || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
  const preferido = String(attrs['preferred'] || '').trim();
  if (preferido && orden.indexOf(preferido) >= 0) {
    orden = [preferido].concat(orden.filter(function (p) { return p !== preferido; }));
  } else if (preferido && !orden.length) {
    orden = [preferido];
  }
  log('nks sonda reproductor: ' + html.length + ' chars · data-id=' + vidId + ' ep=' + vidEp + ' providers=[' + orden.join(',') + ']' + (preferido && orden[0] === preferido ? ' (preferred primero)' : ''));
  if (!orden.length) {
    const posV = html.indexOf('<video');
    confesiones.push('sin data-providers' + (posV >= 0 ? ' · tag: ' + html.slice(posV, posV + 220).replace(/\s+/g, ' ') : ' · sin tag <video>'));
    return { url: '', confesiones: confesiones.join(' | ') };
  }
  /* v0.9.40 «MP4 PRIMERO»: cuatro rondas ensenaron que el player de
   * Kino tose con los SEGMENTOS del hls de este sitio aunque el
   * manifiesto y las variantes sirvan - pero reproduce mp4 directos
   * con headers todos los dias (voe, wolfstream, mp4upload). La
   * busqueda recorre los proveedores buscando un MP4 que abra (se
   * devuelve EN SEGUIDA); el primer hls/dash que pase la sonda queda
   * de RESPALDO y solo se entrega si NINGUN proveedor trajo mp4.
   * Si un server no abre se salta con skip_servers, como el player
   * del sitio. */
  let intentos = 0;
  let respaldo = null;
  const candidatos = [];
  for (let i = 0; i < orden.length && intentos < 9; i++) {
    const proveedor = orden[i];
    const saltos = [];
    for (let vuelta = 0; vuelta < 3 && intentos < 9; vuelta++) {
      intentos++;
      let r = null;
      try {
        r = await traer(BASE_NKS + endpoint, {
          json: { id: vidId, episode: vidEp, audio: 'sub', provider: proveedor, skip_servers: saltos.slice() },
          headers: { Referer: BASE_NKS + '/es/reproductor/' + id + '/' + num },
          timeoutMs: 8000,
          cuerpoSiempre: true
        });
      } catch (e) {
        confesiones.push(proveedor + ' revento (' + String((e && e.message) || e).slice(0, 60) + ')');
        break;
      }
      const cuerpo = String(r.text || '');
      let j = null;
      try { j = JSON.parse(cuerpo); } catch (eJ) {}
      const vid = (j && typeof j === 'object') ? (j.video || j.url || j.src) : '';
      const tipo = (j && typeof j === 'object' && j.type) ? String(j.type) : '';
      const server = (j && typeof j === 'object' && j.server) ? String(j.server) : '';
      log('nks api [proveedor ' + proveedor + (saltos.length ? ' · salto ' + saltos.join(',') : '') + ']: ' + (r.status || 'sin estado') + (tipo ? ' · type ' + tipo : '') + (server ? ' · server ' + server : '') + (vid ? ' · video: ' + String(vid).slice(0, 180) : ' · ' + cuerpo.slice(0, 80).replace(/\s+/g, ' ')));
      /* v0.9.41: cada respuesta trae su arsenal de subtitulos - se
       * caza la pista espanola util (vtt/srt en host propio) y la
       * marca spanishHls (el hls ya trae el espanol adentro). */
      const subsInfo = (j && typeof j === 'object') ? nksSubsUtiles(j) : { utiles: [], convertibles: [], descartadas: 0 };
      const subsEs = subsInfo.utiles;
      const assEs = subsInfo.convertibles;
      const spanishHls = !!(j && typeof j === 'object' && j.spanishHls);
      if (assEs.length && !subsEs.length) {
        log('nks subs [' + proveedor + (server ? ' · ' + server : '') + ']: ' + assEs.length + ' pista(s) es ass (solo convertibles a texto, el stream no las trae)');
      }
      if (tipo !== 'embed') {
        log('nks subs [' + proveedor + (server ? ' · ' + server : '') + ']: ' + ((j && typeof j === 'object' && Array.isArray(j.subtitles)) ? j.subtitles.length : 0) + ' pista(s)' + (subsEs.length ? ' · ES ' + subsEs.map(function (x) { return x.format; }).join('/') : '') + (spanishHls ? ' · spanishHls SI' : '') + (subsInfo.descartadas ? ' · ' + subsInfo.descartadas + ' descartada(s)' : ''));
      }
      if (tipo === 'embed') {
        /* v0.9.44: el embed ya no es un callejón — se anota como
         * candidato de ÚLTIMA instancia: si ningún mp4/hls abre y el
         * aparato entiende apiVersion 34, la página viaja como
         * {embed, referer} y Kino le pide el video a los resolutores
         * instalados (AniJing mismo abre hosters conocidos). */
        if (typeof vid === 'string' && /^https?:\/\//i.test(vid)) {
          embeds.push({ url: nksAbsoluta(vid), como: proveedor, server: server });
        }
        confesiones.push(proveedor + ' embed');
        break;
      }
      if (!(j && typeof vid === 'string' && vid)) {
        confesiones.push(proveedor + ' ' + (r.status || 0) + (cuerpo ? ' · ' + cuerpo.slice(0, 60).replace(/\s+/g, ' ') : ' vacio'));
        break;
      }
      const url = nksAbsoluta(vid);
      const esMp4 = tipo === 'mp4' || /\.(?:mp4|webm|mkv|mov)(?:[?#]|$)/i.test(url);
      if (esMp4) {
        if (await nksVideoSirve(url, tipo || '', proveedor, server)) {
          let subsMp4 = subsEs.slice(0, 2);
          let subTexto = null;
          if (!subsMp4.length && !spanishHls) {
            const despensa = await nksSubsLocales(vidId, vidEp);
            subsMp4 = despensa.urls;
            if (!subsMp4.length && despensa.ass.length) subTexto = await nksSubTexto(despensa.ass[0]);
          }
          subsMp4 = await nksSubsVerificadas(subsMp4);
          const todas = subsMp4.slice(0, 2);
          if (subTexto && todas.length < 2) todas.push(subTexto);
          log('nks via directa: MP4 que SI abre [proveedor ' + proveedor + (server ? ', ' + server : '') + '] - una sola pieza al player' + (todas.length ? ' + ' + todas.length + ' pista(s) ES' : ''));
          return { url: url, tipo: 'mp4', como: proveedor, subs: todas };
        }
      } else if (!respaldo) {
        if (await nksVideoSirve(url, tipo || '', proveedor, server)) {
          respaldo = { url: url, tipo: tipo || 'hls', como: proveedor, server: server, subsEs: subsEs, spanishHls: spanishHls };
          candidatos.push(respaldo);
          log('nks via directa: ' + (tipo || 'hls') + ' abre, queda de RESPALDO - sigo buscando mp4 [proveedor ' + proveedor + (server ? ', ' + server : '') + ']');
          break;
        }
      } else {
        candidatos.push({ url: url, tipo: tipo || 'hls', como: proveedor, server: server, subsEs: subsEs, spanishHls: spanishHls });
        confesiones.push(proveedor + ' ' + (tipo || 'hls') + ' (ya hay respaldo)');
        break;
      }
      confesiones.push((server ? server : proveedor) + ' no abre');
      if (server && saltos.indexOf(server) === -1 && saltos.length < 2) {
        saltos.push(server);
        continue;
      }
      break;
    }
  }
  if (respaldo) {
    /* v0.9.41 «el relevo»: si el respaldo no trae espanol y un
     * candidato si (pista es o spanishHls), el candidato toma el
     * relevo - lo mismo que hace chooseStream en el sitio. */
    if (!((respaldo.subsEs && respaldo.subsEs.length) || respaldo.spanishHls)) {
      for (let c = 0; c < candidatos.length; c++) {
        const cand = candidatos[c];
        if (!((cand.subsEs && cand.subsEs.length) || cand.spanishHls)) continue;
        if (await nksVideoSirve(cand.url, cand.tipo, cand.como, cand.server)) {
          log('nks via directa: ' + cand.tipo + ' con SUBTITULOS EN ESPANOL [proveedor ' + cand.como + (cand.server ? ', ' + cand.server : '') + '] toma el relevo del respaldo');
          respaldo = cand;
          break;
        }
        confesiones.push((cand.server || cand.como) + ' con subs no abre');
      }
    }
    /* v0.9.42 «EL RELEVO LIMPIO»: el telefono confeso que con el
     * respaldo del reanime el espanol de la despensa VIAJA al lado
     * del stream pero Kino muestra los subs INGLES que trae el
     * video (quemados en H-SUB o embebidos en el manifiesto) - Even
     * the Student Council salio en ingles con 2 pistas ES ya
     * entregadas, y Goblin/Kurumi salieron en espanol solo porque
     * el relevo entrego el stream softsub de anikoto, que no trae
     * ningun sub adentro. La regla nueva: si el respaldo no trae
     * espanol propio, la despensa si, y hay un candidato LIMPIO
     * (softsub: video crudo), el limpio toma el relevo para que el
     * espanol de la despensa sea el unico subtitle en pantalla. */
    let despensaEs = null; /* null = todavia no consultada */
    const textoOk = nksTextoSubsOk();
    const respaldoSinEs = !((respaldo.subsEs && respaldo.subsEs.length) || respaldo.spanishHls);
    if (respaldoSinEs && despensaEs === null) despensaEs = await nksSubsLocales(vidId, vidEp);
    const despensaTieneEs = !!(despensaEs && (despensaEs.urls.length || (textoOk && despensaEs.ass.length)));
    if (respaldoSinEs && despensaTieneEs) {
      for (let c = 0; c < candidatos.length; c++) {
        const cand = candidatos[c];
        if (!/softsub/i.test(String(cand.server || ''))) continue;
        if (await nksVideoSirve(cand.url, cand.tipo, cand.como, cand.server)) {
          log('nks via directa: ' + cand.tipo + ' LIMPIO (softsub) [proveedor ' + cand.como + (cand.server ? ', ' + cand.server : '') + '] toma el relevo del respaldo para el espanol de la despensa');
          respaldo = cand;
          break;
        }
        confesiones.push((cand.server || cand.como) + ' limpio no abre');
      }
    }
    let subs = (respaldo.subsEs && respaldo.subsEs.length) ? respaldo.subsEs.slice(0, 2) : [];
    let subTexto = null;
    if (!subs.length && despensaEs === null) despensaEs = await nksSubsLocales(vidId, vidEp);
    if (!subs.length && despensaEs) subs = despensaEs.urls.slice(0, 2);
    subs = await nksSubsVerificadas(subs);
    /* v0.9.43 «EL ESPAÑOL ASS»: si ni el stream ni la despensa
     * traen pista es por url, pero la despensa guarda una ass
     * convertible y el aparato acepta texto, se convierte y se
     * entrega como pista inline al lado del stream. */
    if (!subs.length && despensaEs && despensaEs.ass.length && textoOk) {
      subTexto = await nksSubTexto(despensaEs.ass[0]);
      if (subTexto) {
        log('nks via directa: el espanol solo vive en una pista ass - convertida a texto y entregada inline');
      }
    }
    const todas = subs.slice(0, 2);
    if (subTexto && todas.length < 2) todas.push(subTexto);
    log('nks via directa: sin mp4 entre los proveedores - el respaldo ' + respaldo.tipo + ' [proveedor ' + respaldo.como + ']' + (todas.length ? ' + ' + todas.length + ' pista(s) ES' : '') + (respaldo.spanishHls ? ' (spanishHls)' : '') + (/softsub/i.test(String(respaldo.server || '')) ? ' (stream limpio)' : ''));
    return { url: respaldo.url, tipo: respaldo.tipo, como: respaldo.como, subs: todas };
  }
  /* v0.9.44 «EL RELEVO DEL RESOLUTOR»: no quedó ni mp4 ni respaldo, pero
   * sí hay páginas embed — la ÚLTIMA viva. Solo con apiVersion 34: en un
   * Kino viejo un embed falla como stream sin url, y ahí manda el error
   * honesto de siempre. La despensa de subtitulos viaja al lado. */
  if (embeds.length && nksEmbedOk()) {
    let subsEmb = [];
    try {
      const dpEmb = await nksSubsLocales(vidId, vidEp);
      subsEmb = await nksSubsVerificadas(dpEmb.urls.slice(0, 2));
    } catch (eSb) {}
    log('nks via directa: sin mp4 y sin respaldo - ' + embeds.length + ' embed(s) [proveedor ' + embeds[0].como + '] entregados al resolutor de Kino (apiVersion 34)' + (subsEmb.length ? ' + ' + subsEmb.length + ' pista(s) ES' : ''));
    return {
      embed: embeds[0].url,
      referer: BASE_NKS + '/es/reproductor/' + id + '/' + num,
      como: embeds[0].como,
      subs: subsEmb
    };
  }
  return { url: '', confesiones: confesiones.join(' | ') };
}

registrarFuente({
  id: 'nks',
  etiqueta: 'NekoStream',

  async buscar(q) {
    const texto = String(q || '').trim().slice(0, 100);
    if (texto.length < 2) return [];
    const intentos = [];
    const meter = (s) => { const t = String(s || '').trim(); if (t && intentos.indexOf(t) === -1) intentos.push(t); };
    meter(texto);
    meter(texto.split(/\s+/).slice(0, 2).join(' '));
    for (const intento of intentos) {
      try {
        const r = await traerNksPaciente('/es/buscar?q=' + encodeURIComponent(intento));
        if (!r.ok || !r.text) continue;
        const items = nksTarjetas(r.text);
        if (items.length) return items.slice(0, 25);
      } catch (e) {
        log('nks buscar', (e && e.message) || String(e));
      }
    }
    return [];
  },

  async portada(solo) {
    /* v0.9.43 «EL CATÁLOGO»: de 6 a 10 filas - el sitio no tiene
     * un catálogo único (los slugs «todos»/«lista» dan 404), se
     * arma por filas: las películas globales y tres géneros más
     * (ciencia ficción, comedia, drama) para explorar más allá del
     * semanal/populares. */
    let defs = [
      { id: 'nks-semanal', titulo: 'Top semanal · NekoStream', ref: 'nks-cat:semanal' },
      { id: 'nks-populares', titulo: 'Populares · NekoStream', ref: 'nks-cat:populares' },
      { id: 'nks-peliculas', titulo: 'Películas · NekoStream', ref: 'nks-cat:peliculas' },
      { id: 'nks-peliculas-global', titulo: 'Películas (global) · NekoStream', ref: 'nks-cat:peliculas-global' },
      { id: 'nks-gen-accion', titulo: 'Acción · NekoStream', ref: 'nks-gen:accion' },
      { id: 'nks-gen-romance', titulo: 'Romance · NekoStream', ref: 'nks-gen:romance' },
      { id: 'nks-gen-fantasia', titulo: 'Fantasía · NekoStream', ref: 'nks-gen:fantasia' },
      { id: 'nks-gen-ciencia-ficcion', titulo: 'Ciencia ficción · NekoStream', ref: 'nks-gen:ciencia-ficcion' },
      { id: 'nks-gen-comedia', titulo: 'Comedia · NekoStream', ref: 'nks-gen:comedia' },
      { id: 'nks-gen-drama', titulo: 'Drama · NekoStream', ref: 'nks-gen:drama' }
    ];
    if (solo === true) {
      const nucleo = NUCLEO_TODAS.nks;
      if (nucleo) defs = defs.filter(function (d) { return nucleo.indexOf(d.id) >= 0; });
    }
    const filas = [];
    for (let i = 0; i < defs.length; i += FILAS_EN_PARALELO) {
      const lote = defs.slice(i, i + FILAS_EN_PARALELO);
      const hechas = await Promise.all(lote.map(async (def) => {
        try {
          const camino = nksCaminoDe(def.ref);
          if (!camino) return null;
          const r = await traerNksPaciente(camino + '?page=1');
          if (!r.ok || !r.text) return null;
          const items = nksTarjetas(r.text).slice(0, 20);
          if (!items.length) return null;
          return { id: def.id, title: def.titulo, ref: def.ref, items: items };
        } catch (e) {
          log('fila «' + def.titulo + '» falló', (e && e.message) || String(e));
          return null;
        }
      }));
      for (const fila of hechas) if (fila) filas.push(fila);
    }
    if (!filas.length) {
      throw kino.error('unavailable', 'NekoStream no armó ninguna fila', {
        userMessage: 'NekoStream no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    return filas;
  },

  async hoja(ref, cursor) {
    const camino = nksCaminoDe(ref);
    if (!camino) return null;
    const pag = Math.max(1, parseInt(String(cursor || '1'), 10) || 1);
    const r = await traerNksPaciente(camino + '?page=' + pag);
    if (!r.ok || !r.text) {
      /* v0.9.32: la página que se acabó cierra la hoja en silencio
       * (el «Ver más» del fondo no es un error); la primera caída es
       * el honesto de siempre, no el timeout rojo de Kino. */
      if (pag > 1) return { items: [], next: null };
      throw kino.error('unavailable', 'NekoStream: el catálogo no respondió', {
        userMessage: 'NekoStream no respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
    const items = nksTarjetas(r.text).slice(0, 60);
    return { items: items, next: items.length ? String(pag + 1) : null };
  },

  async detalle(id) {
    const r = await traerNksPaciente('/es/anime/' + id);
    if (!r.ok || !r.text) return null;
    const serie = nksInfoSerie(r.text);
    if (!serie.title) return null;
    return serie;
  },

  async episodios(id) {
    const r = await traerNksPaciente('/es/anime/' + id);
    if (!r.ok && r.error && /(AniJing en pausa|too many requests|at most 60)/i.test(String(r.error.message || ''))) {
      /* v0.9.35: la ficha no está muerta, Kino está descansando del
       * tope de peticiones: error honesto, jamás «ficha ausente». */
      throw kino.error('unavailable', 'NekoStream: Kino en pausa de peticiones (' + id + ')', {
        userMessage: 'Kino está descansando de tantas peticiones. Inténtalo otra vez en unos segundos.'
      });
    }
    if (!r.ok || !r.text) {
      throw kino.error('not_found', 'NekoStream: ficha ausente (' + id + ')', {
        userMessage: 'Esta serie ya no está en NekoStream. Búscala de nuevo.'
      });
    }
    const serie = nksInfoSerie(r.text);
    if (!serie.title) {
      throw kino.error('not_found', 'NekoStream: ficha sin título (' + id + ')', {
        userMessage: 'Esta serie ya no está en NekoStream. Búscala de nuevo.'
      });
    }
    const eps = nksListaEpisodios(r.text, id);
    if (!eps.length) {
      throw kino.error('not_found', 'NekoStream: sin episodios (' + id + ')', {
        userMessage: 'Esta serie no tiene episodios publicados en NekoStream.'
      });
    }
    log('nks ficha «' + serie.title + '»: ' + eps.length + ' episodio(s)');
    return { series: serie, episodes: eps };
  },

  async resolver(id, n) {
    const num = n || 1;
    /* v0.9.36 «LA VÍA DIRECTA»: primero la API de frente, sin
     * navegador — si /api/play responde el video sale en segundos;
     * la captura de 3 pasadas queda de respaldo si la API calle. */
    let confDirecta = '';
    try {
        const anho = m.startDate ? String(m.startDate).slice(0, 4) : '';
        if (/^\d{4}$/.test(anho)) vitrina.push(anho);
        if (typeof m.score === 'number' && m.score > 0 && m.score <= 10) vitrina.push((Math.round(m.score * 10) / 10) + ' ★');
        if (Array.isArray(m.genres)) {
          const generos = m.genres.map(function (g) { return g && typeof g === 'object' && g.name ? String(g.name) : (typeof g === 'string' ? g : ''); }).filter(Boolean).slice(0, 3);
          if (generos.length) vitrina.push(generos.join(', '));
        }
        salida.push({
          id: 'av1-' + m.slug,
          ref: 'av1:' + m.slug,
          title: limpio(m.title).slice(0, 120),
          texto: (vitrina.length ? vitrina.join(' · ') + ' — ' : '') + (m.synopsis ? limpio(m.synopsis).slice(0, 200) : 'Anime destacado de hoy en AnimeAV1.'),
          imagen: backdropDe(m.id)
        });
      }
    }
    return salida;
  } catch (e) {
    log('los destacados fallaron', (e && e.message) || String(e));
  }
  return [];
}

async function heroDeAv1(offset) {
  const lista = await heroesDeAv1((offset | 0) + 1);
  return lista[offset | 0] || null;
}

function sinSufijoFuente(titulo, etiqueta) {
  const cola = ' · ' + etiqueta;
  if (titulo && titulo.length > cola.length && titulo.slice(titulo.length - cola.length) === cola) {
    return titulo.slice(0, titulo.length - cola.length);
  }
  return titulo;
}

/* v0.5.0 — en «Todas» cada fuente ocupa su sección: el encabezado nombra
   a la fuente (y se toca para verla sola) y el sufijo «· Fuente» se
   retira de los títulos (el nombre ya vive en el encabezado). AnimeAV1
   aporta su núcleo de cuatro filas; sus otras filas (Películas, Acción,
   Fantasía) se ven al tocar su nombre, en su propia sección. */
/* v0.6.0 — la cosecha: cinco fuentes nuevas (OtakusTV, AnimeYT,
   EstrenosAnime, AnimeOnline, IvAnime). En «Todas», cada fuente nueva
   aporta su núcleo (una o dos filas) y el resto vive en su sección
   propia, al tocar su nombre. Los multiservers propios (los «Multiserver»
   opacos que cargan por JavaScript) se abren con la captura del navegador
   oculto; la honestidad manda: sin reproductor legible, mensaje claro. */
const NUCLEO_TODAS = {
  av1: ['av1-row-eps', 'av1-latest', 'av1-populares', 'av1-score'],
  /* v0.6.24: MonosChinos y LataAnime ganan núcleo — con sus rieles
   * nuevos ya no caben todos en «Todas»; quedan el par esencial. */
  mc: ['mc-emision', 'mc-animes'],
  lat: ['lat-novedades', 'lat-emision'],
  otv: ['otv-emision', 'otv-eps', 'otv-animes'],
  ayt: ['ayt-latest', 'ayt-peliculas'],
  eas: ['eas-eps', 'eas-sub', 'eas-lat', 'eas-popular'],
  jara: ['jara-emision', 'jara-genero-accion'],
  /* v0.6.60: VerAnime sale (muro CF eterno) y entra Anime-JL.
   * v0.6.66: CrisAnime y Vitt salen (acortadores con muro de JS).
   * v0.6.67: AySDO sale también — descargas tras ouo.io y sin
   * online real («no disponible para ver en línea» en sus posts). */
  jl: ['jl-catalogo', 'jl-recientes'],
  md: ['md-recientes'],
  sdh: ['sdh-todas'],
  dlf: ['dlf-recientes'],
  iva: ['iva-emision', 'iva-directorio'],
  /* v0.6.25: Az-Animex entra con el par de géneros esencial.
   * v0.6.29: y el Directorio A-Z — el catálogo entero a la vista. */
  az: ['az-genero-accion', 'az-genero-comedia', 'az-directorio'],
  /* v0.6.38: BeatZ-Anime entra con su catálogo BD. */
  btz: ['btz-catalogo'],
  /* v0.9.32: NekoStream entra con el par esencial. */
  nks: ['nks-semanal', 'nks-populares']
};

/* v0.6.70 «La vitrina pulida»: insignia de idioma por fila — las filas
 * que el propio sitio declara de un idioma (LataAnime entero, el par
 * sub/latino de EstrenosAnime, el catálogo sub de SeriesDonghua) viajan
 * con su chip; las filas de MundoDonghua ya traen el suyo de fábrica y
 * no se tocan. */
function idiomaDeFila(id, fuente) {
  const i = String(id || '');
  if (fuente === 'lat') return 'Latino';
  if (/^(eas|jara)-lat$|-latino$/i.test(i)) return 'Latino';
  if (/^(eas|jara)-sub$|^sdh-|^nks-/.test(i)) return 'Sub';
  return '';
}

/* v0.8.0 «NUEVO A LA VISTA»: las filas que por su propia definición
 * traen lo más nuevo del sitio (últimos episodios, últimos agregados,
 * recientes, novedades). La CABEZA de esas filas viaja con el chip
 * «NUEVO»: no inventamos fechas que los sitios no confiesan; la
 * cabeza de la fila de novedades ES lo nuevo por definición. */
const FRESCA_RE = /(^|-)(eps|latest|recientes|novedades|ultimos)$/i;
const NUEVO_TOPE = 3;

/* v0.8.0: el título de cada riel cuenta sus tarjetas (« · 16») — el
 * contador que la persona pidió por fila. En un riel sin tarjetas no
 * se pinta (Kino no muestra filas vacías). */
function tituloContado(titulo, n) {
  const s = String(titulo || '');
  if (!s || !n) return s;
  return s + ' · ' + n;
}

/* v0.8.0: los géneros que cada fuente sabe servir por catálogo (el
 * MISMO camino de «Ver más», la hoja de la fila de género). Solo
 * fuentes con catálogo real de género declaran chips: las demás no
 * dibujan la fila de chips (honesto, cero decoración muerta). Los
 * slugs son los que cada sitio confiesa; AnimeAV1 los confiesa en el
 * genresIdsMap de su propio /catalogo/__data.json (leído en vivo el
 * 25 nov 2026). */
const GENEROS_FUENTE = {
  av1: [
    { slug: 'accion', label: 'Acción' },
    { slug: 'aventura', label: 'Aventura' },
    { slug: 'ciencia-ficcion', label: 'Ciencia Ficción' },
    { slug: 'comedia', label: 'Comedia' },
    { slug: 'deportes', label: 'Deportes' },
    { slug: 'drama', label: 'Drama' },
    { slug: 'fantasia', label: 'Fantasía' },
    { slug: 'isekai', label: 'Isekai' },
    { slug: 'mecha', label: 'Mecha' },
    { slug: 'misterio', label: 'Misterio' },
    { slug: 'psicologico', label: 'Psicológico' },
    { slug: 'recuentos-de-la-vida', label: 'Recuentos de la Vida' },
    { slug: 'romance', label: 'Romance' },
    { slug: 'seinen', label: 'Seinen' },
    { slug: 'sobrenatural', label: 'Sobrenatural' },
    { slug: 'terror', label: 'Terror' }
  ],
  lat: [
    { slug: 'accion', label: 'Acción' },
    { slug: 'ciencia-ficcion', label: 'Ciencia Ficción' },
    { slug: 'comedia', label: 'Comedia' },
    { slug: 'deportes', label: 'Deportes' },
    { slug: 'drama', label: 'Drama' },
    { slug: 'fantasia', label: 'Fantasía' },
    { slug: 'misterio', label: 'Misterio' },
    { slug: 'musica', label: 'Música' },
    { slug: 'romance', label: 'Romance' },
    { slug: 'terror', label: 'Terror' }
  ],
  az: [
    { slug: 'accion', label: 'Acción' },
    { slug: 'aventura', label: 'Aventura' },
    { slug: 'ciencia-ficcion', label: 'Ciencia Ficción' },
    { slug: 'comedia', label: 'Comedia' },
    { slug: 'drama', label: 'Drama' },
    { slug: 'escolar', label: 'Escolar' },
    { slug: 'fantasia', label: 'Fantasía' },
    { slug: 'harem', label: 'Harem' },
    { slug: 'mecha', label: 'Mecha' },
    { slug: 'misterio', label: 'Misterio' },
    { slug: 'psicologico', label: 'Psicológico' },
    { slug: 'romance', label: 'Romance' },
    { slug: 'seinen', label: 'Seinen' },
    { slug: 'shounen', label: 'Shounen' },
    { slug: 'sobrenatural', label: 'Sobrenatural' },
    { slug: 'superpoderes', label: 'Superpoderes' }
  ]
};
function generosDeFuente(fId) {
  const g = fId ? GENEROS_FUENTE[fId] : null;
  if (!Array.isArray(g) || !g.length) return [];
  const refDe = fId === 'av1' ? (s) => 'av1-gen:' + s
    : fId === 'lat' ? (s) => 'lat-genero-' + s
    : fId === 'az' ? (s) => 'az-genero-' + s
    : null;
  if (!refDe) return [];
  /* refs únicas (defensivo): un slug repetido no viaja dos veces. */
  const vistas = new Set();
  const salida = [];
  for (const g2 of g) {
    if (!g2 || !g2.slug || !g2.label) continue;
    const r = refDe(g2.slug);
    if (vistas.has(r)) continue;
    vistas.add(r);
    salida.push({ slug: g2.slug, label: String(g2.label), ref: r });
  }
  return salida;
}

/* v0.6.99: la revisión de FORMA — una bodega heredada (o la propia)
 * solo se sirve si confiesa la misma estructura que arma hoy el
 * plugin: filas con id/title/items, items con id/ref/title, vitrinas
 * con id/ref/title/texto. La forma manda; el número, no. */
/* v0.7.0: anotación de seguimiento. La llave ajSigue (mapa
 * fuente:slug → {fuente, slug, ep, t}) y ajTitulos (el título real
 * y el póster de la ficha sobreviviente); ambas SIN versión: el
 * seguimiento sobrevive a actualizaciones. */
const SIGUE_TOPE = 12;
function sigueLlave(fuente, slug) { return fuente + ':' + slug; }
function sigueGuarda(fId, slug, ep) {
  try {
    if (!fId || !slug || !Number.isFinite(ep) || ep < 1) return;
    let mapa = null;
    try { const v = kino.storage.get('ajSigue'); mapa = v && typeof v === 'object' ? v : {}; } catch (eSg) { mapa = {}; }
    mapa[sigueLlave(fId, slug)] = { fuente: fId, slug: slug, ep: Math.floor(ep), t: Date.now() };
    const pares = Object.keys(mapa).map(k => mapa[k]).sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
    const limpio = {};
    for (const p of pares.slice(0, SIGUE_TOPE)) limpio[sigueLlave(p.fuente, p.slug)] = p;
    kino.storage.set('ajSigue', limpio);
  } catch (eSg2) {}
}
function titulosAnota(fId, slug, titulo, poster) {
  try {
    if (!fId || !slug || (!titulo && !poster)) return;
    let mapa = null;
    try { const v = kino.storage.get('ajTitulos'); mapa = v && typeof v === 'object' ? v : {}; } catch (eTT9) { mapa = {}; }
    const k = sigueLlave(fId, slug);
    const previa = mapa[k] || {};
    const tituloNuevo = titulo ? String(titulo).slice(0, 200) : (previa.titulo || '');
    const posterNuevo = typeof poster === 'string' && poster ? poster.slice(0, 300) : (previa.poster || '');
    if (previa.titulo === tituloNuevo && previa.poster === posterNuevo) return;
    mapa[k] = { titulo: tituloNuevo, poster: posterNuevo };
    const claves = Object.keys(mapa);
    if (claves.length > 300) {
      const limpio2 = {};
      for (const c of claves.slice(-300)) limpio2[c] = mapa[c];
      kino.storage.set('ajTitulos', limpio2);
    } else {
      kino.storage.set('ajTitulos', mapa);
    }
  } catch (eTT10) {}
}
function siguesPantalla(fuenteFiltro) {
  /* el riel: lo anotado, lo más fresco primero, con título (el de la
   * ficha, o vestido del slug) y su marca de episodio en el chip. */
  try {
    let mapa = null;
    try { mapa = kino.storage.get('ajSigue'); } catch (eSg3) {}
    if (!mapa || typeof mapa !== 'object') return [];
    let titulos = null;
    try { const t = kino.storage.get('ajTitulos'); titulos = t && typeof t === 'object' ? t : {}; } catch (eTt11) {}
    return Object.keys(mapa).map(k => mapa[k])
      .filter(function (s) { return s && FUENTES[s.fuente] && s.slug && (!fuenteFiltro || s.fuente === fuenteFiltro); })
      .sort(function (a, b) { return (b.t || 0) - (a.t || 0); })
      .slice(0, 8)
      .map(function (s) {
        const k = sigueLlave(s.fuente, s.slug);
        const meta = titulos && titulos[k] ? titulos[k] : {};
        const item = {
          id: 'sig-' + k,
          ref: s.fuente + ':' + s.slug,
          kind: 'series',
          title: String(meta.titulo || slugATitulo(s.slug)).slice(0, 120),
          badges: ['EP ' + s.ep]
        };
        if (meta.poster) item.poster = meta.poster;
        return item;
      });
  } catch (eSg4) {}
  return [];
}
function formaFilaSana(fila) {
  if (!fila || typeof fila !== 'object') return false;
  if (typeof fila.id !== 'string' || !fila.id) return false;
  if (typeof fila.title !== 'string' || !fila.title) return false;
  if (!Array.isArray(fila.items) || !fila.items.length) return false;
  for (const it of fila.items) {
    if (!it || typeof it !== 'object') return false;
    if (typeof it.id !== 'string' || !it.id) return false;
    if (typeof it.ref !== 'string' || !it.ref) return false;
    if (typeof it.title !== 'string' || !it.title) return false;
  }
  return true;
}
function formaDePantalla(g) {
  if (!g || typeof g !== 'object' || !g.datos || typeof g.datos !== 'object') return null;
  const d = g.datos;
  if (!Array.isArray(d.filas) || !d.filas.length || !d.filas.every(formaFilaSana)) return null;
  if (!Array.isArray(d.heroes)) return null;
  for (const h of d.heroes) {
    if (!h || typeof h !== 'object') return null;
    if (typeof h.id !== 'string' || !h.id) return null;
    if (typeof h.ref !== 'string' || !h.ref) return null;
    if (typeof h.title !== 'string' || !h.title) return null;
    if (typeof h.texto !== 'string') return null;
  }
  if (d.ausentes !== undefined && !Array.isArray(d.ausentes)) return null;
  if (d.sigues !== undefined && !Array.isArray(d.sigues)) return null;
  if (d.ola2 !== undefined && !Array.isArray(d.ola2)) return null;
  return g;
}
function viviendasDe(clave) {
  try { const v = kino.storage.get(clave); return v && typeof v === 'object' ? v : {}; } catch (eV) { return {}; }
}
function bodegaMadre(clave, fkey, hayMadre) {
  /* v0.6.99: herencia de la bodega de la versión que guardó última. */
  if (hayMadre) return null;
  const madre = viviendasDe('ajViviendas')[fkey];
  if (!madre || madre === VERSION) return null;
  let g = null;
  try { g = formaDePantalla(kino.storage.get('ajPantalla:' + madre + ':' + fkey)); } catch (eM) { g = null; }
  if (g) log('pantalla «' + fkey + '» hereda la bodega de la ' + madre + ' (misma forma): sin peaje');
  return g;
}
function bodegaGuardada(fkey, datos, vida) {
  try {
    const entrada = { t: Date.now(), datos: datos, vida: vida, llave: VERSION };
    kino.storage.set('ajPantalla:' + VERSION + ':' + fkey, entrada);
    /* v0.6.99: el índice de viviendas confiesa qué versión guardó
     * última cada pantalla (la llave del puente entre versiones). */
    const hv = viviendasDe('ajViviendas');
    if (hv[fkey] !== VERSION) { hv[fkey] = VERSION; try { kino.storage.set('ajViviendas', hv); } catch (eV3) {} }
  } catch (eS3) {}
}
/* v0.9.0 «LA CAMPANA PARA TODOS»: la campana de ticitos del reloj,
 * extraída para que home() y search() la corran también (la pantalla
 * «Todas» la usaba sola desde la 0.6.98). Sin sleep (un Kino que no
 * la traiga) no hay campana: el viejo camino, esperar a todas. */
/* v0.9.28 «MODO TV»: la guía de Kino lo pide así — kino.device es
 * 'tv' o 'phone' (undefined en un Kino viejo: cualquier cosa que no
 * sea 'tv' es teléfono). Una TV box tiene menos red y menos músculo:
 * primera ola más chica, menos tarjetas por riel y avisos que hablan
 * de mando. */
function esTv() {
  try { return !!(kino && kino.device === 'tv'); } catch (eT) { return false; }
}

function campanaReloj(ms) {
  if (!(kino && typeof kino.sleep === 'function')) return null;
  return (async () => {
    const tic = 2000;
    for (let t = 0; t < ms; t += tic) { await kino.sleep(tic); }
  })();
}

async function cargarPantalla(fuente, saltarCache) {
  /* v0.6.31 «El galerista»: la portada se guarda 10 minutos en
   * kino.storage — el Inicio repetido no gasta peticiones ni
   * espera (y si una fuente tarda, la caché la salva).
   * v0.6.98 «EL RELOJ DE LA JORNADA»: saltarCache=true re-arma sin
   * mirar la bodega (el botón «Traer las que faltan»); el retrato
   * incompleto (con ausentes) se guarda con tope corto de 3 min
   * (vida) para que la próxima apertura sea instantánea sin
   * congelar el retrato: el completo manda y lo pisa el primero
   * que llegue entero. */
  if (!saltarCache) try {
    /* v0.6.71: la llave de caché lleva la versión — al actualizar el
     * plugin el Inicio se rearma de una, sin servir la pantalla vieja.
     * v0.6.99: la versión YA NO INVALIDA SOLA: si la llave actual está
     * vacía, se hereda la bodega de la versión anterior (ajViviendas)
     * y solo entra si pasa la revisión de forma (la forma manda). */
    const fkey = fuente || 'todas';
    const revisada = formaDePantalla(kino.storage.get('ajPantalla:' + VERSION + ':' + fkey));
    const g = revisada || bodegaMadre('ajViviendas', fkey, !!revisada);
    if (g && Array.isArray(g.datos.filas) && g.datos.filas.length && Date.now() - (g.t || 0) < (g.vida || 600000)) {
      if (g.llave !== VERSION) {
        /* v0.6.99: la heredada migra a la llave de la versión actual y
         * el índice de viviendas apunta a la nueva casa de una vez. */
        try {
          kino.storage.set('ajPantalla:' + VERSION + ':' + fkey, { t: g.t, datos: g.datos, vida: g.vida, llave: VERSION });
          const hv2 = viviendasDe('ajViviendas');
          if (hv2[fkey] !== VERSION) { hv2[fkey] = VERSION; try { kino.storage.set('ajViviendas', hv2); } catch (eV5) {} }
        } catch (eM3) {}
      }
      log('pantalla «' + fkey + '» servida de caché (' + g.datos.filas.length + ' filas)');
      /* v0.9.46: la bodega vieja no traía lista de destacados — se
       * remienda al vuelo para que el héroe exista SIEMPRE, venga de
       * donde venga la pantalla. */
      if (!Array.isArray(g.datos.heroes) || !g.datos.heroes.length) {
        try { g.datos.heroes = await heroesDeAv1(4); }
        catch (eH) { g.datos.heroes = []; }
      }
      return g.datos;
    }
  } catch (eS) {}
  let filas = [];
  let ausentes = [];
  if (fuente === 'todas') {
    /* v0.9.28 «LA PANTALLA POR OLAS»: la 0.9.27 curó el home de Kino
     * pero esta pantalla (la que más se abre) seguía preguntando a las
     * 14 fuentes a la vez: 31 peticiones peleando por 6 sillas. Ahora
     * igual que el home: la PRIMERA ola (5 fuentes de confianza, 3 en
     * TV) es la única que se espera con campana de 8 s; la SEGUNDA
     * duerme 9 s (la pantalla ya respondió) y su cosecha suma a la
     * bodega con pantallaSumaOla — la próxima apertura nace más llena.
     * v0.6.98: las que no llegaron a la primera ola quedan en
     * ausentes (el botón las re-arma). SIN sleep: el viejo camino,
     * esperar a todas, INTACTO (sin ola 2 ni campana). */
    const fuentes = Object.values(FUENTES);
    const PRIMERA_OLA_P = esTv() ? ['av1', 'mc', 'lat'] : ['av1', 'mc', 'lat', 'ayt', 'eas'];
    const primera = fuentes.filter((f) => PRIMERA_OLA_P.indexOf(f.id) >= 0);
    const segunda = fuentes.filter((f) => PRIMERA_OLA_P.indexOf(f.id) < 0);
    const campana = campanaReloj(8000);
    const oficios = await Promise.all(primera.map(async (f) => {
      /* v0.9.15: el rechazo de una portada que la campana abandonó no
       * queda huérfano: se le cuelga el catch desde el inicio (el banco
       * lo sentenció: BeatZ rechazó tras el corte y el rechazo suelto
       * tumbó la llamada entera). */
      const oficio = f.portada(true).catch(function (eP) {
        log('portada de ' + f.id + ' falló', (eP && eP.message) || String(eP));
        return null;
      });
      try {
        let taras = false;
        let rta;
        if (campana) rta = await Promise.race([oficio, campana.then(() => { taras = true; return null; })]);
        else rta = await oficio;
        return { filas: Array.isArray(rta) ? rta : null, taras: taras };
      } catch (e) {
        log('portada de ' + f.id + ' falló', (e && e.message) || String(e));
        return { filas: null, taras: false };
      }
    }));
    for (let i = 0; i < primera.length; i++) {
      const f = primera[i];
      const rta = oficios[i] && oficios[i].filas;
      if (!rta) { ausentes.push(oficios[i] && oficios[i].taras ? f.id + ' (lenta)' : f.id); continue; }
      for (const fila of rta) {
        const nucleo = NUCLEO_TODAS[f.id];
        if (nucleo && nucleo.indexOf(fila.id) < 0) continue;
        filas.push({
          id: fila.id,
          title: sinSufijoFuente(fila.title, f.etiqueta),
          ref: fila.ref || null,
          fuente: f.id,
          items: fila.items || []
        });
      }
    }
    /* LA SEGUNDA OLA NO SE ESPERA: duerme 9 s y pregunta a las demás;
     * cada cosecha suma a la bodega (colgadero de catch: ningún
     * rechazo queda huérfano). Sin sleep no hay ola 2. */
    var pantallaOla2 = campana ? segunda.map((f) => f.id) : [];
    if (campana) (async () => {
      try { await kino.sleep(9000); } catch (eS2) {}
      for (const f of segunda) {
        f.portada(true).then((rta) => {
          if (rta && rta.length) pantallaSumaOla('todas', f.id, rta, f);
        }).catch((eP) => { log('ola 2 de pantalla falló en ' + f.id, (eP && eP.message) || String(eP)); });
      }
    })().catch(() => {});
    if (ausentes.length) log('pantalla «todas» con reloj: no llegaron ' + ausentes.join(', '));
    if (pantallaOla2.length) log('pantalla «todas»: la ola 2 trae ' + pantallaOla2.join(', '));
    if (!filas.length) {
      /* v0.9.49 «EL DIQUE»: en «todas» pasa igual — si el tope de
       * Kino está activo, el mensaje culpa a la red y miente. */
      const dique = topeActivo();
      throw kino.error('unavailable', 'ninguna fuente armó la portada', {
        userMessage: dique
          ? TOPE_MSJ
          : 'Ninguna fuente respondió. Revisa tu conexión o inténtalo en un rato.'
      });
    }
  } else {
    const f = FUENTES[fuente];
    if (!f) return { filas: [], hero: null, heroes: [] };
    /* v0.6.89: la pantalla que ARRANCA y la que QUEDA VACÍA se nombran —
     * una fuente muerta ya no desaparece del Registro. */
    log('pantalla «' + fuente + '» pidiendo al sitio…');
    filas = await f.portada();
    if (!Array.isArray(filas) || !filas.length) {
      /* v0.9.49 «EL DIQUE»: si el vacío nace del TOPE de Kino, la
       * pantalla no puede decir «esta fuente no trajo nada» — la
       * fuente quizá está perfecta y lo saturado es el contador.
       * Se nombra al tope en el Registro y se lanza 'unavailable'
       * con mensaje honesto: el botón Reintentar sigue ahí. */
      const dique = topeActivo();
      log('pantalla «' + fuente + '» queda VACÍA: la portada de ' + f.id + ' no trajo filas' + (dique ? ' (tope de Kino activo)' : ''));
      if (dique) {
        throw kino.error('unavailable', 'tope de Kino activo', {
          userMessage: TOPE_MSJ
        });
      }
      return { filas: [], hero: null, heroes: [] };
    }
    for (const fila of filas) {
      fila.title = sinSufijoFuente(fila.title, f.etiqueta);
      fila.fuente = f.id;
    }
  }
  /* v0.6.97 «EL CARRUSEL DE LA VITRINA»: hasta 4 destacados con UNA
   * lectura (datosDe despensa); el primero queda de hero como siempre
   * y la lista completa viaja en el estado para el carrusel. */
  /* v0.9.46 «EL HÉROE SIEMPRE»: los destacados de AnimeAV1 se arman
   * para TODA fuente (la 0.9.45 los encerraba en «Todas»/«av1» y la
   * vitrina de NekoStream nacía pelada). */
  let heroes = [];
  try { heroes = await heroesDeAv1(4); }
  catch (eH) { heroes = []; log('los destacados fallaron', (eH && eH.message) || String(eH)); }
  const hero = heroes[0] || null;
  /* v0.6.55: el tope sube — se arma con 16/12/8/6/4 tarjetas por riel
   * y se queda con la PRIMERA versión que quepa bajo 55 KB (pasarse del
   * tope de 64 KB deja el Inicio en blanco). Con muchas filas el
   * presupuesto manda y degrada solo, igual que siempre. */
  const siguesPara = siguesPantalla(fuente === 'todas' ? null : fuente);
  let datos = null;
  const anchos = esTv() ? [12, 8, 6, 4] : [16, 12, 8, 6, 4];
  for (let ia = 0; ia < anchos.length; ia++) {
    const porRiel = anchos[ia];
    const fuera = [];
    for (const fila of filas) {
      const idioma = idiomaDeFila(fila.id, fila.fuente);
      const items = (fila.items || []).slice(0, porRiel).map(compactarItem);
      for (const it of items) {
        if (idioma) it.badges = [idioma].concat((it.badges || []).filter(function (b) { return b !== idioma; })).slice(0, 2);
      }
      /* v0.8.0 «NUEVO A LA VISTA»: la cabeza de las filas frescas
       * viaja con su chip. El badge entra SOLO si hay sitio (el
       * contrato permite 3 por tarjeta; aquí viajan 2: idioma o EP
       * manda primero). Sin fila fresca, nada. */
      if (FRESCA_RE.test(fila.id)) {
        for (let ni = 0; ni < NUEVO_TOPE; ni++) {
          const itN = items[ni];
          if (itN && (!itN.badges || itN.badges.length < 2)) itN.badges = ['NUEVO'].concat(itN.badges || []).slice(0, 2);
        }
      }
      if (!items.length) continue;
      fuera.push({ id: fila.id, title: tituloContado(fila.title, items.length), ref: fila.ref || null, fuente: fila.fuente || '', items: items });
    }
    datos = { filas: fuera, hero: hero, heroes: heroes, ausentes: ausentes, sigues: siguesPara };
    if (Array.isArray(pantallaOla2) && pantallaOla2.length) datos.ola2 = pantallaOla2;
    let peso = 0;
    try { peso = JSON.stringify(datos).length; } catch (eJ) { peso = 0; }
    if (peso <= 55000) break;
  }
  let pesoFin = 0;
  try { pesoFin = JSON.stringify(datos).length; } catch (eJ2) { pesoFin = 0; }
  if (datos && pesoFin > 0 && pesoFin <= 45000) {
    /* v0.6.98: el retrato incompleto también entra a bodega, con tope
     * corto de 3 min (vida): sirve instantáneo pero vuelta a intentar;
     * el completo guarda 10 min como siempre (la 0.6.31). */
    try { bodegaGuardada(fuente || 'todas', datos, ausentes.length ? 180000 : 600000); } catch (eS3) {}
  }
  log('pantalla «' + (fuente || 'todas') + '» armada: ' + ((datos && datos.filas) ? datos.filas.length : 0) + ' filas, ' + (Math.round(pesoFin / 102.4) / 10) + ' KB de estado');
  return datos;
}

function esqueletoRiel() {
  const tarjetas = [];
  for (let i = 0; i < 4; i++) tarjetas.push({ type: 'Skeleton', shape: 'card', width: 96, height: 160 });
  return {
    type: 'Column', gap: 12, children: [
      { type: 'Skeleton', shape: 'line', width: 160, height: 24 },
      { type: 'Row', gap: 12, children: tarjetas }
    ]
  };
}

/* v0.9.21 «LAS NOTICIAS DE LA CASA»: la pestaña Noticias pide la puerta de
 * protocolo «noticias» del hermano AniFeed (repo Susejing/kino-anifeed,
 * declarada en consumes). Sin AniFeed instalado, la pestaña ofrece el
 * botón de instalación (go.installPlugin). Devuelve SOLO el parche del
 * estado: { noticias, noticiasError }. */
async function traerNoticias() {
  try {
    if (typeof kino.plugins !== 'object' || !kino.plugins || typeof kino.plugins.call !== 'function') {
      return { noticias: [], noticiasError: 'provider_missing' };
    }
    const r = await kino.plugins.call('anifeed', 'list', {});
    const lista = Array.isArray(r) ? r : (r && Array.isArray(r.items) ? r.items : null);
    if (!lista) return { noticias: [], noticiasError: 'bad_output' };
    return { noticias: lista.slice(0, 12), noticiasError: false };
  } catch (e) {
    return { noticias: [], noticiasError: (e && e.code) || 'provider_failed' };
  }
}

/* Pinta la pestaña Noticias. Cada noticia es una tarjeta: título, fecha,
 * imagen si trae, resumen recortado (el artículo completo vive en el
 * enlace, que Kino abre con su aviso) y «toca para leer». */
function cuerpoNoticias(state, cuerpo) {
  if (state.noticiasError) {
    if (state.noticiasError === 'provider_missing') {
      cuerpo.push({ type: 'emptyState', title: 'Falta el hermano AniFeed', text: 'Las noticias vienen del plugin AniFeed (Susejing/kino-anifeed). Instálalo y esta pestaña cobra vida.', icon: 'language' });
      cuerpo.push({ type: 'Button', labelText: 'Instalar AniFeed', onPressed: 'instalarAnifeed', alignSelf: 'center' });
    } else {
      cuerpo.push({ type: 'emptyState', title: 'Noticias no disponibles', text: 'AniFeed no respondió (aviso ' + String(state.noticiasError) + '). Revisa tu conexión y vuelve a probar.', icon: 'warning' });
      cuerpo.push({ type: 'Button', labelText: 'Reintentar', onPressed: 'recargarNoticias', alignSelf: 'center' });
    }
    return;
  }
  const lista = Array.isArray(state.noticias) ? state.noticias : null;
  if (!lista) {
    cuerpo.push({ type: 'Text', text: 'Noticias de anime', textEn: 'Anime news', style: 'h3' });
    cuerpo.push({ type: 'Text', text: 'De MyAnimeList, traducidas al español por AniFeed.', textEn: 'From MyAnimeList, translated to Spanish by AniFeed.', style: 'caption' });
    cuerpo.push({ type: 'Skeleton', shape: 'block', height: 140 });
    cuerpo.push({ type: 'Skeleton', shape: 'block', height: 140 });
    return;
  }
  if (!lista.length) {
    cuerpo.push({ type: 'emptyState', title: 'Sin noticias por ahora', text: 'AniFeed no trajo novedades en este momento. Vuelve más tarde.', icon: 'language' });
    cuerpo.push({ type: 'Button', labelText: 'Reintentar', onPressed: 'recargarNoticias', alignSelf: 'center' });
    return;
  }
  cuerpo.push({ type: 'Text', text: 'Noticias de anime', textEn: 'Anime news', style: 'h3' });
  for (let i = 0; i < lista.length; i++) {
    const n = lista[i] || {};
    const titulo = String(n.title || 'Sin título');
    const textoCompleto = String(n.texto || '');
    const texto = textoCompleto.length > 320 ? textoCompleto.slice(0, 320) + '…' : textoCompleto;
    const card = {
      type: 'Card', variant: 'outlined',
      onTap: { event: 'abrirNoticia', arg: String(n.enlace || '') },
      children: [
        { type: 'Text', text: titulo, style: 'h3' },
        { type: 'Text', text: (n.fecha ? String(n.fecha) + ' · ' : '') + 'MyAnimeList', style: 'caption' }
      ]
    };
    if (n.imagen && String(n.imagen).indexOf('https://') === 0) card.children.push({ type: 'Image', url: String(n.imagen), aspect: '16:9' });
    if (texto) card.children.push({ type: 'Text', text: texto });
    if (n.enlace) card.children.push({ type: 'Text', text: esTv() ? 'Pulsa OK en la tarjeta para leerla en el navegador ↗' : 'Toca la tarjeta para leerla en el navegador ↗', textEn: esTv() ? 'Press OK on the card to read it in the browser ↗' : 'Tap the card to read it in the browser ↗', style: 'caption' });
    cuerpo.push(card);
  }
  cuerpo.push({ type: 'Text', text: 'Noticias por AniFeed · MyAnimeList News', textEn: 'News by AniFeed · MyAnimeList News', style: 'caption' });
}

/* v0.9.23 «EL CALENDARIO EN CASA»: la pestaña Emisión pide la puerta
 * «emision» de AniFeed (llamada «dia»): qué se emite cada día local y a
 * qué hora, según AniList. Solo lectura: título, episodio, hora y portada. */
async function traerEmision(dia) {
  try {
    if (typeof kino.plugins !== 'object' || !kino.plugins || typeof kino.plugins.call !== 'function') {
      return { emisionDatos: [], emisionError: 'provider_missing' };
    }
    const r = await kino.plugins.call('anifeedCal', 'dia', { dia: dia });
    const lista = Array.isArray(r) ? r : (r && Array.isArray(r.items) ? r.items : null);
    if (!lista) return { emisionDatos: [], emisionError: 'bad_output' };
    return { emisionDatos: lista.slice(0, 24), emisionError: false };
  } catch (e) {
    return { emisionDatos: [], emisionError: (e && e.code) || 'provider_failed' };
  }
}

function cuerpoEmision(state, cuerpo) {
  const dia = Math.max(0, Math.min(6, Math.floor(Number(state.emisionDia) || 0)));
  const NOMBRES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const CORTOS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const base = new Date();
  const diaFecha = new Date(base.getTime() + dia * 86400000);
  cuerpo.push({ type: 'Text', text: 'Emisión de anime', textEn: 'Anime schedule', style: 'h3' });
  cuerpo.push({ type: 'Text', text: 'Qué se emite cada día y a qué hora, por AniFeed (AniList).', textEn: 'What airs each day and when, by AniFeed (AniList).', style: 'caption' });
  /* Selector tipo calendario: una fila de tarjetas de día (Hoy 4, Sáb 5, …),
   * hoy resaltado, como en las apps de anime de referencia. */
  const dias = [];
  for (let i = 0; i < 7; i++) {
    const f = new Date(base.getTime() + i * 86400000);
    dias.push({
      type: 'Card', variant: 'outlined', selected: i === dia,
      onTap: { event: 'emisionDia', arg: String(i) },
      flex: 1, padding: 10,
      children: [{
        type: 'Column', gap: 2, crossAxisAlignment: 'center',
        children: [
          { type: 'Text', text: i === 0 ? 'Hoy' : CORTOS[f.getDay()], textEn: i === 0 ? 'Today' : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][f.getDay()], style: 'caption' },
          { type: 'Text', text: String(f.getDate()) }
        ]
      }]
    });
  }
  cuerpo.push({ type: 'Row', gap: 4, children: dias });
  /* Encabezado del día: «Viernes 4 de diciembre» y, a la derecha, cuántas emisiones trae. */
  const nombreDia = NOMBRES[diaFecha.getDay()].charAt(0).toUpperCase() + NOMBRES[diaFecha.getDay()].slice(1);
  const encabezadoDia = { type: 'Row', mainAxisAlignment: 'spaceBetween', crossAxisAlignment: 'center', children: [
    { type: 'Text', text: nombreDia + ' ' + diaFecha.getDate() + ' de ' + MESES[diaFecha.getMonth()] }
  ] };
  if (Array.isArray(state.emisionDatos)) {
    encabezadoDia.children.push({ type: 'Text', text: state.emisionDatos.length + (state.emisionDatos.length === 1 ? ' emisión' : ' emisiones'), style: 'caption' });
  }
  cuerpo.push(encabezadoDia);
  if (state.emisionError) {
    if (state.emisionError === 'provider_missing') {
      cuerpo.push({ type: 'emptyState', title: 'Falta el hermano AniFeed', text: 'El calendario de emisión viene del plugin AniFeed (Susejing/kino-anifeed). Instálalo y esta pestaña cobra vida.', icon: 'calendar' });
      cuerpo.push({ type: 'Button', labelText: 'Instalar AniFeed', onPressed: 'instalarAnifeed', alignSelf: 'center' });
    } else if (state.emisionError === 'not_declared') {
      /* El AniFeed instalado es viejo: la puerta «emision» nació en la
       * 0.4.0 y ese aviso casi siempre es eso, no la conexión. */
      cuerpo.push({ type: 'emptyState', title: 'AniFeed necesita actualización', text: 'El calendario es nuevo: el AniFeed instalado (Susejing/kino-anifeed) no lo trae todavía. Actualízalo a la 0.4.0 o más y toca Reintentar.', icon: 'calendar' });
      cuerpo.push({ type: 'Button', labelText: 'Reintentar', onPressed: 'recargarEmision', alignSelf: 'center' });
    } else {
      cuerpo.push({ type: 'emptyState', title: 'Emisión no disponible', text: 'AniFeed no respondió (aviso ' + String(state.emisionError) + '). Revisa tu conexión y vuelve a probar.', icon: 'warning' });
      cuerpo.push({ type: 'Button', labelText: 'Reintentar', onPressed: 'recargarEmision', alignSelf: 'center' });
    }
    return;
  }
  if (!Array.isArray(state.emisionDatos)) {
    cuerpo.push({ type: 'Skeleton', shape: 'block', height: 120 });
    cuerpo.push({ type: 'Skeleton', shape: 'block', height: 120 });
    return;
  }
  if (!state.emisionDatos.length) {
    cuerpo.push({ type: 'emptyState', title: 'Sin emisiones ese día', text: 'AniList no reporta estrenos para este día. Prueba con otro día de la barra.', icon: 'calendar' });
    return;
  }
  for (const it of state.emisionDatos) {
    const n = it || {};
    const linea = (n.episodio ? String(n.episodio) + ' · ' : '') + '🕒 ' + String(n.hora || '--:--');
    const fila = { type: 'Row', crossAxisAlignment: 'start', gap: 12, children: [
      { type: 'Column', gap: 4, children: [
        { type: 'Text', text: String(n.title || 'Sin título'), style: 'h3' },
        { type: 'Text', text: linea }
      ] }
    ] };
    if (n.imagen && String(n.imagen).indexOf('https://') === 0) fila.children.unshift({ type: 'Image', url: String(n.imagen), aspect: '2:3', width: 96 });
    cuerpo.push({ type: 'Card', variant: 'outlined', children: [fila] });
  }
  cuerpo.push({ type: 'Text', text: 'Horarios por AniFeed · AniList', textEn: 'Schedule by AniFeed · AniList', style: 'caption' });
}

/* v0.9.45 «LA CARA NUEVA DE LA VITRINA»: el kit de pintura del
 * Inicio nuevo — tres piezas del patrón TeleLatino adaptadas a los
 * datos de la casa (nada de red aquí: todo sale del estado que ya
 * viaja). */
const AJ_ESCALA = [16, 24, 32, 40, 48, 64, 80, 96, 120, 160, 200, 240, 320, 400, 480, 560, 640];
function ajFit(n) {
  const v = AJ_ESCALA.find(function (s) { return s >= n; });
  return v || 640;
}

function headingAj(es, en) {
  return { type: 'Text', text: es, textEn: en, style: 'h4', bold: true };
}

/* EL MOSAICO DE LA EXPLORA: con catálogo de géneros (av1/lat/az) un
 * GridView de 2 columnas con «Todos» primero (fichas por roles de
 * color, la activa realzada; el toque es generoChip con su ref en
 * el arg — el evento ya sabía leer el value de los chips y ahora
 * también el arg de una ficha). En «Todas» la cinta de fuentes:
 * cada ficha con el póster de su primera tarjeta de fondo y velo
 * surface 0.6 (sin arte, ficha de color), el toque el evento
 * «fuente» de toda la vida. Sin filas no hay mosaico (el esqueleto
 * manda). */
function mosaicoExplora(state, filas) {
  if (!Array.isArray(filas) || !filas.length) return [];
  const fuente = fuenteDePantalla(state);
  const salida = [];
  /* v0.9.46: donde haya géneros va el mosaico (en cualquier fuente,
   * no solo «Todas»)… */
  const generos = generosDeFuente(fuente);
  if (generos.length) {
    const ROLES = ['primaryContainer', 'surfaceVariant'];
    const ficha = function (ref, label, activa, i) {
      return {
        type: 'Card', key: 'gen-' + (ref || 'todos'), flush: true, radius: 'large',
        background: ROLES[i % 2], selected: activa,
        onTap: { event: 'generoChip', arg: ref },
        children: [{
          type: 'Column', height: 96, mainAxisAlignment: 'center', crossAxisAlignment: 'center',
          padding: { x: 8, y: 4 },
          children: [{ type: 'Text', text: label, textEn: label, style: 'h5', bold: true, textAlign: 'center', maxLines: 2 }]
        }]
      };
    };
    const sel = String(state.genero || '');
    const fichas = [ficha('', 'Todos', !sel, 0)].concat(
      generos.slice(0, 8).map(function (g, i) { return ficha(g.ref, g.label, sel === g.ref, i + 1); })
    );
    salida.push(headingAj('Explora por género', 'Explore by genre'));
    salida.push({ type: 'GridView', key: 'mosaicoGeneros', columns: 2, gap: 8, children: fichas });
  }
  /* v0.9.46 «LA CINTA SIEMPRE»: …y la cinta de fuentes viaja en
   * TODA fuente (la 0.9.45 la encerraba en «Todas» y una pantalla
   * sin géneros quedaba pelada). El arte sale del propio estado — el
   * póster de la primera tarjeta que cada fuente aportó; las que no
   * pusieron nada van con su etiqueta sola. */
  const primera = {};
  for (const fila of filas) {
    const fid = fila.fuente || '';
    if (primera[fid] === undefined) primera[fid] = (fila.items && fila.items[0]) || null;
  }
  const etiqueta = function (nombre) {
    return { type: 'Text', text: nombre, textEn: nombre, style: 'h5', bold: true, maxLines: 2 };
  };
  const fichas2 = FUENTES_PANTALLA.map(function (x) {
    const p = primera[x.id];
    const poster = p && typeof p.poster === 'string' && p.poster ? p.poster : '';
    const hijos = poster
      ? [
          { type: 'Image', url: poster, fit: 'cover', alt: x.nombre, altEn: x.nombre, positioned: { left: 0, top: 0, right: 0, bottom: 0 } },
          { type: 'Column', background: 'surface', opacity: 0.6, children: [], positioned: { left: 0, top: 0, right: 0, bottom: 0 } },
          Object.assign(etiqueta(x.nombre), { positioned: { left: 12, right: 12, bottom: 10 } })
        ]
      : [{
          type: 'Column', height: 96, mainAxisAlignment: 'center', crossAxisAlignment: 'center', padding: { x: 8 },
          children: [etiqueta(x.nombre)]
        }];
    return {
      type: 'Card', key: 'fuente-' + x.id, flush: true, radius: 'large', width: 160,
      background: x.id === fuente ? 'primaryContainer' : 'surfaceVariant',
      selected: x.id === fuente,
      onTap: { event: 'fuente', arg: x.id },
      children: [{ type: 'Stack', height: 96, children: hijos }]
    };
  });
  salida.push(headingAj('Explora las fuentes', 'Explore the sources'));
  salida.push({ type: 'SingleChildScrollView', key: 'cintaFuentes', direction: 'horizontal', gap: 8, children: fichas2 });
  return salida;
}

/* EL TOP 10 DE LA CASA: el riel más surtido sube al podio — número
 * gigante (style hero, muted) asomado tras el póster 2:3 corrido
 * 32 dp, el patrón del Top 10 de TeleLatino. Devuelve la fila que
 * prestó las tarjetas (para que NO se repita abajo) y el nodo; sin
 * 3+ tarjetas con arte http no hay podio. */
function filaTop10(state, filas) {
  if (!Array.isArray(filas) || !filas.length) return null;
  if (String(state.genero || '')) return null;
  let filaTop = null;
  for (const fila of filas) {
    const items = Array.isArray(fila.items) ? fila.items : [];
    if (items.length >= 3 && (!filaTop || items.length > (filaTop.items || []).length)) filaTop = fila;
  }
  if (!filaTop) return null;
  const conArte = (filaTop.items || []).filter(function (it) {
    return it && ((typeof it.poster === 'string' && it.poster) || (typeof it.backdrop === 'string' && it.backdrop));
  }).slice(0, 10);
  if (conArte.length < 3) return null;
  const fuenteF = fuenteValida(state.fuente) || 'todas';
  const titulo = fuenteF === 'todas' ? 'Top 10 en AniJing' : 'Top 10 en ' + ((FUENTES[fuenteF] && FUENTES[fuenteF].etiqueta) || 'AniJing');
  const h = esTv() ? 200 : 160;
  const shift = 32;
  const celdas = conArte.map(function (it, i) {
    return {
      type: 'Stack', key: 'top-' + i,
      width: ajFit(shift + Math.round((h * 2) / 3)), height: h,
      onTap: { go: { title: {
        ref: String(it.ref || ''),
        kind: it.kind === 'movie' ? 'movie' : 'series',
        id: String(it.id || it.ref || ''),
        title: String(it.title || '')
      } } },
      children: [
        { type: 'Text', text: String(i + 1), textEn: String(i + 1), style: 'hero', bold: true, color: 'muted', positioned: { left: 0, bottom: 0 } },
        { type: 'Image', url: (typeof it.poster === 'string' && it.poster) ? it.poster : it.backdrop, aspect: '2:3', fit: 'cover', height: h, radius: 'medium', alt: String(it.title || ''), altEn: String(it.title || ''), positioned: { left: shift, top: 0 } }
      ]
    };
  });
  return {
    fila: filaTop,
    nodo: [
      headingAj(titulo, titulo),
      { type: 'SingleChildScrollView', key: 'top10', direction: 'horizontal', gap: 12, children: celdas }
    ]
  };
}

/* v0.9.46 «EL CARTEL DE VERDAD»: LOS MUNDOS DE LA TABBAR. Anime =
 * el catálogo completo de AnimeAV1 ('av1-catalogo'), Donghua = la
 * lista de MundoDonghua ('md-todas'); el grid nativo pagina con
 * onEndReached «mundoMas» y NO viaja dentro de un scroll (el
 * patrón gridPage de TeleLatino: un titleGrid que pagina dentro de
 * un SingleChildScrollView Kino lo dibuja plano y el D-pad nunca
 * pide más). El compactador SLIM deja cada tarjeta en ~100 B
 * (solo id/ref/kind/title/poster/año): página de 40, tope de 120
 * en el estado por el presupuesto de 55 KB. */
const MUNDOS = {
  anime: { fuente: 'av1', ref: 'av1-catalogo', titulo: 'Anime' },
  donghua: { fuente: 'md', ref: 'md-todas', titulo: 'Donghua' }
};

function compactarMundo(it) {
  const x = it || {};
  const o = {
    id: String(x.id || x.ref || ''),
    ref: String(x.ref || ''),
    kind: x.kind === 'movie' ? 'movie' : 'series',
    title: String(x.title || '').slice(0, 120)
  };
  if (typeof x.poster === 'string' && x.poster) o.poster = x.poster;
  if (typeof x.year === 'string' && /^\d{4}$/.test(x.year)) o.year = x.year;
  return o;
}

/* Carga (o suma) una página del mundo. pagina 1 reemplaza, pagina>1
 * appendo; el fallo es honesto: mundoError pinta su MaterialBanner
 * con Reintentar y el estado NO pierde lo ya cargado. */
async function cargarMundo(state, m, pagina) {
  const def = MUNDOS[m];
  const pag = Math.max(1, Math.floor(Number(pagina) || 1));
  if (!def) return { state: Object.assign({}, state, { mundo: m, mundoCargando: false }) };
  const f = FUENTES[def.fuente];
  if (!f || typeof f.hoja !== 'function') {
    return { state: Object.assign({}, state, { mundo: m, mundoDe: m, mundoItems: [], mundoNext: null, mundoCargando: false, mundoError: 'esta fuente no sabe servir este catálogo' }) };
  }
  const previos = pag > 1 && state.mundoDe === m && Array.isArray(state.mundoItems) ? state.mundoItems : [];
  try {
    const hoja = await f.hoja(def.ref, String(pag));
    const items = (hoja && Array.isArray(hoja.items) ? hoja.items : []).slice(0, 40).map(compactarMundo);
    const juntos = previos.concat(items).slice(0, 120);
    const next = hoja && hoja.next && items.length && juntos.length < 120 ? String(hoja.next) : null;
    log('mundo «' + m + '» página ' + pag + ': ' + items.length + ' tarjetas (' + juntos.length + ' en pantalla)');
    return {
      state: Object.assign({}, state, {
        mundo: m, mundoDe: m,
        mundoItems: juntos, mundoNext: next,
        mundoCargando: false, mundoError: false
      })
    };
  } catch (e) {
    log('mundo «' + m + '» falló', (e && e.message) || String(e));
    return {
      state: Object.assign({}, state, {
        mundo: m, mundoDe: m,
        mundoItems: previos, mundoNext: null,
        mundoCargando: false, mundoError: (e && e.userMessage) || 'El catálogo no respondió. Revisa tu conexión.'
      })
    };
  }
}

/* El cuerpo de un mundo (anime/donghua): SIN scroll alrededor — el
 * titleGrid flex 1 llena el resto y pagina solo. */
function cuerpoMundo(state, m) {
  const def = MUNDOS[m] || { titulo: 'Catálogo' };
  const cargados = state.mundoDe === m && Array.isArray(state.mundoItems) ? state.mundoItems : null;
  const nodos = [];
  if (state.mundoDe === m && state.mundoError) {
    nodos.push({ type: 'MaterialBanner', text: String(state.mundoError), textEn: String(state.mundoError), action: { label: 'Reintentar', labelEn: 'Retry', onTap: 'mundoRe' } });
  } else if (!cargados) {
    nodos.push({ type: 'Skeleton', shape: 'block', height: 220 });
    nodos.push({ type: 'Skeleton', shape: 'block', height: 220 });
    nodos.push({ type: 'Skeleton', shape: 'block', height: 220 });
  } else if (!cargados.length) {
    nodos.push({ type: 'emptyState', title: 'Nada por ahora', text: 'Este catálogo no trajo títulos en este momento. Vuelve a probar más tarde.', textEn: 'Nothing right now. This catalog brought no titles; try again later.', icon: 'movie' });
    nodos.push({ type: 'Button', labelText: 'Reintentar', labelTextEn: 'Retry', onPressed: 'mundoRe', alignSelf: 'center' });
  } else {
    nodos.push(headingAj(def.titulo + ' · catálogo completo', def.titulo + ' · full catalog'));
    const grid = {
      type: 'titleGrid', key: 'mundoGrid-' + m,
      columns: esTv() ? 6 : 3,
      items: cargados,
      flex: 1
    };
    if (state.mundoNext) {
      grid.onEndReached = { event: 'mundoMas' };
      grid.loadingMore = state.mundoCargando === true;
    } else {
      grid.done = true;
    }
    nodos.push(grid);
    if (state.mundoNext) nodos.push({ type: 'Text', text: 'Llega al final de la lista para traer más títulos.', textEn: 'Scroll to the bottom of the list to load more titles.', style: 'caption', padding: 8, textAlign: 'center' });
  }
  return { type: 'Column', flex: 1, padding: { compact: 12, medium: 16, expanded: 24 }, gap: 12, children: nodos };
}

/* El cuerpo de Explorar: todos los géneros de av1 en mosaico y, al
 * tocar uno, SU catálogo en grid de UNA página (el patrón
 * filterPage de TeleLatino) con su «← Géneros» para volver. */
function cuerpoExplorar(state) {
  const nodos = [];
  if (state.exploraGenero) {
    nodos.push({ type: 'TextButton', labelText: '← Todos los géneros', labelTextEn: '← All genres', onPressed: 'exploraAtras' });
    nodos.push(headingAj(String(state.exploraLabel || 'Género'), String(state.exploraLabel || 'Genre')));
    const items = Array.isArray(state.exploraItems) ? state.exploraItems : null;
    if (state.exploraError) {
      nodos.push({ type: 'MaterialBanner', text: String(state.exploraError), textEn: String(state.exploraError), action: { label: 'Reintentar', labelEn: 'Retry', onTap: { event: 'generoMundo', arg: state.exploraGenero } } });
    } else if (!items || !items.length) {
      nodos.push({ type: 'emptyState', title: 'Nada por ahora', text: 'Este género no trajo títulos en este momento. Vuelve a probar más tarde.', textEn: 'Nothing right now. This genre brought no titles; try again later.', icon: 'movie' });
    } else {
      nodos.push({ type: 'titleGrid', key: 'exploraGrid', columns: esTv() ? 6 : 3, items: items, done: true });
    }
  } else {
    nodos.push(headingAj('Explora por género', 'Explore by genre'));
    nodos.push({ type: 'Text', text: 'El catálogo de AnimeAV1, género por género.', textEn: 'The AnimeAV1 catalog, genre by genre.', style: 'caption' });
    const generos = generosDeFuente('av1');
    const ROLES = ['primaryContainer', 'surfaceVariant'];
    const fichas = generos.map(function (g, i) {
      return {
        type: 'Card', key: 'exg-' + g.slug, flush: true, radius: 'large',
        background: ROLES[i % 2],
        onTap: { event: 'generoMundo', arg: g.ref },
        children: [{
          type: 'Column', height: 96, mainAxisAlignment: 'center', crossAxisAlignment: 'center',
          padding: { x: 8, y: 4 },
          children: [{ type: 'Text', text: g.label, textEn: g.label, style: 'h5', bold: true, textAlign: 'center', maxLines: 2 }]
        }]
      };
    });
    if (fichas.length) nodos.push({ type: 'GridView', key: 'exploraGeneros', columns: 2, gap: 8, children: fichas });
  }
  return nodos;
}

async function screen(arg) {
  const a = arg || {};
  const state = a.state && typeof a.state === 'object' ? a.state : {};
  const filas = Array.isArray(state.filas) ? state.filas : null;
  /* v0.6.97 «EL CARRUSEL DE LA VITRINA»: la vitrina se elige de la
   * lista (hasta 4) con el índice del estado; sin lista, el destacado
   * de siempre que ya viajaba en el estado. */
  const heroLista = Array.isArray(state.heroes) && state.heroes.length ? state.heroes : (state.hero && state.hero.ref ? [state.hero] : []);
  let heroIdxSafe = 0;
  if (heroLista.length > 1) heroIdxSafe = Math.max(0, Number(state.heroIdx) || 0) % heroLista.length;
  const hero = heroLista.length ? (heroLista[heroIdxSafe] || heroLista[0]) : null;
  const cuerpo = [];
  /* v0.9.20 «LA INTERFAZ DE BILIBILI»: la pantalla se parte en dos
   * pestañas (Inicio / Fuentes) con la NavigationBar de abajo, y el
   * AppBar propio se retira: Kino ya pone la barra nativa (menuOpens
   * screen) y la nuestra quedaba repetida debajo. La lupa y el
   * selector de fuente pasan a botones del cuerpo. */
  /* v0.9.21 «LAS NOTICIAS DE LA CASA»: la pestaña Fuentes de abajo se
   * retira (el chip «Elegir fuente» del cuerpo queda como único
   * selector) y en su lugar viaja Noticias, que lee la puerta de
   * protocolo «noticias» del hermano AniFeed (kino.plugins.call). */
  /* v0.9.23 «EL CALENDARIO EN CASA»: tercera pestaña Emisión en el centro,
   * que lee la puerta «emision» de AniFeed (qué se emite cada día y a qué
   * hora, datos de AniList). También entra el tema azul de la casa. */
  const tab = state.tab === 'fuentes' ? 'fuentes' : (state.tab === 'noticias' ? 'noticias' : (state.tab === 'emision' ? 'emision' : 'inicio'));
  /* v0.9.46: el mundo de la TabBar de arriba (solo pinta en Inicio). */
  const mundo = state.mundo === 'anime' || state.mundo === 'donghua' || state.mundo === 'explorar' ? state.mundo : 'inicio';
  const pintaInicio = tab === 'inicio' && mundo === 'inicio';
  if (tab === 'fuentes') {
    const actual = fuenteValida(state.fuente) || 'todas';
    cuerpo.push({ type: 'Text', text: 'Elige la fuente del Inicio', textEn: 'Pick the Home source', style: 'h3' });
    for (const x of FUENTES_PANTALLA) {
      cuerpo.push({
        type: 'Text',
        text: (x.id === actual ? '✓ ' : '') + x.nombre,
        style: 'h3',
        onTap: { event: 'elegirFuente', arg: x.id }
      });
    }
    cuerpo.push({ type: 'Text', text: 'La fuente queda recordada para tus próximas visitas.', textEn: 'The source is remembered for your next visits.', style: 'caption' });
  } else if (tab === 'noticias') {
    cuerpoNoticias(state, cuerpo);
  } else if (tab === 'emision') {
    cuerpoEmision(state, cuerpo);
  } else if (!pintaInicio) {
    /* v0.9.46: un mundo (anime/donghua/explorar) pinta su cuerpo
     * APARTE (cuerpoMundo/cuerpoExplorar): aquí no se toca «cuerpo»,
     * que el Inicio de siempre no viaja dos veces. */
  } else if (state.errorPantalla === true) {
    /* v0.9.49 «EL DIQUE»: el error muestra SU propia verdad (el
     * userMessage del fallo, p. ej. el tope de Kino) en vez del
     * texto genérico que culpaba a la red. */
    cuerpo.push({ type: 'errorState', title: 'No se pudo cargar', text: String(state.errorTexto || 'Ninguna fuente respondió. Revisa tu conexión y vuelve a probar.') });
    cuerpo.push({ type: 'Button', labelText: 'Reintentar', onPressed: 'recargar', alignSelf: 'center' });
  } else if (filas && !filas.length) {
    cuerpo.push({ type: 'emptyState', title: 'Nada por ahora', text: 'Esta fuente no trajo nada en este momento. Prueba con otra o vuelve más tarde.', icon: 'movie' });
    cuerpo.push({ type: 'Button', labelText: 'Reintentar', onPressed: 'recargar', alignSelf: 'center' });
  } else if (!filas) {
    cuerpo.push({ type: 'Skeleton', shape: 'block', height: 240 });
    cuerpo.push(esqueletoRiel());
    cuerpo.push(esqueletoRiel());
    cuerpo.push(esqueletoRiel());
  } else {
    /* v0.9.45 «LA CARA NUEVA DE LA VITRINA»: la vitrina gira sola —
     * un PageView de heroCards (el patrón de la pantalla de
     * TeleLatino, pintado al estilo de la casa): cada destacado con
     * sus dos botones — «Ver ahora» (go.play: Kino abre la serie y
     * arranca el episodio) y «Detalles» (la ficha de siempre). Los
     * swipes nativos del PageView jubilan los eventos
     * heroAvanza/heroRetrocede (siguen atendidos por si un estado
     * viejo los manda) y el contador «n de m» se retira: los puntos
     * del PageView ya lo dicen. Un héroe solitario pinta su heroCard
     * suelto, como siempre. */
    const heroSlide = function (h) {
      const h2 = h || {};
      const senas = { ref: String(h2.ref || ''), kind: 'series', id: String(h2.id || h2.ref || ''), title: String(h2.title || '') };
      const n = { type: 'heroCard', title: String(h2.title || ''), text: String(h2.texto || ''), height: esTv() ? 400 : 320 };
      if (h2.imagen) n.image = h2.imagen;
      n.buttons = [
        { type: 'ElevatedButton', icon: 'play', labelText: 'Ver ahora', labelTextEn: 'Watch now', onPressed: { go: { play: senas } } },
        { type: 'TextButton', labelText: 'Detalles', labelTextEn: 'Details', onPressed: { go: { title: senas } } }
      ];
      return n;
    };
    if (heroLista.length > 1) {
      cuerpo.push({ type: 'PageView', key: 'vitrina', autoPlayMs: 7000, viewportFraction: 1, children: heroLista.map(heroSlide) });
    } else if (hero) {
      cuerpo.push(heroSlide(hero));
    }
    /* v0.7.0 «SIGUE POR AQUÍ»: el riel de lo anotado, arriba de las
     * secciones, con su chip del episodio donde quedó. La tarjeta
     * abre la SERIE (ref, kind, id, title: el pasaporte completo de
     * siempre) y el chip dice el episodio. */
    const sigues = (Array.isArray(state.sigues) ? state.sigues : []).filter(s => s && s.ref && s.title);
    if (sigues.length) {
      cuerpo.push({
        type: 'titleRail',
        title: 'Sigue por aquí',
        items: sigues.map(s => {
          const it = {
            id: String(s.id || s.ref),
            ref: String(s.ref),
            kind: 'series',
            title: String(s.title).slice(0, 120)
          };
          if (Number.isFinite(s.ep) && s.ep >= 1) it.badges = ['EP ' + s.ep];
          else if (Array.isArray(s.badges) && s.badges.length) it.badges = s.badges.slice(0, 2);
          if (typeof s.poster === 'string' && s.poster) it.poster = s.poster;
          return it;
        })
      });
    }
    /* v0.9.45 «EL MOSAICO DE LA EXPLORA»: los chips de género suben
     * al mosaico (y en «Todas» entra la cinta de fuentes) — el
     * valor sigue viviendo en el estado (genero) y el evento
     * 'generoChip' responde igual; ahora también lee el arg de una
     * ficha, no solo el value de un chip. */
    cuerpo.push.apply(cuerpo, mosaicoExplora(state, filas));
    /* v0.9.45 «EL TOP 10 DE LA CASA»: el riel más surtido sube al
     * podio y NO se repite abajo (la fila que prestó sus tarjetas
     * sale de los rieles). Con un género activo no hay podio: su
     * catálogo es una sola fila. */
    const top10 = filaTop10(state, filas);
    if (top10) cuerpo.push.apply(cuerpo, top10.nodo);
    const filasRieles = top10 ? filas.filter(function (f) { return f !== top10.fila; }) : filas;
    const rielDe = function (fila) {
      /* v0.6.17 «La ventanilla del lienzo»: el titleRail nativo está
       * bien para las fuentes sin muro, pero el lienzo de este Kino no
       * habla con el imageSource — las referencias {source:'plugin'}
       * que las pantallas nativas sirven sin problema en el Inicio se
       * pintan grises. Los rieles de IvAnime se dibujan a mano: cada
       * tarjeta lleva un nodo Image con su propia presentación (los
       * «headers» del lienzo, Kino 0.9.83+, el truco de MangaTrack),
       * el título al pie, su tap a la ficha, y el riel entero en un
       * scroll horizontal con su «Ver más». Si algo no cuadra, se
       * cae al titleRail de siempre.
       * v0.6.18 «El póster que espera»: cada Image ganó su
       * «fallback» (desde Kino 0.9.74) para el día en que la imagen
       * no pueda llegar. v0.6.19 «El patrón del pintor»: el ancho
       * viaja EN la imagen (120) y la tarjeta es un Card flush —
       * el patrón del posterCard de MangaTrack, probado en el
       * teléfono con la 0.9.83, donde los headers ya viven.
       * v0.6.20 «El pasaporte del título»: un Card pintado a mano

       * no es un titleCard del lienzo, así que su go.title necesita
       * las cuatro señas (ref, kind, id, title) — sin ellas el
       * toque muere con «No se pudo abrir este título». */
      const primero = fila.items && fila.items[0] ? fila.items[0] : null;
      const esIva = !!(primero && primero.poster && typeof primero.poster === 'object' && primero.poster.source === 'plugin' && String(primero.poster.handle || '').indexOf('https://ivanime.buzz/') === 0);
      /* v0.9.48 «EL MURO DE LAS PORTADAS»: las tarjetas de jara traen
       * su póster como string http (hj.animejara.com, que responde
       * 403 desnudo — la sonda del vitral lo midió; henaojara.buzz o
       * s4.anilist.co del pintor también pasan) pero viajaban por el
       * titleRail nativo, SIN Referer, y el Registro del usuario
       * mostró TODAS las filas grises mientras los vídeos sí corrían.
       * Mismo remedio de IvAnime: riel pintado a mano con su Image y
       * el Referer de la familia. */
      const refFuenteJara = primero ? String(primero.ref || '').split(':')[0] : '';
      const esJara = !!(refFuenteJara === 'jara' && primero && typeof primero.poster === 'string' && /^https?:\/\//.test(primero.poster));
      if (!esIva && !esJara) {
        const riel = { type: 'titleRail', title: fila.title, items: fila.items };
        if (fila.ref) riel.ref = fila.ref;
        return riel;
      }
      const tarjetas = [];
      const items = fila.items || [];
      for (let i = 0; i < items.length && tarjetas.length < 12; i++) {
        const it = items[i];
        const u = esJara
          ? (typeof it.poster === 'string' && /^https:\/\//.test(it.poster) ? it.poster : '')
          : (it && it.poster && typeof it.poster === 'object' && it.poster.source === 'plugin' ? String(it.poster.handle || '') : '');
        if (esJara) { if (!u) continue; }
        else if (u.indexOf('https://ivanime.buzz/') !== 0) continue;
        const tarjeta = {
          /* v0.6.19 «El patrón del pintor»: el ancho viaja EN la
           * imagen (el posterCard de MangaTrack, probado en el
           * teléfono con la 0.9.83): sin él, un Image dentro del
           * scroll horizontal no ocupa lugar y la caja queda en
           * cero. El Card flush de Kino lleva el tap y el título
           * vive al pie con su aire. */
          type: 'Card', flush: true,
          /* v0.6.20 «El pasaporte del título»: el go de un título
           * que no es titleCard del lienzo viaja con sus cuatro
           * señas (ref, kind, id, title) — la regla de ui.md; con
           * solo ref y kind Kino contesta «No se pudo abrir este
           * título», como el teléfono confesó de la 0.6.19. */
          onTap: { go: { title: {
            ref: String(it.ref || ''),
            kind: it.kind === 'movie' ? 'movie' : 'series',
            id: String(it.id || it.ref || ''),
            title: String(it.title || '')
          } } },
          children: [
            {
              type: 'Image', url: u, width: 120, aspect: '2:3',
              alt: String(it.title || ''), altEn: String(it.title || ''),
              headers: { Referer: esJara ? jaraBaseDe() + '/' : 'https://ivanime.buzz/', 'User-Agent': UA },
              fallback: {
                type: 'Column', padding: 16, crossAxisAlignment: 'center',
                children: [{ type: 'Icon', name: 'movie', color: 'muted' }]
              }
            },
            { type: 'Text', text: String(it.title || ''), style: 'caption', maxLines: 2, padding: 8 }
          ]
        };
        tarjetas.push(tarjeta);
      }
      if (!tarjetas.length) {
        const riel = { type: 'titleRail', title: fila.title, items: fila.items };
        if (fila.ref) riel.ref = fila.ref;
        return riel;
      }
      const cabecera = [{ type: 'Text', text: String(fila.title || ''), style: 'h3', flex: 1 }];
      if (fila.ref) {
        cabecera.push({
          type: 'TextButton',
          labelText: 'Ver más',
          onPressed: { go: { browse: { ref: String(fila.ref), title: String(fila.title || '') } } }
        });
      }
      return {
        type: 'Column',
        gap: 8,
        children: [
          { type: 'Row', children: cabecera },
          {
            type: 'SingleChildScrollView',
            direction: 'horizontal',
            children: [{ type: 'Row', gap: 8, children: tarjetas }]
          }
        ]
      };
    };
    if (state.fuente === 'todas') {
      /* v0.5.0 — «Todas» se lee por secciones: un encabezado por fuente
         (tocarlo pasa a esa fuente) y debajo sus rieles; cada bloque con
         su aire para que el scroll se lea por partes, no amontonado. */
      const bloques = [];
      const vistos = {};
      for (const fila of filasRieles) {
        const fid = fila.fuente || 'av1';
        if (!vistos[fid]) {
          vistos[fid] = true;
          bloques.push({ fuente: fid, rieles: [] });
        }
        for (let b = 0; b < bloques.length; b++) {
          if (bloques[b].fuente === fid) bloques[b].rieles.push(rielDe(fila));
        }
      }
      for (const b of bloques) {
        const f = FUENTES[b.fuente];
        const hijos = [{
          type: 'Text',
          text: f ? f.etiqueta : b.fuente,
          style: 'h4', bold: true,
          tooltip: 'Ver solo esta fuente',
          tooltipEn: 'Show this source only',
          onTap: { event: 'fuente', arg: b.fuente }
        }];
        for (const riel of b.rieles) hijos.push(riel);
        cuerpo.push({ type: 'Column', gap: 12, children: hijos });
      }
    } else {
      for (const fila of filasRieles) cuerpo.push(rielDe(fila));
    }
    /* v0.6.98 «EL RELOJ DE LA JORNADA»: los que no llegaron viajan en
     * el estado con su marca; el re-arma no sirve bodega. */
    if (Array.isArray(state.ausentes) && state.ausentes.length) {
          bien++;
        } catch (eP) {
          log('sonda btz póster «' + m + '»: ' + ((eP && eP.message) || String(eP)));
        }
      }
      partes.push('pósters ' + bien + '/' + muestras.length);
    } catch (eS) {
      log('sonda btz padrón FALLO: ' + ((eS && eS.message) || String(eS)));
      partes.push('padrón FALLO');
    }
    return { message: 'Sondeo de BeatZ: ' + partes.join(' · ') + '. Mándame el log del teléfono y con eso arreglo la fuente.' };
  }
  if (key === 'otvSonda') {
    /* v0.6.89: diagnóstico de OtakusTV desde el teléfono de verdad —
     * si el sitio está vivo desde la red de la persona, si sigue
     * sirviendo el HTML que el lector sabe leer y cuántas tarjetas
     * sobreviven a las tres páginas de la portada. Todo al log. */
    const partes = [];
    const destinos = [
      ['raíz', BASE_OTV + '/', 'portada'],
      ['emisión', BASE_OTV + '/en-emision', 'portada'],
      ['directorio', BASE_OTV + '/animes?pag=1', 'anime']
    ];
    /* v0.6.90: EN PARALELO — en fila se pasaba del tope de 30 s de los
     * action (el teléfono lo mostró: «action didn't answer in 30000 ms»). */
    const rtasSonda = await Promise.all(destinos.map(async function (d) {
      try {
        const r = await traerOtv(d[1], { headers: { Referer: BASE_OTV + '/' }, timeoutMs: 10000, cuerpoSiempre: true });
        const t = r && r.text ? r.text : '';
        const mias = otvTarjetas(t, d[2]);
        log('sonda otv ' + d[0] + ': ' + motivoDeR(r) + ', ' + t.length + ' letras, ' + mias.length + ' tarjetas' + (mias.length ? ' | ' + mias.slice(0, 4).map(function (x) { return x.title; }).join(' · ') : ''));
        return d[0] + ' ' + mias.length;
      } catch (eO) {
        log('sonda otv ' + d[0] + ' FALLO: ' + ((eO && eO.message) || String(eO)));
        return d[0] + ' FALLO';
      }
    }));
    for (const p of rtasSonda) partes.push(p);
    return { message: 'Sondeo de OtakusTV: ' + partes.join(' · ') + '. Mándame el log del teléfono y con eso arreglo la fuente.' };
  }
  /* v0.6.81: la ventanita «Pasa la revisión de IvAnime» (ivaRevision/
   * ivaCookie) se retiró: en el teléfono dio net::ERR_CONNECTION_REFUSED,
   * que es bloqueo de red, no un reto de Cloudflare — nunca habría
   * funcionado. El relevo ahora vive en traerIva(). */
  if (key !== 'teraboxLogin' && key !== 'fireloadPrep') return null;
  if (!kino.visualBrowser || !kino.visualBrowser.available) {
    return { message: 'Este aparato no puede abrir la ventanita (solo en el teléfono o la tablet).' };
  }
  if (key === 'teraboxLogin') {
    /* v0.6.36: la sonda v63 — /spanish/login salta en el teléfono a
     * una wap que da 404; /wap/outlogin responde 200 con cualquier
     * UA y sin captcha. Es la puerta de siempre del móvil. */
    const r = await kino.visualBrowser.open({
      url: 'https://www.terabox.com/wap/outlogin',
      title: 'Inicia sesión en TeraBox',
      doneWhen: { cookies: ['ndus'] },
      collect: { cookies: ['ndus', 'lang'], storeAs: { setting: 'teraboxCookie', format: 'header' } },
      userAgent: 'browser',
      timeoutMs: 600000
    });
    if (r.status === 'done' && r.stored) return { message: 'TeraBox vinculado: sus fichas ya reproducen.' };
    if (r.status === 'timeout') return { message: 'La ventanita se quedó esperando. Vuelve a «Vincular TeraBox».' };
    return { message: 'No se guardó la sesión (¿cerraste sin entrar?). Vuelve a «Vincular TeraBox».' };
  }
  let pend = '';
  try { pend = String(kino.storage.get('ajFldPend') || ''); } catch (eP) { pend = ''; }
  if (!pend) {
    return { message: 'Primero dale Play al episodio de FireLoad: AniJing recordará cuál hay que preparar.' };
  }
  const r = await kino.visualBrowser.open({
    url: pend,
    title: 'Resuelve el captcha de FireLoad',
    collect: { html: true, finalUrl: true },
    userAgent: 'browser',
    timeoutMs: 600000
  });
  let dl = '';
  const fu = String(r.finalUrl || '');
  if (r.status === 'done' && fu.indexOf('pt=') >= 0 && /fireload\.com\/[a-f0-9]{16}\//i.test(fu)) dl = fu;
  if (!dl && r.status === 'done' && r.html) {
    const m = /https?:\/\/(?:www\.)?fireload\.com\/[a-f0-9]{16}\/[^\s"'<>]+?\.(?:mp4|mkv|avi|mov|wmv|mpg|flv)\?pt=[A-Za-z0-9%=_-]+/i.exec(String(r.html));
    if (m) dl = m[0];
  }
  if (!dl) {
    return { message: 'No apareció el enlace: vuelve a «Preparar FireLoad», toca Descargar en la ventanita, espera el enlace y toca Listo.' };
  }
  const clave = 'ajFld:' + azFldHash(pend);
  try { kino.storage.set(clave, { t: Date.now(), url: dl }); } catch (eS) {}
  log('az fireload: enlace preparado en la ventanilla (' + clave + ')');
  return { message: 'Enlace listo: vuelve al episodio y dale Play.' };
}

/* v0.9.30 «LA CAMPANA DE ESTRENOS»: el job «avisos» (segundo plano, si lo
 * enciendes en Ajustes) pregunta a AniFeed (puerta «emision», llamada «dia»)
 * qué se emite HOY, compara con el último aviso guardado en kino.storage y,
 * si hay estrenos nuevos, pide a SusejingIA (puerta «ai») una frase de
 * resumen y toca la campana con kino.notifications.post. Sin IA la campana
 * sale igual, con la lista plana. Sin favoritos que leer: solo el calendario
 * público de AniList que ya trae la pestaña Emisión. */
function ajAvisosTitulo(it) {
  const tt = it && String(it.titulo || it.title || it.nombre || '').trim();
  return tt ? tt.slice(0, 80) : '';
}
function ajAvisosFirma(lista) {
  const partes = [];
  for (let i = 0; i < lista.length; i++) {
    const it = lista[i] || {};
    partes.push(ajAvisosTitulo(it) + '#' + String(it.episodio != null ? it.episodio : (it.ep != null ? it.ep : '')) + '#' + String(it.hora || it.time || ''));
  }
  return partes.join('|');
}
async function job(ctx) {
  const razon = ctx && ctx.reason ? ctx.reason : 'scheduled';
  const idJ = ctx && ctx.id ? ctx.id : '';
  if (idJ && idJ !== 'avisos') return { skip: 'otro_job' };
  try { if (kino.log) kino.log('avisos: job (' + razon + ')'); } catch (eL) {}
  if (!kino.notifications || typeof kino.notifications.post !== 'function') return { skip: 'sin_notificaciones' };
  let lista = [];
  try {
    const r = await kino.plugins.call('anifeedCal', 'dia', { dia: 0 });
    lista = Array.isArray(r) ? r : (r && Array.isArray(r.items) ? r.items : []);
  } catch (e) {
    return { skip: 'anifeed:' + String((e && e.code) || e) };
  }
  if (!lista.length) return { skip: 'sin_estrenos' };
  const firma = ajAvisosFirma(lista);
  const ahora = new Date();
  const diaClave = ahora.getFullYear() + '-' + (ahora.getMonth() + 1) + '-' + ahora.getDate();
  let prev = null;
  try { prev = kino.storage.get('ajAvisos:ultimo'); } catch (eS) { prev = null; }
  if (prev && prev.dia === diaClave && prev.firma === firma) return { skip: 'ya_avisado' };
  const distintos = [];
  for (let i = 0; i < lista.length; i++) { const tt = ajAvisosTitulo(lista[i]); if (tt && distintos.indexOf(tt) < 0) distintos.push(tt); }
  const vistos = distintos.slice(0, 5);
  const extra = Math.max(0, distintos.length - vistos.length);
  let texto = vistos.length
    ? 'Hoy se estrenan: ' + vistos.join(', ') + (extra > 0 ? ' y ' + extra + ' más.' : '.')
    : 'Hoy hay estrenos de anime en el calendario.';
  try {
    const rs = await kino.plugins.call('sia', 'ask', {
      prompt: 'Estos animes se estrenan hoy: ' + distintos.slice(0, 10).join(', ') + '. Escribe UNA frase corta en español (máximo 140 caracteres) para una notificación de estrenos de anime de hoy. Solo la frase, sin comillas ni listas.',
      system: 'Eres un redactor de avisos de anime. Respondes solo la frase pedida, sin markdown.'
    });
    const frase = rs && typeof rs.text === 'string' ? rs.text.trim() : '';
    if (frase && frase.length <= 160) texto = frase;
  } catch (eIa) {
    try { if (kino.log) kino.log('avisos: sin resumen IA (' + String((eIa && eIa.code) || eIa) + ')'); } catch (eL2) {}
  }
  try {
    await kino.notifications.post({ id: 'aj-avisos-' + diaClave, title: 'Estrenos de anime de hoy', text: texto.slice(0, 160) });
  } catch (eN) {
    return { skip: 'notificar:' + String((eN && eN.code) || eN) };
  }
  try { kino.storage.set('ajAvisos:ultimo', { dia: diaClave, firma: firma, ts: Date.now() }); } catch (eS2) {}
  return { avisado: true, titulos: distintos.length, texto: texto.slice(0, 60) };
}

/* ============================================================
 * v0.9.44 «LA PONDEROSA HERENCIA DEL SDK»: las puertas nuevas.
 * Todo entra por enhancements: la base sigue en apiVersion 20 y un
 * Kino viejo ignora lo que no conoce (jamás rechaza por eso).
 * ============================================================ */

/* (1) EL ROL RESOLUTOR (apiVersion 34): Kino le pasa a AniJing la
 * PÁGINA de un servidor de video (suyo o de OTRO plugin) y le pide el
 * video. Contrato: responder {streams:[{url,...}], error?} y streams:[]
 * DE INMEDIATO (sin fetch) para una página desconocida — Kino sondea
 * varias páginas barato y cuenta con nuestra palabra. Solo abrimos
 * hosters que ya sabemos abrir (detectarTipo sobre la URL); el
 * multiserver propio no, porque necesita el navegador oculto. */
async function proto_resolver_resolve(arg) {
  const url = arg && typeof arg.url === 'string' ? arg.url.trim() : '';
  if (!/^https?:\/\//i.test(url)) return { streams: [] };
  const tipo = detectarTipo('', url);
  if (!tipo || tipo === 'generic' || tipo === 'multi') return { streams: [] };
  const fn = EXTRACTORES[tipo];
  if (typeof fn !== 'function') return { streams: [] };
  try {
    const st = await fn(url);
    if (!st || typeof st.url !== 'string' || !/^https?:\/\//i.test(st.url)) {
      return { streams: [], error: 'la página no confesó video' };
    }
    const s = { url: st.url, server: TIPO_ETIQUETA[tipo] || tipo };
    /* el referer que el extractor ya sabe que el video exige; viaja
     * como string (el protocolo no tiene mapas: los headers crudos
     * no pasan la revisión del contrato). */
    const ref = st.headers && st.headers.Referer;
    if (typeof ref === 'string' && ref) s.referer = ref;
    log('resolutor: ' + tipo + ' abierto para otra puerta (' + url.slice(0, 90) + ')');
    return { streams: [s] };
  } catch (e) {
    return { streams: [], error: String((e && e.message) || e).slice(0, 120) };
  }
}

/* (2) EL TRÁILER (apiVersion 40): Kino lo pregunta UNA vez por serie,
 * en su propio carril (10 s), y un fallo no es nada (sin botón, sin
 * error). Regla de la guía: las sources deben ser mp4/HLS en hosts
 * PROPIOS — YouTube no sirve, y es lo único que traen hoy las fichas
 * de NekoStream y AnimeAV1, así que lo honesto es null. El día que una
 * fuente sirva su propio mp4 cerca del «Ver tráiler», el botón nace
 * solo. La respuesta (null incluido) se cachea 7 días por ref. */
function trailerCache(ref) {
  try {
    const c = kino.storage.get('ajTrailer:' + VERSION + ':' + ref);
    if (c && c.t && Date.now() - c.t < 7 * 24 * 60 * 60 * 1000) return c;
  } catch (e) {}
  return null;
}
function trailerGuarda(ref, sources) {
  try {
    if (String(ref).length > 200) return;
    kino.storage.set('ajTrailer:' + VERSION + ':' + ref, { t: Date.now(), sources: sources || null });
  } catch (e) {}
}
function trailerUrlValida(u) {
  const s = String(u || '').trim();
  if (!/^https:\/\//i.test(s)) return null;
  if (/\.(?:mp4|m3u8)(?:[?#]|$)/i.test(s)) return s;
  return null;
}
async function trailer(ref) {
  const p = partirRef(ref);
  if (!p || !p.partes[0]) return null;
  const cache = trailerCache(ref);
  if (cache) {
    if (cache.sources && cache.sources.length) return { sources: cache.sources, expiresInSeconds: 7 * 24 * 3600 };
    return null;
  }
  const fuentes = [];
  try {
    if (p.fuente === 'av1') {
      const raiz = await datosDe('/media/' + p.partes[0] + '/__data.json');
      const media = raiz && raiz.media && typeof raiz.media === 'object' ? raiz.media : null;
      const u = trailerUrlValida(media ? media.trailer : null);
      if (u) fuentes.push({ url: u });
    } else if (p.fuente === 'nks') {
      const r = await traerNksPaciente('/es/anime/' + p.partes[0]);
      if (r && r.ok && r.text) {
        const pag = String(r.text);
        const pos = pag.search(/tr[iíá]iler/i);
        if (pos >= 0) {
          /* solo un video en host propio CERCA de la palabra tráiler:
           * los mp4 de otra parte de la ficha son episodios, no
           * tráileres — no se inventa un botón con video ajeno. */
          const ventana = pag.slice(Math.max(0, pos - 1500), pos + 1500);
          const cand = ventana.match(/https?:\/\/[^"'\s\\]+/g) || [];
          for (const v of cand) {
            const u = trailerUrlValida(v);
            if (u) { fuentes.push({ url: u }); break; }
          }
        }
      }
    }
  } catch (e) {
    log('trailer falló (' + p.fuente + ')', (e && e.message) || String(e));
  }
  const sources = fuentes.slice(0, 8);
  trailerGuarda(ref, sources);
  if (!sources.length) return null;
  return { sources: sources, expiresInSeconds: 7 * 24 * 3600 };
}

/* (3) EL WIDGET DE LA PANTALLA DE INICIO (apiVersion 35): hasta 6
 * títulos del riel «Sigue por aquí» para el widget genérico de Kino en
 * el teléfono. Kino lo llama como un job (20 s, nunca «No responde») y
 * el toque abre el título en AniJing como go.title con el MISMO ref. */
async function widget() {
  const items = siguesPantalla().slice(0, 6).map(function (s) {
    const o = {
      title: String(s.title || '').slice(0, 60),
      ref: String(s.ref || ''),
      kind: 'series'
    };
    const ep = Array.isArray(s.badges) && s.badges.length ? String(s.badges[0]) : '';
    if (ep) o.subtitle = ep.slice(0, 60);
    if (typeof s.poster === 'string' && /^https:\/\//i.test(s.poster)) o.image = s.poster.slice(0, 2048);
    return o;
  }).filter(function (o) { return o.title && o.ref; });
  return { title: 'Sigue viendo en AniJing', items: items };
}

/* (4) EL CATÁLOGO SQLITE (apiVersion 13, declarativo): kino.catalog
 * guarda hasta 100.000 ítems en la base de Kino y busca por nosotros.
 * El home indexa las tarjetas que ve (a lo más cada 6 h) y la búsqueda
 * consulta el catálogo local: lo ya visto se encuentra al instante y
 * sin red, incluso cuando todos los sitios fallan. */
function catalogoSano() {
  try {
    return !!(kino.catalog && typeof kino.catalog === 'object' &&
      typeof kino.catalog.upsert === 'function' && typeof kino.catalog.search === 'function');
  } catch (e) { return false; }
}
function catalogoIdDe(ref) {
  const p = partirRef(ref);
  if (!p || !p.fuente || !p.partes[0]) return null;
  const id = (p.fuente + '-' + p.partes[0]).replace(/[^A-Za-z0-9._~-]/g, '').slice(0, 120);
  return id || null;
}
async function catalogoIndexar(items) {
  if (!catalogoSano() || !Array.isArray(items) || !items.length) return;
  try {
    const tPrev = kino.storage.get('ajCatalogo:t');
    if (tPrev && Date.now() - tPrev < 6 * 60 * 60 * 1000) return;
  } catch (eT) {}
  const lot = [];
  const vistos = {};
  for (const it of items) {
    if (!it || typeof it.ref !== 'string' || !it.ref || typeof it.title !== 'string' || !it.title) continue;
    const id = catalogoIdDe(it.ref);
    if (!id || vistos[id]) continue;
    vistos[id] = true;
    const data = { ref: String(it.ref).slice(0, 200), kind: it.kind === 'movie' ? 'movie' : 'series' };
    if (typeof it.poster === 'string' && /^https?:\/\//i.test(it.poster)) data.poster = it.poster.slice(0, 500);
    lot.push({ id: id, title: it.title.slice(0, 300), sort: Date.now(), data: data });
  }
  if (!lot.length) return;
  try {
    for (let i = 0; i < lot.length; i += 500) {
      await kino.catalog.upsert(lot.slice(i, i + 500));
    }
    kino.storage.set('ajCatalogo:t', Date.now());
    log('catálogo: ' + lot.length + ' tarjetas indexadas en el catálogo de Kino');
  } catch (eC) { log('catálogo: indexar falló', (eC && eC.message) || String(eC)); }
}

/* (5) EL HUECO DEL REPRODUCTOR (apiVersion 23/38): una marca de texto
 * (fuente + episodio) y un botón «Saltar intro» (85 s), solo en
 * títulos PROPIOS y solo overlay (nada fijo: sin línea de
 * consentimiento). En títulos ajenos, canales en vivo o sin contexto:
 * nada. El «siguiente episodio» NO es posible por hueco: el play del
 * contrato solo acepta movie/music/podcast, una serie no es un título
 * que reproducir; mejor no prometerlo. */
function playerSlot(context) {
  try {
    if (!context || context.foreign || context.live || !context.kind) return { items: [] };
    const ref = typeof context.ref === 'string' ? context.ref : '';
    const p = partirRef(ref);
    if (!p || !FUENTES[p.fuente]) return { items: [] };
    const f = FUENTES[p.fuente];
    const items = [];
    let texto = 'AniJing · ' + (f.etiqueta || p.fuente);
    if (typeof context.episode === 'number' && context.episode >= 1) texto += '\nEP ' + context.episode;
    else if (context.kind === 'movie') texto += '\nPelícula';
    items.push({ id: 'ajmarca', text: texto });
    if (context.kind === 'episode' || context.kind === 'movie') {
      items.push({ id: 'ajintro', label: 'Saltar intro' });
    }
    return { items: items, refreshMs: 30000 };
  } catch (e) {
    return { items: [] };
  }
}
function playerSlotAction(p) {
  try {
    const id = p && typeof p.id === 'string' ? p.id : '';
    const context = p && p.context ? p.context : null;
    if (id !== 'ajintro' || !context || context.foreign || context.live) return {};
    if (typeof context.positionMs !== 'number' || !Number.isFinite(context.positionMs)) return {};
    /* 85 s: el intro clásico de anime; el salto es desde la posición
     * actual (seekToMs absoluto). Solo el toque de la persona lo
     * dispara y Kino aplica su compuerta (un salto por segundo). */
    return { player: { seekToMs: Math.max(0, Math.round(context.positionMs)) + 85000 } };
  } catch (e) {
    return {};
  }
}

export { search, home, browse, episodes, details, resolve, screen, screenEvent, image, action, job, trailer, widget, playerSlot, playerSlotAction, proto_resolver_resolve };
