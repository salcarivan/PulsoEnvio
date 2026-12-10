/**
 * ¿Qué es un componente en desarrollo web?
 * 
 * Un componente es un bloque de código reutilizable que encapsula tanto su 
 * estructura (HTML) como su lógica o estilo. En lugar de repetir manualmente 
 * el mismo marcado HTML una y otra vez cambiando solo los datos, creas una 
 * "plantilla" o función fábrica que recibe parámetros de entrada y genera el 
 * elemento final de manera dinámica.
 * 
 * Ventajas principales:
 * - Evita la duplicación de código (Principio DRY: Don't Repeat Yourself).
 * - Facilita el mantenimiento: si necesitas cambiar la estructura visual 
 *   de las tarjetas, solo modificas el componente en un único lugar.
 * - Separa los datos (la información que cambia) de la interfaz (cómo se ve).
 */
// Datos de los KPI con funciones para generar números aleatorios al recargar
const rand= (min, max) => Math.floor(Math.random()*(max-min+1))+min;
const kpis =[
    {
        etiqueta: 'Envíos en tránsito',
        valor: rand(10,50),
        icono: 'bi-truck',
        color: 'warning'
    },
    {
        etiqueta:'Entregados hoy',
        valor: rand(80,180),
        icono: 'bi-check-circle',
        color: 'success'
    },
    {
        etiqueta: 'Retrasos',
        valor: rand(1,15),
        icono:'bi-exclamation-triangle',
        color: 'danger'
    },
    {
        etiqueta: 'Conductores activos',
        valor:rand(5,15),
        icono: 'bi-person-badge',
        color: 'primary'
    },
    {
        etiqueta: 'Incidencias reportadas en ruta',
        valor: rand(0,5),
        icono: 'bi-signpost-split',
        color: 'warning'
    },
    {
        etiqueta: 'Ocupacón de almacén',
        valor: rand(60,95),
        icono:'bi-box-seam',
        color:'info'
    },
    {
        etiqueta: 'Paquetes procesados por hora',
        valor: rand(150,300),
        icono: 'bi-speedometer2',
        color:'success'
    },
    {
        etiqueta: 'Eficiencia de entrega a tiempo',
        valor: rand(85,99),
        icono: 'bi-clock-history',
        color: 'success'
    }
];
// Función componente: recibe UN kpi y devuelve su estructura HTML en forma de card
function crearKpi({etiqueta, valor, icono, color}){
    return `
        <div class="col">
      <div class="card h-100">
        <div class="card-body d-flex justify-content-between align-items-center border-start border-4 border-${color}">
          <div class="d-flex flex-column">
            <span class="text-body-secondary text-uppercase small">${etiqueta}</span>
            <span class="fs-3 fw-bold text-${color}">${valor}</span>
          </div>
          <i class="bi ${icono} fs-1 text-${color}"></i>
        </div>
      </div>
    </div>`;
}

// Asegurarnos de que el DOM esté cargado antes de inyectar los elementos
document.addEventListener('DOMContentLoaded', () => {
  const contenedorKpis = document.querySelector('#kpis');
  if (contenedorKpis) {
    contenedorKpis.innerHTML = kpis.map(crearKpi).join('');
  }
});