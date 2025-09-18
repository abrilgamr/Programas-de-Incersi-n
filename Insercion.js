// Inserción en arreglo de tamaño fijo (CAP = 5) con validación.
// Ejecuta con: node archivo.js

const readline = require("readline");

const CAP = 5;
let arr = [10, 20, 30, 40, 50];

console.log("Arreglo inicial:", arr);
console.log(`Capacidad fija = ${CAP}. Posiciones válidas: 0 a ${CAP - 1}`);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function preguntarNumero(msg, validar) {
  return new Promise((resolve) => {
    const ask = () => {
      rl.question(msg, (txt) => {
        const n = Number(txt.trim());
        if (!Number.isFinite(n) || !Number.isInteger(n) || (validar && !validar(n))) {
          console.log("Entrada inválida. Intenta de nuevo.");
          ask();
        } else {
          resolve(n);
        }
      });
    };
    ask();
  });
}

(async () => {
  const valor = await preguntarNumero("Ingresa el valor a insertar (entero): ", () => true);
  const pos = await preguntarNumero(
    `Ingresa la posición (0 a ${CAP - 1}): `,
    (p) => p >= 0 && p <= CAP - 1
  );

  // Inserción por desplazamiento a la derecha (sin cambiar tamaño total)
  for (let i = CAP - 1; i > pos; i--) {
    arr[i] = arr[i - 1];
  }
  arr[pos] = valor;

  console.log("Arreglo actualizado:", arr);
  rl.close();
})();
