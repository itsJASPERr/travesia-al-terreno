# Travesía al Terreno

Abrí [Travesía al Terreno](https://itsjasperr.github.io/travesia-al-terreno/) para planificar el precio del terreno, la seña, las cuotas y el aporte de cada parte. Los dos planes iniciales usan datos ficticios. Podés seguir trabajando con los planes guardados en tu navegador o ingresar con Google en **Mis planes** para guardarlos en tu cuenta.

Usá las pestañas de **Espacio de trabajo** para cambiar entre tus planes personales y los de tus grupos. Elegí una pestaña de **Plan** o hacé clic en su título en **Mis planes**. En el celular, deslizá las filas horizontalmente para ver más pestañas.

Usá **Guardar** en el encabezado para guardar el plan actual. Si el borrador todavía no tiene nombre, se abre un cuadro para nombrarlo. El botón junto a las pestañas de **Plan** guarda una copia con otro nombre. El borrador se guarda a medida que editás y el autoguardado del plan con nombre se ejecuta cada 30 segundos.

Hacé clic en el nombre de un plan guardado en el encabezado para cambiarlo. Confirmá con Enter o el botón de guardar el nombre. El plan conserva sus datos y su acceso fijado. **Nuevo plan** crea un plan vacío en el espacio que estés usando y le pone un nombre inspirado en un animal fantástico.

Usá **Fijar** en **Mis planes** para abrir un plan desde el encabezado. Ahí también podés ver qué plan está activo y si el borrador se guardó. Al editar un reparto, podés trabar hasta dos aportes con el candado para que conserven su monto al mover los deslizadores.

Para borrar un plan guardado, elegí **Eliminar** junto al plan en **Mis planes** y confirmá. Si lo estabas editando, los cambios pendientes quedan como borrador sin nombre. En un grupo, solo la persona que lo creó puede eliminar planes compartidos.

## Importar planes locales

En el navegador donde los guardaste, abrí **Mis planes**, ingresá con Google y abrí **Importar planes de este navegador**. Marcá los planes que querés copiar y elegí **Importar seleccionados**. Se conservan las copias locales y se omiten los nombres que ya existen en tu cuenta.

Para traer planes de otro navegador, elegí **Exportar planes locales** en el navegador original. Desde tu sesión de Google en el planificador, seleccioná ese archivo y marcá los planes que querés importar.

## Grupos y planes compartidos

Abrí **Grupos** desde el menú e ingresá con Google. Elegí **Crear grupo** o seleccioná uno existente. Usá **Invitar** y **Miembros** para dar o quitar acceso por correo. El grupo aparece cuando la otra persona entra con esa cuenta de Google.

En **Planes**, podés abrir, crear o fijar un plan compartido, o elegir **Copiar plan personal**. La copia conserva el plan personal y se omite si el grupo ya tiene un plan con ese nombre. El nombre del grupo aparece en el encabezado cuando editás un plan compartido. **Planificador** vuelve al plan que estabas editando y **Mis planes personales** vuelve a tu espacio personal.

La dirección del navegador identifica el grupo y el plan abiertos. Al recargar se reabre el mismo plan y se retoma el borrador de ese navegador si lo hay. Podés compartir la dirección de un plan de grupo con quienes ya tengan acceso. Los enlaces de planes locales se abren en el navegador donde los guardaste.

## GitHub Pages

Para publicar una actualización, ejecutá **Publicar en GitHub Pages** desde **Actions**, en la rama `main`. El flujo publica `index.html` y `firebase-plans.js`. `firestore.rules` restringe el acceso a cada plan personal a su propietario y a cada plan de grupo a sus miembros.
