/*Actividad 8: Funciones de Orden Superior
Crea un módulo higherOrderFunctions.ts que contenga una función:
• createMultiplier(factor: number): (num: number) => number: devuelve otra
función que multiplica un número por el factor dado.*/

export function createMultiplier(factor: number): (num: number) => number {
    return function(num: number): number {
        return num * factor;
    };
}
