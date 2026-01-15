/* EJ 1 Luego, crea un archivo main.ts que importe mathUtils y utilice ambas funciones
para mostrar el resultado en la consola.*/

// main.ts
import { add, subtract } from './mathUtils'; // en typeScript con NodeNext es necesario poner la extensión .ts
const a = 10;
const b = 5;
console.log(`La suma de ${a} y ${b} es: ${add(a, b)}`);
console.log(`La resta de ${a} y ${b} es: ${subtract(a, b)}`);

/* EJ 2 Luego, en main.ts,
importa las funciones y utilízalas con una cadena de texto, mostrando el
resultado en la consola.*/

import { capitalize, reverse } from './stringUtils';

const text = "alicia me obliga a estudiar TypeScript y codear módulos";  
console.log(`Texto original: ${text}`);
console.log(`Texto capitalizado: ${capitalize(text)}`);
console.log(`Texto invertido: ${reverse(text)}`);

/*EJ 3 En main.ts, importa createUser, crea un usuario y muestra su información en la consola.*/

import createUser from './user';

const user = createUser('Sofia', 38);
console.log('Usuario creado:', user);   

/*EJ 4 en main.ts, importa ambas constantes y muestra sus valores en la consola.
Exportación directa. Exportación separada.*/

import { PI, E } from './constants'; // Exportación directa
import { piValue, eValue } from './constants'; // Exportación separada

console.log(`Valor de PI (exportación directa): ${PI}`);
console.log(`Valor de E (exportación directa): ${E}`);
console.log(`Valor de PI (exportación separada): ${piValue}`);
console.log(`Valor de E (exportación separada): ${eValue}`);

import constants from './constants'; // Importación por defecto
console.log(`Valor de PI (importación por defecto): ${constants.PI}`);
console.log(`Valor de E (importación por defecto): ${constants.E}`);

/*EJ 5 En main.ts, importa todo desde index.ts y utiliza al menos una función de cada
módulo, mostrando el resultado en la consola.*/

import * as Utils from './index';

const num1 = 7;
const num2 = 3;
console.log(`Usando index.ts - Suma: ${Utils.add(num1, num2)}`);
console.log(`Usando index.ts - Capitalizar: ${Utils.capitalize('hola mundo desde index.ts')}`);

/*EJ 6 En main.ts, utiliza el namespace Geometry para llamar a las funciones y muestra los resultados en la consola.*/

import { Geometry } from './geometry';

const radius = 4;
console.log(`Área del círculo con radio ${radius}: ${Geometry.areaOfCircle(radius)}`);
const side = 5;
console.log(`Área del cuadrado con lado ${side}: ${Geometry.areaOfSquare(side)}`);

/*EJ 7 circleArea(radius: number): number: devuelve el área de un círculo.
• squareArea(side: number): number: devuelve el área de un cuadrado.
Exporta ambas funciones como exportaciones nombradas. En main.ts, importa
las funciones y úsalas para calcular y mostrar las áreas en la consola.*/

import { circleArea, squareArea } from './shapes';

const r = 6;
console.log(`Área del círculo con radio ${r}: ${circleArea(r)}`);
const s = 8;
console.log(`Área del cuadrado con lado ${s}: ${squareArea(s)}`);

/*EJ 8 Exporta esta función como exportación por defecto. En main.ts, importa
createMultiplier, crea un multiplicador (por ejemplo, para multiplicar por 2) y
utiliza la función devuelta para multiplicar un número y mostrar el resultado en
la consola.*/

import { createMultiplier } from './higherOrderFunctions';

const multiplyBy2 = createMultiplier(2);
const numberToMultiply = 5;
console.log(`Multiplicando ${numberToMultiply} por 2: ${multiplyBy2(numberToMultiply)}`);

/* EJ 9 Exporta el tipo y la función como exportaciones nombradas. En main.ts, importa
el tipo y la función, crea una persona y muestra su información en la consola.*/

import { Person, createPerson } from './types';

const person: Person = createPerson('Sofia', 38);
console.log('Persona creada:', person);

/*EJ 10 En main.ts, importa lo necesario desde utils/index.ts y utiliza las funciones en un
solo flujo de trabajo, mostrando todos los resultados en la consola. para verificar que todas las
exportaciones funcionan correctamente. hay que descomentar el siguiente código: y comentar lo anterior*/

/*

import { add, capitalize, createUser, createPerson, createMultiplier, circleArea } from './utils/index';

const sumResult = add(15, 25);
console.log(`Resultado de la suma: ${sumResult}`);

const capitalizedText = capitalize('importando desde utils index');
console.log(`Texto capitalizado: ${capitalizedText}`);

const newUser = createUser('Carlos', 28);
console.log('Nuevo usuario:', newUser);

const newPerson = createPerson('Ana', 32);
console.log('Nueva persona:', newPerson);

const multiplyBy3 = createMultiplier(3);

const multipliedValue = multiplyBy3(10);
console.log(`10 multiplicado por 3: ${multipliedValue}`);

const area = circleArea(7);
console.log(`Área del círculo con radio 7: ${area}`);*/
