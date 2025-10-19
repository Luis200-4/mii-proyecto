// EJERCICIO 2: Funciones


// Las funciones nos permiten agrupar código que realiza una tarea.
// Aquí haremos una función para calcular áreas de figuras geométricas.

function areaRectangulo(base, altura) {
  return base * altura;
}

function areaCirculo(radio) {
  return 3.1416 * (radio * radio); // π * r²
}

function areaTriangulo(base, altura) {
  return (base * altura) / 2;
}

// Mostramos los resultados
console.log("Área del rectángulo:", areaRectangulo(5, 3));
console.log("Área del círculo:", areaCirculo(4));
console.log("Área del triángulo:", areaTriangulo(6, 2));

// Explicación:
// Cada función calcula un tipo de área y devuelve ("return") el resultado.
