// Cada objeto describe una opción del menú: archivo de destino, texto visible
// e icono de Bootstrap Icons (se usa el nombre de su clase bi-*).
const pages = [
    { href: 'index.html', title: 'Envíos', icon: 'bi-truck' },
    { href: 'rutas.html', title: 'Rutas', icon: 'bi-signpost-split' },
    { href: 'conductores.html', title: 'Conductores', icon: 'bi-person-badge' },
    { href: 'almacen.html', title: 'Almacén', icon: 'bi-house' },
    { href: 'incidencias.html', title: 'Incidencias', icon: 'bi-exclamation-triangle' }
];

// pathname contiene la ruta de la página actual. Tomamos solo el nombre del
// archivo, lo pasamos a minúsculas y usamos index.html si la ruta está vacía.
const currentFile = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';

// find busca la página que coincide con el archivo actual; pages[0] es el
// elemento de respaldo si se abre una URL que no está en la lista.
const currentPage = pages.find((page) => page.href === currentFile) || pages[0];

// Recuperamos el <main> escrito en el HTML: el script añadirá el encabezado
// dentro y luego colocará ese contenido dentro del contenedor general.
const main = document.querySelector('main');

// Crea los enlaces una sola vez y reutiliza el mismo resultado en el menú de
// escritorio y en el menú móvil para que ambos tengan exactamente los mismos datos.
function renderNavigation() {
    return pages.map((page) => {
        // Comparamos cada enlace con la página actual para decidir cuál resaltar.
        const isActive = page.href === currentPage.href;

        // "active" es el estilo de Bootstrap para la opción seleccionada;
        // "text-body-secondary" da un color secundario a las demás opciones.
        const activeClass = isActive ? 'active' : 'text-body-secondary';

        // aria-current ayuda a lectores de pantalla a identificar la página actual.
        const currentAttribute = isActive ? ' aria-current="page"' : '';

        // nav-link aplica el formato de Bootstrap a cada enlace. Devuelve un <li>
        // con enlace e icono: map crea uno por página y join('') los une sin comas.
        return `<li><a href="${page.href}" class="nav-link ${activeClass}"${currentAttribute}><i class="bi ${page.icon} me-2"></i>${page.title}</a></li>`;
    }).join('');
}

// Devuelve el menú de escritorio y el menú desplegable móvil.
function renderSidebar() {
    return `
        <!-- Escritorio: sidebar es una clase propia; d-none lo oculta por defecto
             y d-lg-flex lo muestra como contenedor flex desde el breakpoint lg.
             flex-column apila sus elementos, flex-shrink-0 evita que se encoja,
             bg-white pinta el fondo, border-end añade borde derecho y p-3 da espacio interior. -->
        <nav class="sidebar d-none d-lg-flex flex-column flex-shrink-0 bg-white border-end p-3" style="width: 260px;" aria-label="Navegación principal">
            <!-- d-flex alinea marca e icono en fila; align-items-center los centra
                 verticalmente; mb-4 deja separación inferior; text-decoration-none quita el subrayado. -->
            <a href="index.html" class="d-flex align-items-center mb-4 text-decoration-none">
                <!-- fs-3 agranda el icono, text-primary usa el color principal y
                     me-2 deja margen al final (a la derecha en español LTR). -->
                <i class="bi bi-box-seam fs-3 text-primary me-2"></i>
                <!-- fs-4 define el tamaño, fw-bold pone negrita y text-dark oscurece el texto. -->
                <span class="fs-4 fw-bold text-dark">Pulso Envío</span>
            </a>
            <!-- nav y nav-pills dan formato de navegación y enlaces resaltables;
                 flex-column los apila y gap-1 separa cada enlace. -->
            <ul class="nav nav-pills flex-column gap-1">
                ${renderNavigation()}
            </ul>
            <!-- mt-auto empuja la sesión hacia abajo; small reduce el texto;
                 text-body-secondary lo atenúa; border-top y pt-3 añaden divisor y espacio. -->
            <div class="mt-auto small text-body-secondary border-top pt-3">Sesión: Iván</div>
        </nav>

        <!-- Móvil: offcanvas-lg convierte el menú en panel lateral en pantallas pequeñas;
             offcanvas-start lo abre desde la izquierda, bg-white pinta el fondo y
             d-lg-none lo oculta en escritorio. tabindex permite enfocar el panel. -->
        <div class="offcanvas-lg offcanvas-start bg-white d-lg-none" tabindex="-1" id="menuMovil" aria-label="Navegación principal">
            <!-- offcanvas-header organiza el título y el botón; border-bottom añade divisor. -->
            <div class="offcanvas-header border-bottom">
                <!-- fs-5 ajusta el tamaño y fw-bold aplica negrita. -->
                <span class="fs-5 fw-bold"><i class="bi bi-box-seam text-primary me-2"></i>Pulso Envío</span>
                <!-- btn-close es el botón de cierre de Bootstrap; data-bs-dismiss
                     le indica a Bootstrap que cierre este offcanvas. -->
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button>
            </div>
            <!-- offcanvas-body contiene el contenido desplazable del panel. -->
            <div class="offcanvas-body">
                <ul class="nav nav-pills flex-column gap-1">
                    ${renderNavigation()}
                </ul>
            </div>
        </div>`;
}

