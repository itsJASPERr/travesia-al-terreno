# Travesía al Terreno

Abrí [Travesía al Terreno](https://itsjasperr.github.io/travesia-al-terreno/) y elegí la tarjeta **Mis planes personales** en **Tus grupos**. Sin iniciar sesión podés crear y abrir planes de este navegador. Si ingresás con Google desde **Cuenta**, esa tarjeta muestra los planes de tu cuenta y aparecen también tus grupos compartidos. El borrador inicial del planificador usa datos ficticios.

Elegí un plan de la lista para abrir el planificador. La flecha del encabezado vuelve a la lista de planes de su grupo, y el menú de la derecha reúne las acciones del plan.

Tocá **Sin nombre** en el encabezado para nombrar el borrador. El borrador se guarda a medida que editás y el autoguardado del plan con nombre se ejecuta cada 30 segundos. Tocá el indicador junto al nombre para ver el estado del guardado. En **Acciones del plan**, elegí **Guardar una copia** para conservar una versión con otro nombre.

Elegí el nombre de un plan guardado en el encabezado para abrir el cuadro de edición. Confirmá con Enter o el ícono de guardar el nombre. El plan conserva sus datos y su acceso fijado. **Nuevo plan** crea un plan vacío en el espacio que estés usando y le pone un nombre inspirado en un animal fantástico.

Usá **Fijar** para agregar un plan a **Planes fijados** en el menú. Desde cualquier pantalla podés abrir tus planes personales fijados y los de los grupos a los que tenés acceso. En el menú del planificador también podés consultar el estado del guardado. Al editar un reparto, podés trabar hasta dos aportes con el candado para que conserven su monto al mover los deslizadores.

Para borrar un plan guardado, elegí **Eliminar plan** en **Acciones del plan** y confirmá. Si lo estabas editando, los cambios pendientes quedan como borrador sin nombre. En un grupo, solo la persona que lo creó puede eliminar planes compartidos.

## Importar planes locales

En el navegador donde los guardaste, ingresá con Google, abrí **Cuenta** al pie del menú y elegí **Importar planes locales**. Marcá los planes que querés copiar a tu cuenta personal y elegí **Importar seleccionados**. Se conservan las copias locales y se omiten los nombres que ya existen en tu cuenta.

Para traer planes de otro navegador, elegí **Exportar planes locales** desde el menú de cuenta o desde **Acciones del plan** si todavía no ingresaste. Luego seleccioná el archivo en **Importar planes locales**.

## Grupos y planes compartidos

Elegí una tarjeta en **Tus grupos** para abrir su lista de planes. Los grupos compartidos tienen las pestañas **Planes** y **Miembros**. Para volver a Inicio, usá la flecha del encabezado en el celular o el enlace **Tus grupos** en el detalle. Con una sesión iniciada, el ícono **Crear grupo** en Inicio abre el formulario de creación.

Si administrás un grupo, elegí **Invitar** en su tarjeta o en el detalle. Ingresá el correo de Google de la persona, creá la invitación y usá **Copiar enlace** para compartirla. La persona abre el enlace con ese correo y puede aceptar o rechazar. Al aceptar, obtiene acceso al grupo y a sus planes.

Desde **Invitar → Enlace abierto** también podés crear y copiar un enlace reutilizable. Cualquier persona con el enlace puede ingresar con Google y aceptar para sumarse al grupo. Usá **Revocar enlace** para impedir nuevas incorporaciones. Quienes ya aceptaron conservan el acceso y pueden gestionarse desde **Miembros**.

En **Miembros**, cada persona aparece una vez junto con su estado. Desde una fila **Pendiente** podés copiar o revocar el enlace. Usá **Reactivar** en una fila **Revocada** para volver a **Pendiente** con un enlace nuevo. Si la persona ya tiene acceso, usá **Quitar acceso** en su fila.

En **Planes**, podés abrir o fijar un plan compartido. Usá **Nuevo plan** o **Copiar plan** en el encabezado del grupo. La copia conserva el plan personal y se omite si el grupo ya tiene un plan con ese nombre. **Planificador**, en el menú, vuelve al plan que estabas editando.

La dirección del navegador identifica el grupo y el plan abiertos. Al recargar se reabre el mismo plan y se retoma el borrador de ese navegador si lo hay. Podés compartir la dirección de un plan de grupo con quienes ya tengan acceso. Los enlaces de planes locales se abren en el navegador donde los guardaste.

## GitHub Pages

Para publicar una actualización, ejecutá **Publicar en GitHub Pages** desde **Actions**, en la rama `main`. El flujo publica `index.html`, `firebase-plans.js` y `invitation-landscape.jpg`. Las reglas en `firestore.rules` protegen los planes y las invitaciones. Publicá esas reglas en el proyecto de Firebase antes de publicar el cambio de invitaciones en GitHub Pages.
