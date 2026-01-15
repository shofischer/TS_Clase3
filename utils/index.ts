/*Actividad 10: Consolidación de Módulos
Crea un archivo utils/index.ts que centralice las exportaciones de mathUtils.ts,
stringUtils.ts y user.ts.
Asegúrate de que todas las funciones se puedan importar desde utils/index.ts*/

// utils/index.ts
export * from '../mathUtils';
export * from '../stringUtils';
export { default as createUser } from '../user';
export * from '../types';
export * from '../higherOrderFunctions';
export * from '../geometry';
export * from '../constants';
