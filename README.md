# Travesía al Terreno

Abrí [Travesía al Terreno](https://itsjasperr.github.io/travesia-al-terreno/) y elegí la tarjeta **Mis planes personales** en **Tus grupos**. Sin iniciar sesión podés crear y abrir planes de este navegador. Si ingresás con Google desde **Cuenta**, esa tarjeta muestra los planes de tu cuenta y aparecen también tus grupos compartidos. El borrador inicial del planificador usa datos ficticios.

Usá las pestañas de **Espacio de trabajo** para cambiar entre tus planes personales y los de tus grupos. Elegí una pestaña de **Plan** para cargarlo. En el celular, deslizá las filas horizontalmente para ver más pestañas.

Usá el ícono **Guardar plan** en el encabezado para guardar. Si el borrador todavía no tiene nombre, se abre un cuadro para nombrarlo. En **Acciones del plan**, junto a las pestañas, podés guardar una copia con otro nombre. El borrador se guarda a medida que editás y el autoguardado del plan con nombre se ejecuta cada 30 segundos.

Elegí el nombre de un plan guardado en el encabezado para cambiarlo. En el celular se abre un cuadro de edición. Confirmá con Enter o el ícono de guardar el nombre. El plan conserva sus datos y su acceso fijado. **Nuevo plan** crea un plan vacío en el espacio que estés usando y le pone un nombre inspirado en un animal fantástico.

Usá **Fijar** en **Acciones del plan** para abrir ese plan desde el encabezado. Ahí también podés ver qué plan está activo y si el borrador se guardó. Al editar un reparto, podés trabar hasta dos aportes con el candado para que conserven su monto al mover los deslizadores.

Para borrar un plan guardado, elegí **Eliminar plan** en **Acciones del plan** y confirmá. Si lo estabas editando, los cambios pendientes quedan como borrador sin nombre. En un grupo, solo la persona que lo creó puede eliminar planes compartidos.

## Importar planes locales

En el navegador donde los guardaste, ingresá con Google, abrí **Cuenta** al pie del menú y elegí **Importar planes locales**. Marcá los planes que querés copiar a tu cuenta personal y elegí **Importar seleccionados**. Se conservan las copias locales y se omiten los nombres que ya existen en tu cuenta.

Para traer planes de otro navegador, elegí **Exportar planes locales** desde el menú de cuenta o desde **Acciones del plan** si todavía no ingresaste. Luego seleccioná el archivo en **Importar planes locales**.

## Grupos y planes compartidos

Elegí una tarjeta en **Tus grupos** para abrir el detalle en **Planes**. Los grupos compartidos también tienen la pestaña **Miembros**. El enlace **Tus grupos**, encima del nombre del grupo, vuelve a Inicio. Con una sesión iniciada, el ícono **Crear grupo** del encabezado abre el formulario de creación.

Si administrás un grupo, elegí **Invitar** en su tarjeta o en el detalle. Ingresá el correo de Google de la persona, creá la invitación y usá **Copiar enlace** para compartirla. La persona abre el enlace con ese correo y puede aceptar o rechazar. Al aceptar, obtiene acceso al grupo y a sus planes.

Desde **Invitar → Enlace abierto** también podés crear y copiar un enlace reutilizable. Cualquier persona con el enlace puede ingresar con Google y aceptar para sumarse al grupo. Usá **Revocar enlace** para impedir nuevas incorporaciones. Quienes ya aceptaron conservan el acceso y pueden gestionarse desde **Miembros**.

En **Miembros**, cada persona aparece una vez junto con su estado. Desde una fila **Pendiente** podés copiar o revocar el enlace. Usá **Reactivar** en una fila **Revocada** para volver a **Pendiente** con un enlace nuevo. Si la persona ya tiene acceso, usá **Quitar acceso** en su fila.

En **Planes**, podés abrir, crear o fijar un plan compartido, o elegir **Copiar plan personal**. La copia conserva el plan personal y se omite si el grupo ya tiene un plan con ese nombre. **Planificador**, en el menú, vuelve al plan que estabas editando. Desde **Espacio de trabajo**, podés cambiar a **Mis planes personales**.

La dirección del navegador identifica el grupo y el plan abiertos. Al recargar se reabre el mismo plan y se retoma el borrador de ese navegador si lo hay. Podés compartir la dirección de un plan de grupo con quienes ya tengan acceso. Los enlaces de planes locales se abren en el navegador donde los guardaste.

## GitHub Pages

Para publicar una actualización, ejecutá **Publicar en GitHub Pages** desde **Actions**, en la rama `main`. El flujo publica `index.html` y `firebase-plans.js`. Las reglas en `firestore.rules` protegen los planes y las invitaciones. Publicá esas reglas en el proyecto de Firebase antes de publicar el cambio de invitaciones en GitHub Pages.