// Devuelve el encabezado común. El título y el icono cambian según currentPage.
function renderHeader() {
    return `
        <!-- d-flex crea una fila; justify-content-between separa los extremos;
             align-items-center centra verticalmente; bg-white y border-bottom
             definen fondo y divisor; p-3 añade espacio y sticky-top lo fija al desplazarse. -->
        <header class="d-flex justify-content-between align-items-center bg-white border-bottom p-3 sticky-top">
            <div class="d-flex align-items-center">
                <!-- btn da el estilo base, btn-primary el color principal y
                     d-lg-none muestra el botón solo en pantallas menores que lg.
                     data-bs-toggle y data-bs-target conectan el botón al menú móvil. -->
                <button class="btn btn-primary d-lg-none" type="button" data-bs-toggle="offcanvas"
                    data-bs-target="#menuMovil" aria-controls="menuMovil">
                    <i class="bi bi-list"></i> Menú
                </button>
            </div>
            <!-- h5 aplica tamaño de título; mb-0 elimina margen inferior.
                 page-title son estilos propios de css/estilos.css.
                 position-absolute y start-50 centran el título en móvil; translate-middle-x
                 compensa la mitad de su ancho. Las clases position-lg-static y
                 translate-middle-lg-0 hacen que vuelva al flujo normal en pantallas lg. -->
            <h1 class="h5 mb-0 page-title position-absolute start-50 translate-middle-x position-lg-static translate-middle-lg-0">
                <i class="bi ${currentPage.icon} me-2 text-primary"></i>${currentPage.title}
            </h1>
            <!-- dropdown activa el menú emergente; btn y btn-light dan estilo al botón,
                 dropdown-toggle añade la flecha. d-none lo oculta y d-sm-inline
                 muestra el nombre desde el breakpoint sm. -->
            <div class="dropdown">
                <button class="btn btn-light dropdown-toggle" data-bs-toggle="dropdown">
                    <i class="bi bi-person-circle me-1"></i><span class="d-none d-sm-inline">Iván</span>
                </button>
                <!-- dropdown-menu contiene las opciones; dropdown-menu-end alinea
                     el menú con el extremo derecho; dropdown-item estiliza cada opción. -->
                <ul class="dropdown-menu dropdown-menu-end">
                    <li><a href="#" class="dropdown-item"><i class="bi bi-gear me-2"></i>Ajustes</a></li>
                    <!-- dropdown-divider dibuja la línea separadora. -->
                    <li><hr class="dropdown-divider"></li>
                    <li><a href="#" class="dropdown-item"><i class="bi bi-box-arrow-right me-2"></i>Salir</a></li>
                </ul>
            </div>
        </header>`;
}

// Creamos el contenedor raíz con JavaScript. d-flex pone el menú y el contenido
// en una fila; min-vh-100 hace que ocupe como mínimo toda la altura de la ventana.
const layout = document.createElement('div');
layout.className = 'd-flex min-vh-100';

// innerHTML convierte la cadena de renderSidebar() en los elementos del menú.
layout.innerHTML = renderSidebar();

// createContextualFragment convierte el HTML del encabezado en nodos del DOM;
// prepend lo inserta antes del contenido que ya había dentro de <main>.
main.prepend(document.createRange().createContextualFragment(renderHeader()));

// insertBefore coloca el contenedor antes de <main>; append mueve <main> dentro
// del contenedor. append mueve el nodo existente, no crea una copia.
document.body.insertBefore(layout, main);
layout.append(main);
