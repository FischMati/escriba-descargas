# Escriba Medical

Escriba Medical transcribe conversaciones y prepara resúmenes en tu computadora o en Android. Podés revisar el audio, editar tus notas y hacer preguntas sobre una sesión. La app guarda la información en una bóveda cifrada.

**Es una versión preliminar. Usá solo datos ficticios.** El cifrado todavía no pasó por una auditoría externa. Los instaladores no tienen firma de distribución y la aplicación para Mac todavía no está notarizada.

[Descargas y requisitos](https://fischmati.github.io/escriba-medical/#descargas) · [Tutoriales](https://fischmati.github.io/escriba-medical/tutoriales/) · [Última versión](https://github.com/FischMati/escriba-descargas/releases/latest)

## Instalar en Android

[Descargá el APK y seguí la guía para Android](https://fischmati.github.io/escriba-medical/android/). La versión 0.2.8 requiere Android 8 o posterior y un dispositivo ARM64. Se distribuye como APK de prueba fuera de Google Play.

En Android 0.2.7, las capturas de una sesión podían quedar habilitadas después de un reinicio. Si ya tenés Escriba en ese teléfono, actualizá la app sin desinstalarla ni borrar sus datos. Si cambiaste de equipo y no tenés una copia de la bóveda anterior, creá una nueva y pedí una invitación a tus contactos. Comparen el número de seguridad completo antes de verificar el vínculo. La invitación nueva no traslada el historial. Cada contacto puede volver a compartir las sesiones que grabó.

Para grabar, mantené la app abierta. Android usa el micrófono del teléfono. También podés importar un archivo de audio. Para descargar los modelos recomendados, reservá alrededor de 1,3 GB más el espacio para tus grabaciones.

<a id="escriba-para-windows"></a>

## Instalar en Mac o Windows

Antes de actualizar, terminá la grabación, cerrá la aplicación anterior y comprobá que tenés el código de recuperación. Si ya usabas Escriba, abrí la bóveda con tu contraseña habitual.

1. En [la última versión](https://github.com/FischMati/escriba-descargas/releases/latest), elegí el instalador para tu equipo. En Mac con Apple Silicon y macOS 14.4 o posterior, descargá el DMG. En Windows 10 u 11 de 64 bits (x64), descargá el archivo que termina en `_x64-setup.exe`.
2. Antes de abrir el instalador, compará su suma SHA-256 con la del archivo `SHA256SUMS.txt` de la misma versión. Si no coincide, descartá la descarga.
3. En Mac, abrí el DMG y arrastrá Escriba Medical a Aplicaciones. En Windows, abrí el EXE y seguí las instrucciones del instalador.
4. Si es tu primera vez, creá la bóveda y guardá el código de recuperación fuera de la computadora. Si perdés tanto la contraseña como el código, no vas a poder abrir la bóveda.
5. Conectate a internet para descargar los modelos. Reservá al menos 8 GB para los modelos, además del espacio para la app y tus grabaciones. El tamaño depende del modelo de resumen que use tu equipo.
6. Antes de grabar, pedí permiso a la otra persona. Probá la app con una conversación ficticia y revisá la transcripción y el resumen.

## Verificar el archivo

En Mac, si guardaste el DMG en Descargas, ejecutá este comando en Terminal.

```sh
shasum -a 256 ~/Downloads/Escriba-mac-arm64.dmg
```

En Windows, abrí PowerShell en la carpeta de la descarga. Reemplazá el nombre del archivo por el de la versión que bajaste.

```powershell
Get-FileHash .\Escriba_0.2.8_x64-setup.exe -Algorithm SHA256
```

## Optimizar un título

Abrí una sesión terminada y elegí **Optimizar título**. Podés revisar una sugerencia incluso si el título actual lo escribiste vos. En Android, [podés editar esa propuesta antes de aceptarla](https://fischmati.github.io/escriba-medical/tutoriales/?v=editar-titulo-android). Con **Descartar** se conserva el título anterior. Si elegís **Usar título**, el cambio de una sesión compartida se sincroniza con el equipo que la grabó.

## Nombre para tus contactos

En **Cuenta → Nombre para tus contactos**, escribí el nombre que querés mostrar y elegí **Guardar nombre**. Para recibir el cambio, ambos equipos necesitan Escriba Medical 0.2.6 o posterior y deben sincronizar con la bóveda abierta. No hace falta volver a vincularse. Si alguien te puso un alias, conserva ese alias.

El cambio de nombre deja intactos el historial, las voces y el número de seguridad. **Nombre en las llamadas** sigue siendo un ajuste independiente.

## Privacidad y actualizaciones

La transcripción, los resúmenes y las respuestas se procesan en el equipo. Si conservás el audio, la app lo guarda cifrado. Para enviar una sesión a otra persona, vinculá su contacto y comparen el número de seguridad por llamada o en persona. Solo si coincide, confirmá la verificación y compartí la sesión. El envío usa cifrado de extremo a extremo.

En la computadora, al tocar **Grabar**, elegí **Solo para mí** o seleccioná un contacto. Si confirmás **Grabar y sincronizar**, la otra persona recibirá el título, la transcripción, las voces y el resumen cuando termine la transcripción. El audio y tus notas personales quedan en tu equipo. Podés cancelar el envío mientras grabás.

Para sincronizar las correcciones, actualizá los dos equipos y abrí ambas bóvedas. Abrí **Voces** en la sesión compartida para revisar los fragmentos o cambiar el nombre de una voz. Para editar el título, hacé clic en él. En una sesión entre dos personas, el equipo que grabó confirma el título al sincronizar.

[Sincronizar al grabar](https://fischmati.github.io/escriba-medical/tutoriales/?v=compartir) · [Corregir voces y títulos](https://fischmati.github.io/escriba-medical/tutoriales/?v=voces)

En la computadora, en **Ajustes → Conexiones** podés instalar el conector de Antigravity. Solo recibe la vista de temas y frases que autorices desde **Compartir → Antigravity**. Revisá la vista antes de habilitarla. El contexto puede identificar a una persona. El conector no acredita cumplimiento de HIPAA y el proveedor puede conservar lo que ya recibió.

En Mac, esta versión requiere actualización manual. Descargá el DMG de la última versión y abrilo para instalarla. Los archivos de actualización mantienen el nombre Escriba para que las instalaciones anteriores puedan encontrarlos. El [código fuente de Escriba Medical](https://github.com/FischMati/escriba-medical) y el [código de la app para Android](https://github.com/FischMati/escriba) están en repositorios separados.
