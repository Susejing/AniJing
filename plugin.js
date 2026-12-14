// desde AnimeAV1, MonosChinos y LataAnime, con extractores para todos sus servidores.
// Repositorio: https://github.com/Susejing/AniJing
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
// descargas» o muros vacíos. La sonda v72 explicó el baile: la
// carpeta numérica responde 302 hacia la de hash32 de verdad
// (24361 → 636d47ee…74c0d) y el url_hash viaja en un input oculto
// de la página final — ahora se empadronan TODAS: se lee la página
// (kino.fetch sigue el salto), se pesca el url_hash y el listado
// AJAX va con él. (2) TeraBox: Ben-To mostraba «Película» porque un
// solo share guarda LOS DOCE CAPÍTULOS — con sesión, cada share se
// expande a sus archivos (share/list ya se llamaba en el resolve;
// ahora también en episodes) y cada archivo es un capítulo con su
// número y su nombre; sin sesión sigue el aviso honesto.
//
// v0.6.36 «El recadero» — el teléfono probó la mudanza y dejó
// tres recados. (1) Las fichas «con muros: FireLoad» eran en
// realidad CARPETAS de FireLoad (fireload.com/folder/<hash32>/…,
// sondas v63-v68: amagami-ss-plus, d-frag, aiura, ano-natsu,
// arakawa, black-lagoon…) y ya se sabía leerlas: la página de la
// carpeta siembra la galleta filehosting y su listado AJAX (POST
// _view_folder_v2_file_listing.ajax.php con url_hash y nodeId -1)
// trae cada archivo <hash16>/[Az-Animex]_Serie_-_NN_[BD][JPU].mp4
// — episodios que la mudanza ya canjea tal cual. El regex que las
// llamaba «muro FireLoad» se retira. (2) La lupa del lienzo mandaba
// una búsqueda VACÍA (go search q='') y Kino la descarta — de ahí
// el «no pasa nada»; ahora hay un campo de búsqueda en la pantalla:
// el botón lo enfoca y el Enter manda la palabra a la búsqueda de
// Kino con AniJing entre las fuentes (así aparece Grisaia, que el
// catálogo por géneros no siempre trae). (3) TeraBox: la ventanita
// abría /spanish/login, que en el teléfono salta 302 a una wap que
// da 404 — la sonda v63 encontró la puerta buena: /wap/outlogin
// responde 200 con cualquier UA y sin captcha.
//
// v0.6.35 «La mudanza» — el teléfono probó el atajo y dejó dos
// lecciones más. FireLoad: el atajo funcionaba (el dlink en crudo
// llegó), pero el Play fallaba con «formato no reconocido» — la
// sonda v61 lo explicó con exactitud: el dlink ?pt= es DE UN SOLO
// USO y solo la galleta filehosting del frasco + el Referer lo
// canjean; sin ellos FireLoad devuelve la página HTML otra vez (y
// eso es lo que el reproductor recibía). La cura: el plugin canjea
// él mismo el pt (fetch con redirect 'manual' y su frasco) y le
// entrega al reproductor la URL del SERVIDOR de archivos que sale
// del 302 (srv4.fireload.com/…?download_token=…) — la sonda v62
// probó que esa URL es reutilizable y funciona hasta pelada, sin
// galleta ni Referer. TeraBox: la ventanita de login abría
// terabox.com/passport/login, que no es una página sino un API —
// responde el JSON del captcha (errno 460030 «dragdrop/rotate») y
// eso fue lo que se vio en el teléfono; la página de login de
// verdad está en terabox.com/spanish/login (la halló la sonda v60
// siguiendo los saltos de terabox.com/main) y esa es la que abre
// la ventanilla ahora.
//
// v0.6.34 «El atajo» — el teléfono probó la aduana y dejó dos
// lecciones. TeraBox: la ventanilla abría la portada de terabox.com
// y en el móvil esa portada es un escaparate de «descarga la app»
// sin ningún botón de Login — la ventanilla ahora abre directo la
// página de iniciar sesión (terabox.com/passport/login). FireLoad:
// al revisar la página de la sonda v57 con ojos nuevos resultó que
// el enlace directo VIAJA INCORPORADO en el HTML crudo — window.Fl
// = {"dlink": "…mp4?pt=…", "dwait": "0"} — la sonda lo tenía
// delante y nadie lo miró. Así que el resolve ya ni abre la
// ventanilla: pesca el dlink en crudo con el UA de navegador y lo
// entrega fresco (los pt caducan); la ventanilla queda de respaldo
// para el día en que FireLoad sirva un cascarón sin dlink, y en ese
// caso el enlace listo de «Preparar FireLoad» también se respeta.
//
// v0.6.33 «La aduana» — el usuario pidió las ventanillas y Kino las
// traía de fábrica desde la apiVersion 20: kino.visualBrowser, la
// ventana de navegador que la persona ve y maneja (la misma idea de
// la vieja revisión de AnimeOnline). TeraBox (26 fichas en A-C): sus
// botones /s/<código> se cosechan como episodios y al reproducir, si
// no hay sesión, el aviso manda a los ajustes → «Vincular TeraBox»:
// la ventanilla se cierra sola al aparecer la galleta ndus (doneWhen)
// y Kino la guarda sellada en el ajuste teraboxCookie (el plugin
// nunca ve su valor en la ventanita; lo lee de su configuración).
// Con la galleta, el resolve repite el baile público de la
// comunidad: página del share → jsToken y logid escondidos →
// /share/list → dlink directo, que además va más rápido que el
// reproductor web de TeraBox (que se auto-frena a 500 KB/s).
// FireLoad (79 fichas en A-C): la sonda v57 llamó «carpeta» a sus
// botones /<16-hex>/, pero la comprobación viva enseñó el título
// real («…mp4 - shared via Fireload») — son PÁGINAS DE ARCHIVO con
// un reCaptcha invisible que corre solo en un navegador de verdad.
// Cada ficha con FireLoad suelto es un episodio; al darle Play, si
// no hay enlace guardado, AniJing apunta cuál toca (ajFldPend) y el
// aviso manda a los ajustes → «Preparar FireLoad»: la ventanilla
// abre la página del archivo, el captcha invisible corre solo, el
// enlace directo (?pt=…) queda cosechado del HTML renderizado (o de
// la dirección final de la ventana) y guardado en kino.storage con
// su hora — luego Play reproduce sin más vueltas. Las carpetas de
// verdad (fireload.com/folder/…) siguen con su muro honesto, y
// Mega, FileMoon suelto, MultiUp y el Server Az premium también.
// Hosts nuevos (la familia terabox y fireload) → Kino pedirá
// re-aprobación una sola vez al actualizar.
//
// v0.6.32 «El prestamista» — el Directorio A-Z ya viste sus pósters y
// el usuario revisó las fichas que «no cargan» (Air, Amagami SS,
// Bungaku Memoire). El censo de la sonda v56 (200 fichas A-C) puso
// números al inventario: 44 fichas ya funcionan (MediaFire carpeta,
// mirrored, rentry); el resto vive tras muros — TeraBox (API con
// errno 140 sin cuenta), el Server Az premium (AList 401), FireLoad
// (carpeta por AJAX evasiva + archivo con reCaptcha, v57), FileMoon
// suelto (SPA de React sin API de video, v59), MultiUp, Mega — y
// media docena de subdominios de az (peliculas, onas, series-am,
// especiales, ovas) que YA NI RESUELVEN DNS (v58): botones muertos.
// La perla del censo: fichas de PELÍCULAS con un ARCHIVO suelto de
// MediaFire (/file/<clave>/, ?<clave> o /download/<clave>) que el
// plugin ignoraba porque solo conocía carpetas — la página del
// archivo ya se sabe abrir desde la 0.6.28, así que se cosechan las
// claves y cada una es una «Película» (o «Parte N» si son varias).
// Y el aviso honesto aprendió a dar nombre y apellido: dice QUÉ
// servicios usa esa ficha (TeraBox, FireLoad, Mega…) y avisa cuando
// sus servidores propios están caídos. Sin hosts nuevos → Kino no
// pide re-aprobación.
//
// v0.6.31 «El galerista» — el teléfono validó la 0.6.30: los pósters
// del Directorio A-Z SÍ salen, pero Kino los pide TODOS de golpe
// (~230 en el log) y el grifo de 14 por ventana los dejó grises a
// montones; y algunos og:image pesan más de los 256 KB de Kino
// («la imagen no llegó (status 200)»). La sonda v54/v55 encontró la
// vía barata que la v52 buscaba: _fields=slug,title,_links trae el
// wp:featuredmedia de cada ficha (40 IDs por página) y media?include=
// devuelve las 40 con source_url y media_details.sizes (medium
// ~212x300 y ~20 KB) — DOS peticiones por página visten las 40
// tarjetas, y el póster viaja como URL directa (Kino la carga solo,
// sin gastar presupuesto del plugin: la sonda midió que az sirve las
// imágenes sin Referer). El handle «az-poster-» queda de salvavidas
// solo para fichas sin featured media (con su grifo), y cuando su
// og:image pese de más se reintenta con la variante pequeña que
// declara la propia ficha. Además: la portada se guarda 10 minutos
// en kino.storage (el Inicio repetido no gasta peticiones) y el
// estado de la pantalla se arma con guarda de tamaño (12/8/6/4
// tarjetas por riel) para no pasarse de los 64 KB de Kino — sospecha
// del Inicio en blanco.
//
// v0.6.30 «El retratista» — el teléfono validó la 0.6.29: el Directorio
// A-Z lista las 1831 fichas, pero las tarjetas salen GRIS (el wp-json
// no trae imágenes) y el usuario lo preguntó de una vez. La sonda v52
// buscó la vía barata y no hay: media?parent= devuelve [] (las portadas
// no viajan como adjuntos) y el _embed se muere con _fields (WP lo
// vacía). Pero cada ficha declara su og:image — así que la tarjeta
// viaja con un handle propio («az-poster-<slug>») y image() resuelve
// la cadena ficha → og:image → bytes, con el mapa slug→og:image
// guardado en kino.storage y un grifo de 14 pósters por ventana de
// 10 minutos para no reventar el tope de 60 peticiones de Kino
// (lección de la 0.6.25). En la fila de portada de «Todas» las
// tarjetas van sin póster (allí el presupuesto es compartido); en
// la sección propia de az y en las páginas del directorio, sí.
// Y el mismo turno curó el otro reclamo: las fichas que «no cargan»
// (Bungaku Shoujo Memoire/Oyatsu/Movie, Eiyuu Kaitai) no están
// rotas — sus botones van a FireLoad con URL /d<hash>/ (página de
// archivo, no carpeta: sonda v53), al Server Az premium o a un
// ovas.az-animex.com que ya ni resuelve DNS. El detector de nubes
// ahora las reconoce TODAS (fireload con cualquier ruta, ovas) y
// dan el aviso honesto; y si una ficha de verdad no trae botones,
// el log confiesa cuántos encontró.
//
// v0.6.29 «El bibliotecario» — el usuario echó de menos títulos: la
// búsqueda de «grisaia no kajitsu» no lo encontró y en la web sí
// está (sonda v51: el ?s= de WordPress SÍ lo lista y azTarjetas
// peina esa página bien — el fallo del teléfono fue de la petición
// viva, así que la búsqueda gana un espejo de rescate). Pero la
// queja de fondo era CIERTA: az publica 1831 fichas (wp-json
// X-WP-Total, sonda v51) y el plugin solo enseñaba 7 filas de
// género (~140 tarjetas). La cura: el REST API de WordPress está
// ABIERTO (wp-json/wp/v2/posts con slug y título, orderby=title
// A-Z, 40 por página, 46 páginas) → nueva fila «Directorio A-Z»
// que pagina el catálogo COMPLETO de az; los géneros crecen de 7
// a 17 (escolar, harem, misterio, aventura, sobrenatural, ciencia
// ficción, mecha, superpoderes, psicológico y deportes — az tiene
// 44); y las tarjetas de búsqueda/género leen el kind de verdad
// del <li> (tipo-pelicula → película). Sin hosts nuevos: wp-json
// vive en www.az-animex.com, ya aprobado.
//
// v0.6.28 «El archivista» — el teléfono dio el visto bueno a la 0.6.27
// (Monogatari reproduce vía rentry) y el usuario pidió la búsqueda
// general: la sonda v49 recorrió ~140 fichas de az y las clasificó.
// Resultado: multilink (22%) y rentry ya funcionan; el resto vive
// tras TeraBox (API con muro de login: errno 140 en todos los
// dominios — se descartó tras luchar), el Server Az (AList con
// invitados desactivados: 401 «Guest user is disabled» — es el
// servicio premium de az), MultiUp (espejos de descarga premium,
// nada reproducible), FireLoad (YetiShare con lista AJAX de
// parámetros esquivos) o Filemoon suelto. La excepción dorada:
// MEDIAFIRE — las fichas viejas (2021–2023, como Bakemonogatari)
// enlazan una carpeta cuya API PÚBLICA lista los .mp4 por episodio
// sin pedir cuenta, y la página de cada archivo trae el enlace
// directo download####.mediafire.com en crudo (v50): carpeta →
// get_content → página del archivo → .mp4 directo. Y el aviso honesto
// ahora reconoce TODOS los mensajeros no soportados (TeraBox,
// Server Az, Filemoon suelto, MultiUp, FireLoad) en vez de fingir
// «sin descargas». mediafire.com entra al manifest: Kino pedirá
// re-aprobación una vez al actualizar.
//
// v0.6.27 «El mensajero» — el teléfono juzgó la 0.6.26 y dio su
// veredicto: «Todas» cargó, az reproduce… pero algunas fichas nuevas
// (Monogatari Second Season, Kimi no Koto ga Daidaidaidaidaisuki)
// caían con «ficha sin descargas». La sonda v48 halló al culpable: az
// cambió de mensajero — las fichas de oct 2026+ ya no traen el botón
// mirrored.to/multilinks/ en crudo; su «Mirrored» apunta a un paste de
// rentry.co que lista los files/<FID>/…mp4_links de siempre, uno por
// episodio (26 en Monogatari). Misma cadena después del paste, otro
// cartero: se lee rentry crudo primero y el espejo r.jina como respaldo.
// Y las fichas que solo ofrecen TeraBox o el Server Az (app JavaScript,
// ilegible sin navegador) ahora lo DICEN en el mensaje honesto en vez
// de fingir «sin descargas». rentry.co entra al manifest: Kino pedirá
// re-aprobación una vez al actualizar.
//
// v0.6.26 «Sesenta y no una» — la 0.6.25 murió en el teléfono: al
