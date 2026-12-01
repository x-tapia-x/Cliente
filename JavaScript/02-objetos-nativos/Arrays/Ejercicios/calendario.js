// Array simple solo con objetos Date (2025 - 2026)
const festivosMadridDates = [
  // --- 2025 ---
  new Date(2025, 0, 1), // 01/01/2025 - Año Nuevo
  new Date(2025, 0, 6), // 06/01/2025 - Epifanía del Señor (Reyes)
  new Date(2025, 3, 17), // 17/04/2025 - Jueves Santo
  new Date(2025, 3, 18), // 18/04/2025 - Viernes Santo
  new Date(2025, 4, 1), // 01/05/2025 - Fiesta del Trabajo
  new Date(2025, 4, 2), // 02/05/2025 - Fiesta de la Comunidad de Madrid
  new Date(2025, 4, 15), // 15/05/2025 - San Isidro (Local Madrid)
  new Date(2025, 6, 25), // 25/07/2025 - Santiago Apóstol
  new Date(2025, 7, 15), // 15/08/2025 - Asunción de la Virgen
  new Date(2025, 10, 1), // 01/11/2025 - Todos los Santos
  new Date(2025, 10, 10), // 10/11/2025 - Traslado de La Almudena (Local Madrid, 9 nov cae domingo)
  new Date(2025, 11, 6), // 06/12/2025 - Día de la Constitución Española
  new Date(2025, 11, 8), // 08/12/2025 - Inmaculada Concepción
  new Date(2025, 11, 25), // 25/12/2025 - Natividad del Señor (Navidad)

  // --- 2026 ---
  new Date(2026, 0, 1), // 01/01/2026 - Año Nuevo
  new Date(2026, 0, 6), // 06/01/2026 - Epifanía del Señor (Reyes)
  new Date(2026, 3, 2), // 02/04/2026 - Jueves Santo
  new Date(2026, 3, 3), // 03/04/2026 - Viernes Santo
  new Date(2026, 4, 1), // 01/05/2026 - Fiesta del Trabajo
  new Date(2026, 4, 2), // 02/05/2026 - Fiesta de la Comunidad de Madrid
  new Date(2026, 4, 15), // 15/05/2026 - San Isidro (Local Madrid)
  new Date(2026, 7, 15), // 15/08/2026 - Asunción de la Virgen
  new Date(2026, 9, 12), // 12/10/2026 - Fiesta Nacional de España
  new Date(2026, 10, 2), // 02/11/2026 - Traslado de Todos los Santos (1 nov cae domingo)
  new Date(2026, 10, 9), // 09/11/2026 - Virgen de la Almudena (Local Madrid)
  new Date(2026, 11, 7), // 07/12/2026 - Traslado Día de la Constitución (6 dic cae domingo)
  new Date(2026, 11, 8), // 08/12/2026 - Inmaculada Concepción
  new Date(2026, 11, 25), // 25/12/2026 - Natividad del Señor (Navidad)
];

fechaCalendario = new Date();
calendario = crearTabla(semanas, 7, 0);
fechaCalendario = new Date(2026, 10, 25);
function cargarCalendario() {
  console.log("Fecha Calendario: " + fechaCalendario);
  diaSemana = (fechaCalendario.getDay() + 6) % 7;
  diaMes = fechaCalendario.getDate();
  y = fechaCalendario.getFullYear();
  m = fechaCalendario.getMonth();
  d = fechaCalendario.getDate();
  finMes = new Date(y, m + 1, 0);
  console.log("Fin de mes: " + finMes);
  console.log("Dia del mes: " + diaMes);
  console.log("Dia de la semana: " + diaSemana);

  diaFinMes = finMes.getDate();
  semanas = diaFinMes / 7;

  diaSemanaFinMes = (finMes.getDay() + 6) % 7;
  diasFaltan = 7 - diaSemanaFinMes;
  console.log("Fin de mes: " + diaFinMes);
  console.log("Dia Semana fin de mes: " + diaSemanaFinMes);
  console.log("Dias faltan: " + diasFaltan);
  console.log("Semanas: " + semanas);

  calendario = crearTabla(semanas, 7, 0);
  console.log(calendario);
  for (i = 0; i < diaFinMes + diasFaltan; i++) {
    fil = Math.floor(i / 7);
    col = i % 7;
    console.log("Fila: " + fil);
    console.log("Columna: " + col);
    fecha = new Date(y, m, i);
    console.log(fecha);
    console.log(i);
    calendario[fil][col] = fecha;
  }
  mostrarCalendario();
}

function mostrarCalendario() {
  codigo = ``;
  for (f = 0; f < calendario.length; f++) {
    codigo += `<tr>`;
    for (c = 0; c < calendario[f].length; c++) {
      fecha = calendario[f][c];
      fechaString =
        fecha.getDate() + "/" + fecha.getMonth() + "/" + fecha.getFullYear();
      fechaCalString =
        fechaCalendario.getDate() +
        "/" +
        fechaCalendario.getMonth() +
        "/" +
        fechaCalendario.getFullYear();
      dia = fecha.getDate();
      clase = `class="`;
      if (fechaCalString == fechaString) {
        clase += `hoy`;
      }
      diaSemana = fecha.getDay();
      if (diaSemana == 0 || diaSemana == 6) {
        clase += `fin-de-semana`;
      }
      const esFestivo = festivosMadridDates.some(
        (f) => f.toDateString() === fecha.toDateString(),
      );
      if (esFestivo) {
        clase += `con-evento`;
      }
      clase += `"`;
      codigo += `<td ${clase}>${dia}</td>`;
    }
  }
  document.getElementById("cuerpo-calendario").innerHTML = codigo;
}

/* MIS FUNCIONES */
function crearTabla(filas, columnas, valorInicial = "") {
  let matriz = [];
  for (let f = 0; f < filas; f++) {
    let fila = [];
    for (let c = 0; c < columnas; c++) {
      fila.push(valorInicial); // Se ejecuta 'columnas' veces (3 veces)
    }
    matriz.push(fila);
  }
  return matriz;
}
