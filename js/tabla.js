const coloresEstado = {
    'En tránsito': 'bg-warning text-dark',
    'Entregado': 'bg-success',
    'Retrasado': 'bg-danger',
    'Devuelto': 'bg-secondary',
};

// Datos de ejemplo 
const envios = [
  { id: 'ID-10294', destino: 'Valencia', conductor: 'Laura Gómez',  estado: 'En tránsito', fecha: '10/12/2026' },
  { id: 'ID-10293', destino: 'Sevilla',  conductor: 'Marcos Ruiz',  estado: 'Entregado',   fecha: '10/12/2026' },
  { id: 'ID-10292', destino: 'Bilbao',   conductor: 'Ana Torres',   estado: 'Retrasado',   fecha: '09/12/2026' },
  { id: 'ID-10291', destino: 'Madrid',   conductor: 'Carlos Pérez', estado: 'Entregado',   fecha: '09/12/2026' },
  { id: 'ID-10290', destino: 'Zaragoza', conductor: 'Sofía Martín', estado: 'Devuelto',    fecha: '08/12/2026' },
];

function crearFilaEnvio ({id, destino, conductor, estado, fecha}){
    return`
    <tr>
        <td class= "text-nowrap fw-semibold">${id}</td>
        <td>${destino}</td>
        <td>${conductor}</td>
        <td><span class="badge rounded-pill ${coloresEstado[estado]}">${estado}</span></td>
        <td class="text-nowrap">${fecha}</td>
        <td class="text-end"><a href="#" class="btn btn-sm btn-outline-primary">Ver</a></td>
    </tr>
    `;
}

document.querySelector('#tabla-envios tbody').innerHTML= envios.map(crearFilaEnvio).join('');
