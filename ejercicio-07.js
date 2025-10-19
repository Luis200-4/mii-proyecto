// EJERCICIO 7: Programación Funcional


// Tenemos una lista de estudiantes con su promedio
let estudiantes = [
  { nombre: "Ana", promedio: 4.8 },
  { nombre: "Luis", promedio: 3.2 },
  { nombre: "María", promedio: 2.9 },
];

// Usamos map() para agregar una nueva propiedad "estado"
let estudiantesConEstado = estudiantes.map(est => {
  let estado = est.promedio >= 3 ? "Aprobado" : "Reprobado";
  return { ...est, estado: estado };
});

console.log(estudiantesConEstado);

// Explicación:
// - map() recorre el array y devuelve uno nuevo
// - "..." copia el objeto original y agrega la propiedad "estado"

