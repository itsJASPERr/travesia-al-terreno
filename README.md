# Travesía al Terreno

Abrí [Travesía al Terreno](https://itsjasperr.github.io/travesia-al-terreno/) para planificar el precio del terreno, la seña, las cuotas y el aporte de cada parte. Los dos planes iniciales usan datos ficticios. Podés seguir trabajando con los planes guardados en tu navegador o ingresar con Google en **Mis planes** para guardarlos en tu cuenta.

Usá **Guardar** en el encabezado para guardar el plan actual. Si todavía no tiene nombre, elegilo en **Mis planes**. El borrador se guarda a medida que editás y el autoguardado del plan con nombre se ejecuta cada 30 segundos. El ícono junto al nombre muestra el estado y permite consultar el último guardado. Para volver a un plan, elegí **Cargar** junto a su nombre.

Usá **Fijar** en **Mis planes** para abrir un plan desde el encabezado. Ahí también podés ver qué plan está activo y si el borrador se guardó. Al editar un reparto, podés trabar hasta dos aportes con el candado para que conserven su monto al mover los deslizadores.

## Importar planes locales

En el navegador donde los guardaste, abrí **Mis planes**, ingresá con Google y abrí **Importar planes de este navegador**. Marcá los planes que querés copiar y elegí **Importar seleccionados**. Se conservan las copias locales y se omiten los nombres que ya existen en tu cuenta.

Para traer planes de otro navegador, elegí **Exportar planes locales** en el navegador original. Desde tu sesión de Google en el planificador, seleccioná ese archivo y marcá los planes que querés importar.

## GitHub Pages

Para publicar una actualización, ejecutá **Publicar en GitHub Pages** desde **Actions**, en la rama `main`. El flujo publica `index.html` y `firebase-plans.js`. Los planes de cada cuenta se guardan en Cloud Firestore con acceso restringido a su propietario mediante `firestore.rules`.
