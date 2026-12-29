# Paralelos

App para guardar planos, imágenes, 3D, documentos, notas y enlaces de los proyectos paralelos de Andrés. Este repositorio solo tiene el código; los datos están en un repositorio privado.

- App: https://handeress.github.io/Paralelos/ (`?demo`: datos inventados, no guarda).
- Formas de subir: botón Subir (varios a la vez), Foto, Nota o enlace; Compartir → Paralelos en Android (`share_target`, lo recibe `sw.js`); arrastrar o Ctrl+V en el PC; Claude con `herramientas/paralelos.py`; otra IA deja el archivo en el repositorio privado `Paralelos-buzon` (`<proyecto>/<archivo>`), el único donde tiene permiso. La app lo recoge con la llave de Andrés, lo sube a los datos y solo después lo borra del buzón. La app escribe ahí `LEEME.md` con las reglas y los proyectos. Lo dañado va a `_con-error/`.
- La app escribe solo `paralelos/app/` (`datos.json` y `archivos/<id>/`); Claude, solo `paralelos/claude/`. Las dos listas se unen ítem por ítem: gana el `mod` más nuevo; `borrados` evita que vuelva lo borrado.
- El estado y lo que sigue de cada proyecto no están aquí: su dueña es la pestaña "Proyectos paralelos" de la hoja Pendientes.
- Todo se guarda primero en el aparato y sube después. Máximo 40 MB por archivo; las fotos grandes bajan a 2600 px, lo demás queda idéntico.
- Los HTML (3D) se abren en un marco encerrado (`sandbox` sin `allow-same-origin`): no pueden leer la llave. No quitar eso. pdf.js 3.11.174 va incluido, con `isEvalSupported:false`.
- Prueba: `herramientas/pruebas/paralelos_app.py` en el repositorio de datos.
- En cada cambio: subir `VERSION` en index.html y `CACHE` en sw.js.

## Versiones
- 1.0 (27/12/2026): primera versión.
- 1.1 (27/12/2026): buzón para otra IA y botón que copia el texto para pegarle.
- 1.2 (27/12/2026): sin el botón que copiaba el texto para otra IA (lo pidió Andrés); el buzón sigue y sus instrucciones están en `paralelos/entrada/LEEME.md`.
- 1.3 (27/12/2026): buzón en un repositorio privado aparte, para que la otra IA no necesite permiso sobre los datos; su estado se ve en Ajustes.
- 1.4 (28/12/2026): el registro de uso cuenta solo tiempo activo.
