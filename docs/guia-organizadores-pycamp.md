# Guía para nuevas personas en el equipo organizador de PyCamp España

---

## 1. Introducción

Este documento está dirigido a personas que se están planteando sumarse al equipo organizador del PyCamp España. El objetivo es doble: por un lado, transmitir la filosofía y la dinámica del evento; por otro, dar una idea concreta y honesta del trabajo que implica organizarlo, qué tareas existen, qué decisiones hay que tomar y dónde están guardados los recursos que han ido acumulándose durante las cinco ediciones anteriores.

No es un manual cerrado. Cada edición aporta mejoras y cosas que cambiar, y este documento debería evolucionar en la misma línea. Si encuentras algo desactualizado, incompleto o que merezca un matiz, modifícalo: forma parte de mantener viva la organización del evento.

### ¿Qué es un PyCamp?

El PyCamp consiste en alquilar un alojamiento tipo casa rural y juntarnos durante 4 días un grupo de entre 25 y 30 personas a programar y a divertirnos. Los asistentes proponen los proyectos open source en los que quieren trabajar (o ideas un poco locas que les apetece implementar) y el resto se anota para colaborar. Se acuerdan slots de tiempo para cada proyecto a lo largo de los días, y cada persona elige en qué slots participa. Esa dinámica se mantiene durante mañana, tarde y, si se anima, también la noche.

Durante esos 4 días todos desayunamos, comemos, cenamos y dormimos en el mismo lugar. Eso elimina las distracciones de la rutina diaria y hace que se generen muchísimas conversaciones, colaboraciones y amistades en torno al código y al fuego del campamento. El espíritu es comunitario: nadie llega como alumno o como ponente, todos llegamos a programar juntos.

### Filosofía y por qué importa

Hay tres ideas que se repiten entre quienes han organizado las ediciones anteriores y que conviene tener presentes desde el principio:

- **Es un evento de comunidad, no un evento corporativo.** Los sponsors son bienvenidos y muy útiles para abaratar la entrada, pero el PyCamp no se diseña como una feria de empresas ni gira en torno a ellas.
- **Es inclusivo en cuanto a niveles.** Aunque no hay talleres formales para aprender a programar, alguien con conocimientos básicos de Python puede aprovecharlo enormemente trabajando codo a codo con gente de mucha experiencia.
- **La organización no propone los proyectos.** Las actividades de hack las traen los propios asistentes; lo que la organización hace es construir el entorno (lugar, comidas, conectividad, código de conducta, dinámicas) para que esas colaboraciones puedan ocurrir.

### Ediciones realizadas

PyCamp nació en Argentina, donde lleva más de una década celebrándose. La primera edición en España fue en 2022. Estos son los venues de las ediciones realizadas hasta ahora:

- **2022** · El Bosc de La Massana (Vilablareix, Girona) — primera edición en España.
- **2023** · El Bosc de La Massana — repetimos venue tras la buena experiencia de la primera edición.
- **2024** · Casa de Colonies Aiguaviva (Guixers, Lleida) — cambio a zona pirenaica.
- **2025** · Granja Escuela Encinar de Escardiel (Castilblanco de los Arroyos, Sevilla) — primer año en Andalucía.
- **2026** · Granja Escuela Encinar de Escardiel — repetimos venue tras una buena experiencia el año anterior.

Repetir venue de un año a otro es una pauta que ya se ha dado dos veces (2022→2023 y 2025→2026) por la misma razón: encontrar un buen lugar es una de las tareas más costosas de la organización, y volver a uno conocido elimina mucha incertidumbre. El cambio se ha planteado cuando el equipo organizador se ha movido de zona geográfica.

---

## 2. Equipo organizador y dinámica de trabajo

El equipo organizador es pequeño y voluntario. En las últimas ediciones lo hemos sostenido entre 3 y 5 personas con tareas repartidas, apoyadas por la asociación Python España (Junta Directiva y Tesorería). Durante el evento se suman personas voluntarias, normalmente asistentes, para tareas concretas como sacar fotos, gestionar el coffee break o ayudar con el comedor.

### Repositorio de tareas y herramientas

Toda la organización vive en unos pocos sitios bien identificados. Cuando entres al equipo, pide acceso a estos recursos:

