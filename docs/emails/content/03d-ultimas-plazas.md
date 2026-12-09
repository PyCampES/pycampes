---
# Lo que ve quien recibe el email
subject: "⏳ PyCamp ${year}: quedan pocas plazas"
preheader: "Últimas plazas para el PyCamp ${year}. Si piensas venir, cuanto antes mejor."
reason: "Recibes este email porque te suscribiste a la newsletter de PyCamp España en nuestra web."

# Cuándo y a quién se envía (lo usa npm run emails:schedule)
audience: "${not_registered_segment}"
days_before_event: "35"
send_time: "18:00"

# Documentación interna (no aparece en el email)
trigger: "Journey No inscritos (email 5 de 5): unos 60 días después de la apertura (03), solo a quien todavía no se inscribió. Si se agotan las plazas antes, borra esta campaña en Sender."
---

# Últimas plazas ⏳

¡Hola! 👋

Este es el último email que te mandamos sobre la inscripción: **quedan pocas plazas para el PyCamp ${year}**. La inscripción sigue abierta mientras haya sitio, pero si piensas venir, cuanto antes te inscribas, mejor: nos ayuda a organizar las habitaciones, las comidas y el PyBus.

- 📅 Fechas: **${dates}**
- 🏡 Lugar: **${venue}**
- 🎟️ Precio: **${price}**

No lo dejes para el último momento:

[[Inscribirme]](${registration_form_url})

Si ya te inscribiste y todavía no te llegó tu código para comprar la entrada, no te preocupes: lo estamos procesando y te escribiremos en breve.

Y si este año no puedes, no pasa nada: seguirás recibiendo la newsletter y te avisaremos de la próxima edición. 🤗

¡Ojalá nos veamos en el PyCamp! 🏕️
