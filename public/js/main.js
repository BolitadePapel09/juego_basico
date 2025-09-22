// Personajes con vida y daño fijo
const personajes = [
  { nombre: "Guerrero", vida: 30, dano: 6 },
  { nombre: "Mago", vida: 25, dano: 8 },
  { nombre: "Arquero", vida: 28, dano: 7 }
];

// Eliges tu personaje
let eleccion = parseInt(prompt("Elige: 0-Guerrero, 1-Mago, 2-Arquero"));
let jugador = {...personajes[eleccion]};
console.log("Eres:", jugador.nombre);

// Oponente aleatorio
let oponenteId;
do {
  oponenteId = Math.floor(Math.random() * 3);
} while (oponenteId === eleccion);

let oponente = {...personajes[oponenteId]};
console.log("Tu rival es:", oponente.nombre);

// Pelea simple
while (jugador.vida > 0 && oponente.vida > 0) {
  // Ataca jugador
  oponente.vida -= jugador.dano;
  console.log(jugador.nombre, "ataca y deja a", oponente.nombre, "con", oponente.vida, "de vida");

  if (oponente.vida <= 0) {
    console.log("¡Ganaste! 🎉");
    break;
  }

  // Ataca oponente
  jugador.vida -= oponente.dano;
  console.log(oponente.nombre, "ataca y deja a", jugador.nombre, "con", jugador.vida, "de vida");

  if (jugador.vida <= 0) {
    console.log("Perdiste 😢");
    break;
  }
}

/*
function carreraCaballos() {
  console.clear();
  console.log("🐎 Bienvenido a la gran carrera de caballos 🏆");
  console.log("Elige tu caballo y avanza tirada por tirada.\n");

  const caballos = ["Relámpago", "Tornado", "Pegaso", "Centella"];
  const meta = 10; // distancia a recorrer
  let posiciones = [0, 0, 0, 0];
  let ganador = null;

  // Mostrar opciones
  caballos.forEach((c, i) => console.log(`${i + 1}. ${c}`));

  // Elección del jugador
  let eleccion = parseInt(prompt("Elige tu caballo (1-4):"));
  if (isNaN(eleccion) || eleccion < 1 || eleccion > caballos.length) {
    console.log("❌ Elección inválida. Se te asignará el caballo 1.");
    eleccion = 1;
  }
  console.log(`👉 Apostaste por: ${caballos[eleccion - 1]}\n`);

  // Carrera por tiradas
  while (!ganador) {
    // Pausa hasta que el jugador presione Enter
    prompt("Presiona la tecla Enter lo mas rapido que puedas...");

    // Elegir caballo aleatorio que avanza
    let elegido = Math.floor(Math.random() * caballos.length);
    posiciones[elegido]++;

    console.clear();
    console.log("🏁 Carrera en progreso...\n");

    // Mostrar la pista
    for (let i = 0; i < caballos.length; i++) {
      let avance = Math.min(posiciones[i], meta);
      let pista = "-".repeat(avance) + "🐎" + "-".repeat(meta - avance);
      console.log(`${caballos[i]}: ${pista}`);
    }

    // Revisar ganador
    if (posiciones[elegido] >= meta) {
      ganador = caballos[elegido];
    }
  }

  // Resultado final
  console.log(`\n🎉 ¡Ganó ${ganador}! 🎉`);
  if (ganador === caballos[eleccion - 1]) {
    console.log("🏆 ¡Felicidades, tu caballo ganó!");
  } else {
    console.log("😢 Lo siento, perdiste la apuesta.");
  }
}

// Ejecutar automáticamente al abrir la página
carreraCaballos();
*/
