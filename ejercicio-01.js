// EJERCICIO 1: Variables y Tipos de Datos


// En este ejercicio aprenderemos a usar VARIABLES.
// Las variables son como "cajitas" donde guardamos información.

// Vamos a guardar información de un estudiante:

let nombre = "Luis";      // Texto (String)
let edad = 20;             // Número entero
let promedio = 3.8;        // Número decimal
let semestre = 2;          // Otro número

// Ahora mostraremos un mensaje personalizado.
// Usamos "if" (si) para verificar condiciones, como su promedio.

if (promedio >= 4.5) {
  console.log(`👏 ${nombre} es un estudiante excelente. Tiene un promedio de ${promedio}`);
} else if (promedio >= 3.0) {
  console.log(`😊 ${nombre} va bien. Promedio: ${promedio}. ¡Sigue así en el semestre ${semestre}!`);
} else {
  console.log(`😟 ${nombre} necesita mejorar. Promedio: ${promedio}. ¡No te rindas!`);
}

// Explicación:
// - Las variables guardan información.
// - "if" revisa condiciones: si el promedio es alto, medio o bajo.
// - "console.log" muestra el mensaje en pantalla (en la consola).

