// ============================================
// EJERCICIO PRÁCTICO - CLASES Y OBJETOS
// Módulo 04-01: Modelando con Clases y Objetos en JavaScript
// ============================================

// ============================================
// 1. CLASE ALUMNO
// ============================================
class Alumno {
  constructor(nombre, edad, carrera, matricula) {
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
    this.matricula = matricula;
  }

  // Método para mostrar todos los atributos
  mostrarInfo() {
    console.log(`
    ============ INFORMACIÓN DEL ALUMNO ============
    Nombre: ${this.nombre}
    Edad: ${this.edad} años
    Carrera: ${this.carrera}
    Matrícula: ${this.matricula}
    ================================================
    `);
  }
}

// ============================================
// 2. CLASE BANDA MUSICAL
// ============================================
class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre;
    this.genero = genero;
    this.integrantes = integrantes; // Array
    this.discos = discos; // Array
  }

  // Método para mostrar toda la información de la banda
  mostrarInfo() {
    console.log(`
    ============ INFORMACIÓN DE LA BANDA ============
    Nombre: ${this.nombre}
    Género: ${this.genero}
    Integrantes (${this.integrantes.length}): ${this.integrantes.join(", ")}
    ==================================================
    `);
  }

  // Método para listar solo los discos publicados
  listarDiscos() {
    console.log(`
    ============ DISCOS DE ${this.nombre.toUpperCase()} ============
    `);
    this.discos.forEach((disco, index) => {
      console.log(`${index + 1}. ${disco}`);
    });
    console.log(`====================================`);
  }
}

// ============================================
// 3. CLASE PERRO
// ============================================
class Perro {
  constructor(nombre, raza, edad, color) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
    this.color = color;
  }

  // Método para mostrar todos los atributos del perro
  mostrarInfo() {
    console.log(`
    ============ INFORMACIÓN DEL PERRO ============
    Nombre: ${this.nombre}
    Raza: ${this.raza}
    Edad: ${this.edad} años
    Color: ${this.color}
    =============================================
    `);
  }

  // Método para que el perro "ladre"
  ladrar() {
    console.log(`${this.nombre} dice: ¡Guau guau! 🐕`);
  }

  // Método adicional
  traerObjeto(objeto) {
    console.log(`${this.nombre} trae el ${objeto}`);
  }
}

// ============================================
// INSTANCIAS Y PRUEBAS
// ============================================

console.log("\n╔═══════════════════════════════════════════════╗");
console.log("║  EJERCICIO PRÁCTICO - CLASES Y OBJETOS       ║");
console.log("╚═══════════════════════════════════════════════╝\n");

// --- PRUEBA CLASE ALUMNO ---
console.log("\n📚 === CLASE ALUMNO === 📚");
const alumno1 = new Alumno("Carlos Mendoza", 22, "Full Stack Java", "ALU-2025-001");
const alumno2 = new Alumno("María García", 20, "Full Stack Java", "ALU-2025-002");

alumno1.mostrarInfo();
alumno2.mostrarInfo();

// --- PRUEBA CLASE BANDA MUSICAL ---
console.log("\n🎸 === CLASE BANDA MUSICAL === 🎸");
const bandaFavorita = new BandaMusical(
  "The Beatles",
  "Rock/Pop",
  ["John Lennon", "Paul McCartney", "George Harrison", "Ringo Starr"],
  [
    "Please Please Me (1963)",
    "With the Beatles (1963)",
    "A Hard Day's Night (1964)",
    "Beatles for Sale (1964)",
    "Rubber Soul (1965)",
    "Revolver (1966)",
    "Sgt. Pepper's (1967)",
    "The White Album (1968)",
    "Abbey Road (1969)",
    "Let It Be (1970)"
  ]
);

bandaFavorita.mostrarInfo();
bandaFavorita.listarDiscos();

// --- PRUEBA CLASE PERRO ---
console.log("\n🐕 === CLASE PERRO === 🐕");
const perro1 = new Perro("Rex", "Pastor Alemán", 5, "Marrón oscuro");
const perro2 = new Perro("Scooby", "Gran Danés", 7, "Marrón");

perro1.mostrarInfo();
perro1.ladrar();
perro1.traerObjeto("pelota");

console.log();

perro2.mostrarInfo();
perro2.ladrar();
perro2.traerObjeto("zapato");

// --- PRUEBAS ADICIONALES ---
console.log("\n╔═══════════════════════════════════════════════╗");
console.log("║         PRUEBAS ADICIONALES                   ║");
console.log("╚═══════════════════════════════════════════════╝\n");

// Modificar propiedades
console.log("📝 Modificando propiedades del alumno1:");
alumno1.edad = 23;
console.log(`Nueva edad de ${alumno1.nombre}: ${alumno1.edad} años`);

// Acceder a propiedades específicas
console.log(`\n🐕 Nombre del perro: ${perro1.nombre}`);
console.log(`🎸 Género de la banda: ${bandaFavorita.genero}`);
console.log(`Total de discos: ${bandaFavorita.discos.length}`);

console.log("\n✅ ¡Ejercicio completado exitosamente!\n");
