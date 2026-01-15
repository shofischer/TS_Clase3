/*Actividad 9: Módulos y Tipos
Crea un módulo types.ts que contenga:
• Un tipo Person con las propiedades name y age.
• Una función createPerson(name: string, age: number): Person: devuelve un
objeto Person.*/

export type Person = {
    name: string;
    age: number;
};

export function createPerson(name: string, age: number): Person {
    return { name, age };
};
