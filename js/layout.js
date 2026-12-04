const pages = [
    { href: 'index.html', title: 'Envíos', icon: 'bi-truck' },
    { href: 'rutas.html', title: 'Rutas', icon: 'bi-signpost-split' },
    { href: 'conductores.html', title: 'Conductores', icon: 'bi-person-badge' },
    { href: 'almacen.html', title: 'Almacén', icon: 'bi-house' },
    { href: 'incidencias.html', title: 'Incidencias', icon: 'bi-exclamation-triangle' }
];

const currentFile = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';
const currentPage = pages.find((page) => page.href === currentFile) || pages[0];
const main = document.querySelector('main');

function renderNavigation() {
    return pages.map((page) => {
        const isActive = page.href === currentPage.href;
        const activeClass = isActive ? 'active' : 'text-body-secondary';
        const currentAttribute = isActive ? ' aria-current="page"' : '';

        return `<li><a href="${page.href}" class="nav-link ${activeClass}"${currentAttribute}><i class="bi ${page.icon} me-2"></i>${page.title}</a></li>`;
    }).join('');
}

function renderSidebar() {
    return `
        <nav class="sidebar d-none d-lg-flex flex-column flex-shrink-0 bg-white border-end p-3" style="width: 260px;" aria-label="Navegación principal">
            <a href="index.html" class="d-flex align-items-center mb-4 text-decoration-none">
                <i class="bi bi-box-seam fs-3 text-primary me-2"></i>
                <span class="fs-4 fw-bold text-dark">Pulso Envío</span>
            </a>
            <ul class="nav nav-pills flex-column gap-1">
                ${renderNavigation()}
            </ul>
            <div class="mt-auto small text-body-secondary border-top pt-3">Sesión: Iván</div>
        </nav>
        <div class="offcanvas-lg offcanvas-start bg-white d-lg-none" tabindex="-1" id="menuMovil" aria-label="Navegación principal">
            <div class="offcanvas-header border-bottom">
                <span class="fs-5 fw-bold"><i class="bi bi-box-seam text-primary me-2"></i>Pulso Envío</span>
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button>
            </div>
            <div class="offcanvas-body">
                <ul class="nav nav-pills flex-column gap-1">
                    ${renderNavigation()}
                </ul>
            </div>
        </div>`;
}

function renderHeader() {
    return `
        <header class="d-flex justify-content-between align-items-center bg-white border-bottom p-3 sticky-top">
            <div class="d-flex align-items-center">
                <button class="btn btn-primary d-lg-none" type="button" data-bs-toggle="offcanvas"
                    data-bs-target="#menuMovil" aria-controls="menuMovil">
                    <i class="bi bi-list"></i> Menú
                </button>
            </div>
            <h1 class="h5 mb-0 page-title position-absolute start-50 translate-middle-x position-lg-static translate-middle-lg-0">
                <i class="bi ${currentPage.icon} me-2 text-primary"></i>${currentPage.title}
            </h1>
            <div class="dropdown">
                <button class="btn btn-light dropdown-toggle" data-bs-toggle="dropdown">
                    <i class="bi bi-person-circle me-1"></i><span class="d-none d-sm-inline">Iván</span>
                </button>
                <ul class="dropdown-menu dropdown-menu-end">
                    <li><a href="#" class="dropdown-item"><i class="bi bi-gear me-2"></i>Ajustes</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a href="#" class="dropdown-item"><i class="bi bi-box-arrow-right me-2"></i>Salir</a></li>
                </ul>
            </div>
        </header>`;
}

const layout = document.createElement('div');
layout.className = 'd-flex min-vh-100';
layout.innerHTML = renderSidebar();
main.prepend(document.createRange().createContextualFragment(renderHeader()));
document.body.insertBefore(layout, main);
layout.append(main);
