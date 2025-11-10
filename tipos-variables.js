// --- ÁMBITO GLOBAL ---
var x = 1;
let y = 2;
const z = 3;

function mostrarVariables() {
  // --- ÁMBITO DE FUNCIÓN ---
  var x = 10;   // Nueva variable local
  let y = 20;   // Nueva variable local
  const z = 30; // Nueva variable local
  console.log('Dentro de la función:', x, y, z);
}

mostrarVariables();
//Muestra los valore de las variables declaradas fuera de la función
console.log('Fuera de la función:', x, y, z);

{
  // --- ÁMBITO DE BLOQUE ---
  var x = 100;  // ⚠️ var ignora el bloque, se re-declara global
  let y = 200;  // bloqueado en este scope
  const z = 300;
  console.log('Dentro del bloque:', x, y, z);
}

console.log('Fuera del bloque:', x, y, z);


console.log(a); // ✅ undefined (hoisting: se declara pero no se inicializa)
var a = 5;
//let y const no tiene hoisting

try {
  console.log(b); // ❌ ReferenceError (TDZ)
} catch (error) {
  console.log('Error con let:', error.message);
}

let b = 10;

try {
  console.log(c); // ❌ ReferenceError (TDZ)
} catch (error) {
  console.log('Error con const:', error.message);
}

const c = 15;

console.log('Valores finales:', a, b, c);

var nombre = 'Andrea';
var nombre = 'Lucas'; // ✅ permitido
console.log('var nombre:', nombre);

let edad = 25;
// let edad = 30; // ❌ Error: ya declarada en el mismo scope
edad = 30; // ✅ se puede reasignar
console.log('let edad:', edad);

const pais = 'Chile';
// pais = 'Perú'; // ❌ Error: no se puede reasignar
console.log('const pais:', pais);

console.log('--- con var ---');
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

console.log('--- con let ---');
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 100);
}
