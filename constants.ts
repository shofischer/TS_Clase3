/*Actividad 4: Tipos de Exportaciones
Crea un archivo llamado constants.ts que contenga:
• Una constante PI con el valor de π.
• Una constante E con el valor de e.
Exporta ambas constantes usando:
• Exportación directa.
• Exportación separada.
Luego, en main.ts, importa ambas constantes y muestra sus valores en la
consola.*/

// constants.ts

export const PI = 3.141592653589793;
export const E = 2.718281828459045; 
// Exportación separada

export { PI as piValue, E as eValue };

export default { PI, E };