- **Trello**: tablero por edición (ej. *PyCamp 2026*). Cada tablero se duplica del año anterior y se va adaptando.
- **Google Drive del equipo organizador**: contiene la checklist del venue, presupuestos, formularios y diseños de carteles.
- **Email de gestión del PyCamp**: se usa para todas las comunicaciones con venue, transporte, sponsors, asistentes y la PSF/EPS.
- **Web pública**: [pycamp.es](https://pycamp.es). El código está en [github.com/PyCampES/pycampes](https://github.com/PyCampES/pycampes). En 2026 se rehízo desde cero con Olga, con diseño en Figma. Se publica con Read the Docs y cada edición queda en su propia URL: `pycamp.es/2025/`, `pycamp.es/2026/`, etc.
- **Newsletter en [Sender.net](https://www.sender.net/)**: para anuncios masivos de fecha, venue y apertura de entradas. La cuenta es `info@pycamp.es`.
- **Grupo de Telegram de organizadores** y, por separado, **grupo de Telegram de asistentes** (se crea cada edición).

### Cómo está estructurado el tablero de Trello

El tablero está pensado para que cualquier persona pueda entrar y ver, en un golpe de vista, qué hay pendiente y qué información clave está disponible. Las listas que usamos son siempre las mismas, edición tras edición:

| Lista | Para qué sirve |
|---|---|
| **Info** | Tarjetas de referencia que se consultan a lo largo de toda la organización: datos fiscales de Python España, datos y contrato del venue (con la reserva, la proforma y los justificantes de pago adjuntos), datos de transporte, presupuesto general. No se mueven nunca de aquí. |
| **Importantes** | Tareas que necesitan atención prioritaria del equipo en una semana concreta. Se usa para tener foco en reuniones. |
| **Tareas** | Backlog general de cosas por hacer: compras, impresiones, kit higiénico, carteles, etc. |
| **Sponsor** | Empresas a contactar para patrocinio. Una tarjeta por empresa (ej. APSL, Kaleidos, TravelPerk, Arrow). |
| **Progreso** | Tareas que están actualmente en marcha y a medio hacer. |
| **Durante el Evento** | Recordatorios para los días del evento: charla de bienvenida, foto grupal, juegos colaborativos, charla de cierre, agradecimiento a voluntarios. |
| **Luego del evento** | Cierre de la edición: post mortem, reporte a la EPS/PSF, encuesta a participantes, freezar la web del año, etc. |
| **Hecho** | Archivo de tareas terminadas. Suele ser la lista más larga al final del ciclo. |

> **Consejo:** cuando arranca una nueva edición, se suele duplicar el tablero del año anterior. Eso traslada todas las tarjetas con sus descripciones, checklists y enlaces, y se va vaciando lo que ya no aplica. Sigue siendo de lejos la forma más rápida de no olvidarse de tareas pequeñas que aprendimos en años anteriores.

### Roles típicos dentro del equipo

No usamos títulos formales, pero en la práctica las tareas suelen agruparse en estos cinco bloques. Una misma persona puede llevar uno o varios:

- **Venue**: búsqueda, visita, contrato, comunicación durante el año, restricciones alimentarias, distribución de habitaciones.
- **Transporte (PyBus)**: solicitud de presupuestos, reserva, comunicación de horarios y paradas a los asistentes.
- **Web, comunicación y newsletter**: actualización de la web pycamp.es, newsletter en Sender.net, anuncios en redes sociales y en la web de Python España.
- **Presupuesto y sponsors**: hoja de cálculo del presupuesto, contacto con empresas patrocinadoras, gestión del grant de la EPS o PSF, coordinación con la Tesorería de Python España.
- **Contenido del evento**: charlas de bienvenida y cierre, juegos colaborativos, encuestas, voluntarios durante el evento.

---

## 3. Cómo es el evento por dentro

Antes de entrar en la búsqueda del venue conviene tener claro cómo se desarrollan los días del PyCamp, porque muchos requisitos del lugar derivan directamente de esta dinámica.

### Fechas posibles

Solo hay **dos fechas posibles** en el calendario en las que se celebra el PyCamp, y la elección entre ellas es lo primero que se decide cada edición:

- **El fin de semana del puente del 1 de mayo** (Día del Trabajador).
- **El fin de semana de Semana Santa.**

La razón es la misma que motiva la estructura de 4 días: queremos un puente con un día festivo entre semana, de forma que los asistentes solo tengan que pedir un día libre en su trabajo para venir. Estos son los dos puentes naturales del calendario español que cumplen ese requisito y caen en una época del año con buen tiempo y precios razonables de alojamiento.

Esta restricción es importante tenerla en cuenta desde el principio porque condiciona toda la búsqueda de venue: hay que filtrar por disponibilidad en una de esas dos ventanas, y reservar con bastante antelación porque son fechas muy demandadas.

### Estructura general de los días

Tomamos 4 días, normalmente combinando un fin de semana, un día festivo y un día laborable, para que los asistentes solo tengan que pedir un día libre en su trabajo. La llegada es a primera hora del primer día, y la salida a media tarde del último. Una organización típica de cada día es la siguiente:

| Horario | Actividad |
|---|---|
| 08:00 – 10:00 | Desayuno autoservicio, gente desayunando a su ritmo. |
| 10:00 – 13:00 | Hack: trabajo en proyectos en los slots acordados. |
| 13:00 – 14:30 | Comida. |
| 14:30 – 21:00 | Hack en bloques largos, con descansos para coffee break. |
| 21:00 – 22:00 | Cena. |
| 22:00 – … | Actividades de integración: juegos de mesa, karaoke de charlas, asado, sobremesas largas, hack nocturno para quien tenga energía. |

### Hack: el corazón del evento

El espacio de hack es el principal del PyCamp. Los proyectos los proponen los propios asistentes en la charla de apertura del primer día: pueden ser issues de un proyecto open source, prototipos nuevos, talleres de hardware, electrónica, e incluso actividades fuera del ordenador como caminatas o talleres no técnicos. Cada propuesta abre un slot, se vota brevemente y se reparten en la pizarra para los días siguientes. Varios proyectos pueden ocurrir en paralelo, y cada persona se mueve libremente entre los slots que le interesan.

### Actividades de integración

La parte social del evento es tan importante como la parte de código. Después de un día entero de hack, las dinámicas de integración relajan al grupo y crean comunidad. Algunas que se han probado y han funcionado en ediciones anteriores:

- **Karaoke de charlas**: cada persona presenta diapositivas que no ha visto antes, improvisando.
- **Juegos colaborativos** como dibujar en la espalda del compañero o origami guiado solo con instrucciones gráficas, hechos por equipos.
- **Asado / barbacoa** de una de las noches, normalmente la del sábado.
- **Foto grupal** en algún momento del último día completo.
- **Votación anónima al cierre** para elegir el "mejor proyecto" de la edición; el ganador se publica en pycamp.es como pequeño honor para el grupo. Las reglas son simples: el proyecto debe estar subido a la organización de PyCamp en GitHub y ser el más votado.
- **Feedback inmediato durante la charla de cierre**: un QR a un formulario anónimo de una sola pregunta ("PyCamp en una palabra"), mientras se está cerrando.

### Charla de bienvenida

La charla del primer día establece el tono del evento y conviene prepararla con cuidado. Estos son los temas que se han ido consolidando como imprescindibles a lo largo de las ediciones:

- Código de conducta (con QR a la versión completa en las impresiones).
- Responsabilidad sobre las pertenencias y los portátiles.
- Voluntarios de comedor y voluntarios con coche (afiche).
- Horarios de comida y mención del espacio de coffee break.
- Asado de la noche y menú con las comidas (afiche).
- Mantener los espacios limpios y la higiene personal.
- Política de fotos: preguntar quién no quiere salir.
- Si hay menores en el evento, mencionarlo.
- Política de fumadores (no fumar cerca de otras personas).
- Punto violeta y espacios de silencio.
- Presentación de proyectos y cómo se votan los slots.
- "Una idea, una responsabilidad": quien propone un proyecto se hace cargo de coordinarlo.
- Premios al mejor proyecto y agradecimientos (web, sponsors, voluntarios).

Como dinámica de presentación de cada asistente solemos pedir tres frases: por qué decidiste venir, cómo conociste el PyCamp y qué expectativas tienes.

---

## 4. Búsqueda del venue

Encontrar el lugar es la decisión más importante de la organización. Marca el presupuesto, define la experiencia del evento y, en gran medida, determina cuántas personas pueden asistir. Esta sección recoge cómo lo hemos hecho hasta ahora, qué páginas usamos, qué requisitos exigimos y cómo evaluamos cada candidato.

### Requisitos generales

Estos son los requisitos que el venue debe cumplir. Vienen de la propia dinámica del evento, no son negociables y conviene revisarlos antes de empezar a buscar:

- Capacidad para 25–30 personas durmiendo en el lugar, idealmente en camas individuales.
- **Exclusividad** del lugar durante los 4 días: no compartimos las instalaciones con otros grupos.
- Alejado de la ciudad y cerca de la naturaleza, pero accesible en autocar privado desde un punto razonable (aeropuerto, estación de tren).
- Comedor con capacidad para que las 30 personas coman a la vez.
- Salón de hack grande y, a poder ser, uno o dos salones secundarios para grupos pequeños trabajando en paralelo.
- Enchufes suficientes en los espacios comunes: cada participante trae su portátil, el cable de carga y a menudo monitores externos.
- **Tipo de sillas en el espacio de hack.** Conviene mirarlo antes de la visita y confirmarlo al visitar. Lo ideal es una **mezcla**: bancos corridos sin respaldo (suelen ser los que vienen con las mesas largas en casas de colonias y granjas escuela) funcionan bien para programar en grupo, pero cansan rápido al estar muchas horas sentado. Si además hay sillas individuales de plástico tradicionales disponibles, la gente puede alternar y mantener la espalda mejor durante los 4 días. Si solo hay bancos sin respaldo y no hay forma de conseguir sillas, conviene tenerlo en cuenta como un punto en contra del venue.
- Conexión a internet estable y aceptablemente rápida; este es habitualmente el punto crítico (ver más abajo).
- **Pensión completa con cocina propia en el lugar.** El venue tiene que proporcionar las comidas y cocinarlas in situ, no nos vale comida pre-cocinada que solo se caliente allí. Tiene que tener además capacidad de gestionar restricciones alimentarias (vegetarianos, veganos, intolerancias, alergias) sin que eso suponga preparar un plato distinto y peor para esas personas.
- Espacios alternativos al ordenador: zonas exteriores, sofás, barbacoa, futbolín, piscina, salón de juegos, etc. No son obligatorios, pero los buenos venues suelen ofrecer al menos algo de esto.

> **Sobre el internet:** si el lugar cumple casi todo pero el internet es muy débil, no descartes la opción inmediatamente. En 2025 alquilamos una antena Starlink Roam y montamos una red propia con un router TP-Link Deco prestado por la Junta Directiva de Python España. Esa solución se ha convertido en estándar, y por eso seguimos pagando esa subscripción durante los meses del evento. Es importante avisar a la Junta Directiva con tiempo para asegurarse de que la antena y el router estarán disponibles, y también acordarse de un cable de red largo para extender la cobertura desde donde llegue la antena.

### Páginas que hemos usado para buscar

La búsqueda suele empezar por casas rurales, casas de colonias y granjas escuela. Estas son las páginas que hemos usado en ediciones anteriores y cómo se diferencian entre sí:

| Página | Cuándo usarla |
|---|---|
| [escapadarural.com](https://www.escapadarural.com/) | Es la opción de cabecera para casas rurales en toda España. Filtra bien por número de personas y por región, y tiene fichas con muchas fotos. Casi todos los candidatos finales han salido de aquí en ediciones anteriores. |
| [tuscasasrurales.com](https://www.tuscasasrurales.com/) | Catálogo más enfocado a casas rurales tradicionales. Útil como alternativa cuando escapadarural se queda corto en una zona concreta. El buscador permite filtrar directamente por aforo (ej. 30 personas). |
| [hometogo.es](https://www.hometogo.es/) | Metabuscador que agrega resultados de varias plataformas. Sirve para descubrir lugares que no aparecen en las anteriores, pero conviene contrastar precios y políticas en la página original del proveedor. |
| [holidaylettings.co.uk](https://www.holidaylettings.co.uk/) | Plataforma británica que también lista alojamientos en España. Útil si la búsqueda en plataformas locales no da resultado, aunque algunos listings están pensados para turismo familiar y no encajan con un grupo de 30 personas. |
| [homeaway.es](https://www.homeaway.es/) | Se usó en la primera propuesta del 2020 para casas rurales en Cataluña. Hoy parte de su catálogo se ha consolidado en otras plataformas, así que conviene revisarla solo de forma complementaria. |
| **Granjas escuela** (búsqueda directa en Google) | No están bien indexadas en los buscadores de casas rurales, pero suelen tener exclusividad para grupos, pensión completa y aforo grande. El venue de 2025 y 2026 (Granja Escuela Encinar de Escardiel) se encontró así. Vale la pena buscar "granja escuela + provincia". |
| **Casas de colonias** (búsqueda directa en Google) | Equivalente catalán de las granjas escuela: alojamientos pensados para grupos grandes, normalmente con comedor y salones grandes. El venue de 2024 (Casa de Colonies Aiguaviva, en Lleida) era de este tipo. |

### Listado interno de candidatos

Cuando varias personas del equipo están buscando a la vez, conviene volcar los hallazgos en una hoja compartida. En 2025 mantuvimos esto en [un Google Sheet](https://docs.google.com/spreadsheets/d/18WwLGj0soZwmdBTe9HukS9gnLLFUUCMMJso4EsJt41s/edit?usp=sharing) con columnas para web, dirección, coordenadas, capacidad, distancia desde aeropuerto/estación, precio orientativo y notas. La plantilla se reutiliza cada año duplicándola.

### La visita al venue

Antes de firmar contrato es muy recomendable que visite el lugar al menos una persona del equipo. Las fotos de las webs casi nunca cuentan toda la historia: la velocidad de WiFi en cada espacio, la cantidad real de enchufes en el salón, la distancia entre habitaciones y comedor o el ruido entre estancias solo se entienden estando allí.

Cuando hay varios candidatos serios, vale la pena visitarlos todos antes de decidir. En la primera edición (2022) se visitaron tres venues distintos antes de elegir El Bosc de La Massana: El Moli de Riera ([molidelariera.com](http://www.molidelariera.com/)) y Casa del Diable ([caldiable.cat](http://caldiable.cat/)) eran los otros dos. Tener varias visitas con la misma checklist permite comparar de forma objetiva en lugar de quedarse con la primera buena impresión.

Para no olvidar nada en la visita usamos una checklist específica que se ha ido afinando con cada edición. Está disponible como PDF imprimible y como [Google Doc editable](https://docs.google.com/document/d/1o31l5zxcwfAqHP841xUSu8uAOGA7EyNjiqQf2gwCTLw/edit?usp=sharing). Conviene duplicarla y rellenarla por venue.

Resumen de lo que la checklist cubre y que no debe faltar en la visita:

- **Capacidad y fechas**: número mínimo y máximo de personas, fecha tentativa de reserva (4 días, 3 noches, ingreso por la mañana del primer día y salida a media tarde del último).
- **Exclusividad** y, si la hay, requisitos para conseguirla.
- **Servicio de alimentación**: pensión completa cocinada en el propio venue (desayuno, comida y cena), y cómo se gestiona para vegetarianos, veganos y alergias. Conviene confirmar explícitamente que la comida se cocina en el lugar y no es pre-cocinada que solo se calienta.
- **Espacios comunes interiores** (comedor, salón, auditorio, otros): aforo, número de enchufes, tipo de sillas (bancos corridos sin respaldo, sillas individuales de plástico, mezcla de ambos) y test de WiFi *en cada uno de ellos por separado*.
- **Espacios comunes exteriores**: mesas con sillas, mesas de pícnic.
- **Espacios con sofás** y cantidad de sofás en total.
- **Habitaciones**: número total, distribución por casa o módulo, número de camas (dobles y simples), si tiene baño privado o compartido. Si el venue está dividido en varias casas (como en Encinar de Escardiel), conviene anotar la distribución casa por casa.
- **Plano o croquis del lugar**: en la medida de lo posible, pedir al venue un plano de las instalaciones antes de la visita. Si no tienen plano, hacer un croquis a mano alzada con lo que se vea en la web y en Google Maps. Durante la visita, ese croquis se modifica y se completa con lo que se vea sobre el terreno: distancias reales entre habitaciones y comedor, ubicación de los enchufes, dónde llega bien el WiFi, dónde están los espacios al aire libre. El croquis final es muy útil después para asignar habitaciones y para que el resto del equipo se haga una idea del lugar sin haber estado.
- **Qué incluye el venue**: almohadas, sábanas/bajeras, mantas, toallas de baño.
- **Baños**: completos (ducha + inodoro), duchas separadas, sanitarios separados.
- **Cocina**: nevera disponible para los asistentes (mejor si está separada de la cocina del personal del venue), cafetera, hervidor de agua, microondas, agua del grifo potable.
- **Espacio de enfermería** en las instalaciones.
- **Parking**: número de plazas disponibles.
- **Espacios recreativos**: barbacoa, piscina, futbolín, salón de juegos.
- **Internet**: tipo de conexión (antena, cable o fibra), velocidad, posibilidad de contratar un plan mejor con el proveedor actual si la velocidad es baja.
- **Recorridos en vídeo sin cortes**: el primer día desde la entrada hasta cada espacio común; el recorrido habitual desde las habitaciones al comedor; y un recorrido por todas las habitaciones. Estos vídeos son fundamentales para que el resto del equipo, que normalmente no podrá ir a la visita, pueda opinar con criterio.

### Cómo diferenciar candidatos al decidir

Cuando ya hay dos o tres venues serios, suele tocar decidir entre ellos. Estas son las dimensiones donde más se ha jugado la decisión en ediciones anteriores:

- **Internet**: punto crítico. Si no llega fibra ni hay buena cobertura móvil, se necesita Starlink y eso añade coste y montaje el primer día.
- **Distribución de habitaciones**: si el lugar está dividido en varias casas, conviene saber si todas tienen baño dentro y si hay margen para separar a quien ronca.
- **Distancia desde un punto de transporte público accesible** (aeropuerto, estación de tren). Eso afecta directamente al precio del PyBus.
- **Régimen de comidas**: pensión completa con cocina propia del venue es lo que buscamos. La comida tiene que prepararse in situ, no servirnos pre-cocinada y recalentada. Si un venue solo ofrece esto último, se descarta.
- **Espacios comunes para programar en paralelo**: tres espacios pequeños son mucho mejores que uno grande, porque permiten trabajar varios proyectos sin pisarse el ruido.
- **Precio total y forma de pago**: lo habitual es un anticipo (entre el 30 % y el 50 %) al reservar y el resto cerca de la fecha del evento. La factura debe ir a nombre de la Asociación Python España.

### Después de la decisión

Una vez decidido el venue:

- Se firma el **contrato** y se adjunta a la tarjeta *Datos y contrato del venue* del Trello (lista *Info*), junto con la proforma.
- Se solicita el **pago del anticipo** a la Tesorería de Python España, y el justificante se adjunta a la misma tarjeta.
- Se completa esa tarjeta con web, dirección, teléfono fijo y móvil, nombre del contacto, mapa, plazos de pago y fianza.
- Se completan las fechas, el venue y el precio en `edition.toml` y se preparan los emails de la edición, siguiendo los pasos de [Cuando se confirmen las fechas de la edición](emails/README.md#cuando-se-confirmen-las-fechas-de-la-edición).
- Cerca del evento, se le envían al venue las **restricciones alimentarias** recogidas en el formulario de inscripción.
- Si hay alergias serias o casos especiales, se contacta directamente con el venue por email para confirmar que pueden gestionarlas.

---

## 5. Otros temas clave de la organización

Aunque el venue es el bloque más grande, hay varios temas paralelos que conviene conocer al menos a alto nivel.

### Transporte (PyBus)

Como los venues siempre están alejados de la ciudad, alquilamos un autocar privado para llevar a los asistentes desde un punto accesible (aeropuerto o estación de tren) hasta el venue, y de vuelta al final del evento. En las últimas ediciones hemos pedido presupuesto a varias empresas y hemos contratado a la más conveniente:

- **2022** · Autocars Calella (Cataluña) — salida desde Casa Milá / La Pedrera, Barcelona.
- **2023** · Autocars Calella (Cataluña).
- **2024** · Autocars Calella (Cataluña).
- **2025** · ROSABUS, S.L. (Sevilla).
- **2026** · ROSABUS, S.L. (Sevilla).

Al pedir presupuesto se define también el horario de ida y vuelta, que luego va a `edition.toml` (`pybus_*`) para el formulario de inscripción y los emails del PyBus. Los presupuestos (en PDF) se adjuntan a la tarjeta *Presupuesto PyBus* del Trello, y los datos de las empresas van en *Datos del transporte*. La factura siempre va a nombre de la Asociación Python España.

En la comunicación previa al evento siempre se ofrecen tres formas de llegar al venue: el PyBus, por medios propios o **compartiendo coche** con otras personas asistentes. El coche compartido no lo coordina la organización: lo organizan las propias personas asistentes en el grupo de Telegram de asistentes, y la organización solo lo menciona en los emails y en las FAQ de la web para que la gente sepa que puede hacerlo. Así se reduce la fricción para quien viene de zonas no cubiertas por el PyBus o no encaja en su horario, y se aprovechan mejor las plazas de quienes vienen en coche propio.

### Web, formularios y comunicaciones

- **Web pública**: pycamp.es, código en GitHub. Cada edición se actualiza con fechas, venue, precio, código de conducta, FAQ y proyectos pasados.
- **Formularios** en Google Forms para inscripción, becas, propuesta de proyectos y feedback. Cada año se copian a la carpeta de Drive de la edición. Sus textos están en el repositorio ([`docs/forms/`](forms/README.md)) y los datos de la edición (fechas, venue, PyBus) salen de `edition.toml`, así que de un año a otro solo cambian esos datos.
- **Newsletter** en [Sender.net](https://www.sender.net/) para anuncios masivos de fecha, venue y apertura de entradas. Para emails individuales (responder dudas concretas), usamos directamente Gmail; Sender es más cómodo para comunicaciones a muchas personas.
  - **Cuenta**: `info@pycamp.es`. Los emails salen desde `newsletter@pycamp.es`. Las dos direcciones (y cualquier otra `@pycamp.es`) se reenvían al Gmail del PyCamp mediante el reenvío de email de Namecheap, donde está el DNS del dominio.
  - **Grupos**: *Newsletter* tiene a todas las personas suscritas; *Asistentes AAAA*, a quienes vinieron a cada edición. Al empezar la organización de cada edición hay que crear el grupo del año; el workflow *Pagados* añade a cada persona cuando paga su entrada. Se usa para los emails previos al evento (¿Qué llevo?, PyBus, etc.) y, en las ediciones siguientes, para la preventa de entradas.
  - **Altas**: el formulario de la web (sección "Únete a nuestra comunidad") es un formulario incrustado de Sender que añade a las personas al grupo *Newsletter*. Su texto, colores y botón se cambian desde *Forms* en Sender, no en el código de la web.
  - **Checklist de cada edición**: los pasos del repositorio, Sender y Google Forms, en orden y con sus comandos, están en [`docs/checklist-edicion.md`](checklist-edicion.md).
  - **Emails**: todos están en el repositorio, en [`docs/emails/`](emails/). Hay un Markdown por email en `content/`, numerados en el orden en que se envían a lo largo de la edición, y los datos de la edición (fechas, venue, precio, enlaces) están en `edition.toml`. El HTML se genera con `npm run emails` y no se guarda en el repositorio. Las campañas (anuncio, apertura de entradas, ¿Qué llevo?, PyBus, etc.) se crean y programan en Sender con `npm run emails:schedule`; los emails de los workflows (bienvenida y pagos) se suben con el MCP de Sender desde Claude Code. Todo el detalle está en el [README de los emails](emails/README.md).
  - **Email de bienvenida**: un workflow de Sender lo envía automáticamente a cada persona que entra en *Newsletter*. Su texto está en [`00-bienvenida.md`](emails/content/00-bienvenida.md); si se cambia, se genera el HTML con `npm run emails` y se sube al paso del workflow con el MCP de Sender (ver el [README de los emails](emails/README.md#cambiar-un-workflow-con-el-mcp)).
- **Inscripción y pago**: la persona rellena el formulario de inscripción de Google. En Sender se le carga un cupón personal de [pretix.eu](https://pretix.eu/) y se cambia su *Estado* a `Inscrito`, lo que le envía el email con el código y, si no paga, los recordatorios hasta que vence la reserva (7 días). Cuando su compra aparece en pretix, su *Estado* pasa a `Pagado` y el workflow *Pagados* la añade al grupo *Asistentes AAAA*. El paso a paso está en el [README de los emails](emails/README.md#proceso-de-inscripción).
- **Anuncio de venta de entradas** se hace en este orden: preventa para quienes vinieron a ediciones anteriores (email a los grupos *Asistentes AAAA* y grupo de Telegram de asistentes anteriores), unos días después apertura general a la newsletter y, por último, redes sociales públicas (LinkedIn, Twitter/X, Instagram).
- **Web de Python España**: cada año hay que actualizarla para que aparezca el evento en curso. Se hace mediante un PR a [github.com/python-spain/web-ng](https://github.com/python-spain/web-ng).
- **Eventos en python.org**: se envía un email a Events PSF para que el evento aparezca en el listado oficial de eventos de la Python Software Foundation.
- **Anuncio en Read the Docs**: tienen un programa de [Community Ads](https://docs.readthedocs.io/en/latest/advertising/ethical-advertising.html) que aceptan eventos como el nuestro.

### Presupuesto y sponsors

El presupuesto se mantiene en una hoja de cálculo compartida (una por edición). Las grandes partidas son: venue, transporte, equipamientos varios, impresiones, kit higiénico y compras de coffee break.

Las fuentes de financiación, en orden de importancia histórica:

1. **Entrada de los asistentes** (cubre la mayor parte del presupuesto).
2. **Grant de la EuroPython Society**: se solicita a través de [europython-society.org/grants](https://www.europython-society.org/grants/). Tras el evento se envía un reporte.
3. **Grant de la Python Software Foundation**: en 2017 la PSF dio USD 750 a PyCamp Argentina. Seguimos las [guidelines de grants](https://www.python.org/psf/grants/) y ponemos en copia a `contacto@es.python.org`.
4. **Sponsors empresariales**: se contactan con un dossier (mantenido en Canva). Lista típica: APSL, Kaleidos, TravelPerk, Arrow.

### Seguro de responsabilidad civil

Lo gestiona la Junta Directiva de Python España. Al inicio de la organización conviene enviar un email a la Junta para confirmar que el evento queda cubierto por el seguro de la asociación.

### Datos fiscales para todas las facturas

Todas las facturas (venue, transporte, proyector, RollUp, supermercado, etc.) deben emitirse a nombre de:

- **Asociación Python España**
- **CIF**: G86766821
- **Dirección**: C/ Isaac Newton S/N, Edificio Naorte, local 11, Parc Bit — 07121, Islas Baleares, España
- **Email**: contacto@es.python.org

Cuenta bancaria para pagos en Triodos Bank: IBAN `ES18 1491 0001 2230 0008 5378`, BIC `TRIOESMMXXX`. Estos datos también están en la tarjeta *Datos Fiscales de Python España* en la lista *Info* del Trello, y se pueden consultar en la sección "Datos Adicionales" de [es.python.org/pages/hazte-socio.html](https://es.python.org/pages/hazte-socio.html).

### Voluntariado durante el evento

Aunque el equipo organizador es pequeño, durante los días del evento se reparte trabajo entre voluntarios (normalmente asistentes que se ofrecen). Las tareas típicas son:

- Sacar fotos cada día (asignación rotativa) y publicar con `#pycampes` en redes.
- Responsables del espacio de coffee break, fruta y reposición.
- Revisión de servicios (papel higiénico, jabón, etc.).
- Convocatoria a las horas de comida y organización del comedor.
- Gestión del PyBus y lista de viajeros.
- Voluntarios con coche para imprevistos o compras de última hora.

Antes del evento se hace una mini-reunión con los voluntarios para repartir tareas y resolver dudas.

### Material que llevamos los organizadores

Lista que ha quedado consolidada de cosas que la organización lleva o consigue prestadas (preferentemente sin comprar):

- Regletas eléctricas y adaptadores universales de enchufes.
- Equipo de audio / speaker bluetooth.
- Proyector (alquilado en Barcelona, ver tarjeta *Alquiler proyector* en Trello).
- AP WiFi, hubs, switches RJ45, routers (TP-Link Deco prestado por la Junta Directiva).
- Antena Starlink Roam y cable de red largo para extenderla.
- Pantalla, sábana blanca o lona para el proyector.
- Cable UTP largo para extender routers.
- Pizarra y rotuladores; marcadores indelebles para marcar las cosas propias.
- RollUp del PyCamp impreso.
- Kit higiénico para los baños comunes (toallitas, tampones, cepillo de dientes, pañuelos, tapones de oídos, canastito).
- Carteles impresos: nombre de cada habitación con sus ocupantes, espacio de coffee break, comedor con horarios, código de conducta, kit de higiene público, lista de asistentes, lista de proyectos propuestos.
- Compras de supermercado (coffee break / merienda) hasta un tope acordado dentro del equipo organizador, ya que lo pagamos y gestionamos nosotros (200 € en 2025).

---

## 6. Cierre de cada edición

Cuando termina el evento todavía quedan tareas durante un par de semanas. Estas son las que se han ido consolidando como rutina:

- **Encuesta a participantes**: se envía durante el último día, antes de que la gente se vaya, para asegurar que todos responden. Es anónima.
- **Email de agradecimiento**: la campaña `16-gracias` sale sola dos días después del evento, con los enlaces a las fotos y a la encuesta. Antes hay que completar `photos_url` y `survey_url` en `edition.toml`.
- **Grupo de asistentes para la preventa**: se añade el grupo *Asistentes AAAA* de la edición a `previous_attendees_groups` en `edition.toml`, para que esas personas reciban la preventa del año siguiente.
- **Devolver material alquilado o prestado**: proyector, antena Starlink.
- **Reporte a la EPS** (y a la PSF si hubo grant) con asistencia, fotos y resumen.
- **Post sobre el PyCamp** en el blog de Python España y/o pycamp.es.
- **Email a las personas becadas** invitándolas a escribir un artículo sobre su experiencia.
- **Post mortem del equipo**: cantidad de asistentes, presupuesto utilizado, proyectos involucrados, problemas clave en la organización.
- **Freezar la web del año**: en GitHub se crea una rama con el año (ej. `2026`) a partir de `main`, y en Read the Docs se activa como versión, que queda publicada en `pycamp.es/2026/`. `main` pasa a ser la web de la edición siguiente, y en Read the Docs se cambia la versión por defecto para que `pycamp.es` redirija a ella.
- **Página acumulativa de proyectos pasados** en pycamp.es: se añade el proyecto ganador de la votación.
- **Dar de baja la subscripción de Starlink** hasta el siguiente evento.

---

## 7. Aprendizajes del 2026 y mejoras para el 2027

Esta sección recoge cosas concretas que salieron del feedback de la edición 2026 y que el equipo organizador quiere probar o ajustar en la siguiente edición. Conviene revisarla al arrancar el ciclo de organización del año siguiente y arrastrar los puntos al Trello como tarjetas en *Tareas* o *Importantes* según prioridad.

### Comunicación previa al evento

- **Recordatorio sobre bebidas.** En 2026 nadie trajo bebidas para las noches y se notó. El año anterior se envió un mensaje informal al grupo de Telegram de asistentes y la gente trajo algo, y la dinámica de las noches funcionó mejor. Desde 2027 el recordatorio va en el email [`13-que-llevo`](emails/content/13-que-llevo.md) y en las FAQ de la web («¿Puedo llevar algo de comer o de beber?»), así que ya no hace falta acordarse de mandarlo. Si además se quiere repetir por Telegram, esta es la plantilla que funcionó:
  > *Friendly reminder: por las noches va a hacer calorcito y vamos a estar jugando juegos y demás en modo chill. Así que, si quieren, se pueden llevar unas cervecitas, un vinito o lo que les guste tomar. Seguramente durante el evento "haremos una vaquita" entre todos para ir a comprar algo al pueblo si nos hace falta, pero no sé qué tanta variedad habrá.*

### Dinámica del evento

- **Limitar el número de proyectos por persona.** En 2026 algunas personas se apuntaron a demasiados proyectos y eso fragmentó tanto su participación que no aportaban en ninguno. Para 2027 limitar a **2 o 3 proyectos por persona como máximo** durante la votación inicial.
- **Proyectos con pocos votos: que se junten y lo charlen.** Si un proyecto recibe muy pocos votos, se quita de los slots oficiales y se invita a las personas interesadas a juntarse y charlarlo entre ellas en un momento informal. Así no se ocupa espacio y tiempo con slots casi vacíos, pero quien quiera trabajar en ello sigue teniendo el espacio para hacerlo.
- **Mover las presentaciones finales de proyectos a la sobremesa del último día.** Al final del evento los asistentes muestran al resto qué hicieron durante el PyCamp. Probar moverlas a **después de comer del último día**, justo antes de la charla de cierre, en lugar de hacerlas por la mañana. La idea es que la gente llegue al momento de presentar con más calma y mejor energía, después de comer, en vez de empezar la mañana corriendo para terminar lo último de cada proyecto.

### Actividades nuevas para probar en 2027

- **Búsqueda del tesoro / hacking.** Preguntar a Nahuel si le apetece montar una actividad estilo búsqueda del tesoro orientada a hacking: hay que llegar a un lugar concreto investigando pistas, donde las pistas están escondidas en sitios geek (headers HTTP, un NFC tag pegado a un árbol, un QR en una habitación, etc.). Encaja muy bien con el espíritu del PyCamp y aprovecha el entorno físico del venue.
- **Hoja de actividades estilo Django Girls.** Una hoja con pequeñas misiones que la gente va completando durante los días del evento, parecida a las que se usaban en Django Girls. Ideas de misiones: encontrar a alguien que venga de una ciudad concreta, alguien que se llame Juan, publicar una foto del evento con `#pycampes`, conseguir que tres personas firmen tu hoja, etc. Funciona como rompehielos transversal a todo el evento, sobre todo para quien viene por primera vez y no conoce a nadie.

---

## 8. Por dónde empezar si te incorporas

Si has llegado hasta aquí y te apetece sumarte, lo más útil es:

1. Pedir acceso al **Trello del año en curso** y dar una vuelta entera leyendo las descripciones de las tarjetas: dan mucho más contexto del que parece.
2. Pedir acceso al **Drive del equipo** y al **email de gestión**.
3. Unirte al **grupo de Telegram de organizadores**.
4. Mirar en el Trello qué tarjetas están en *Importantes* o *Progreso* y elegir una con la que te sientas cómoda para empezar.
5. Si tienes dudas concretas, abrir una conversación en Telegram. La organización es informal y lo más eficiente es preguntar pronto.

Bienvenida o bienvenido al equipo. 🐍🏕️

---

*Sobre este documento:* la fuente es este archivo Markdown ([`docs/guia-organizadores-pycamp.md`](guia-organizadores-pycamp.md)); el PDF se genera a partir de él. Después de editarlo, regenera el PDF desde la raíz del repositorio con [uv](https://docs.astral.sh/uv/):

```
uv run --with markdown --with weasyprint python docs/build_pdf.py
```
