# Procesador de Mitología Asturiana
Script de Node.js que lee una rchmivo JSON con información sobre seres mitológicos de Asturias y genera un informe en formato de texto plano.

## | Requisitos 
 * [Node.js](https://nodejs.org/) instalado, no hace falta dependencias externa sya que utiliza un módulo nativo (`fs`)
 * Un archivo JSON ubicado en el mismo directorio que el script.
## | Uso
 1. Tener el archivo `mitologia_asturiana.json`en la raiz del proyecto.
 2. Ejecutar el script desde la terminal:
 ``` bash
 node mitologia.js
 ```
 3. Si el proceso finaliza correctamente, se mostrará el mensaje `Archivo creado con exito :)` en la consola y se generará el archivo **`informe_mitologia.txt`** en el mismo directorio.
 ## | Salida
 El script genera el archivo `informe_mitologia.txt` codificado en `UTF-8`.
Se adjunta en el repositorio un resultado de ejemplo de como se visualiza la información en el documento generado.