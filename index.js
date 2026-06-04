/* =====================================================
   CUBIKTODO — Lógica principal
===================================================== */

/* ─── Cambio de módulo (tabs) ─── */
function switchModule(mod, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.module-section').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('mod-' + mod).classList.add('active');
}

/* ─── Auto-relleno del área al escribir ancho y alto ─── */
function autoArea(idAncho, idAlto, idArea) {
    [idAncho, idAlto].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
            const a = parseFloat(document.getElementById(idAncho).value);
            const b = parseFloat(document.getElementById(idAlto).value);
            const areaInput = document.getElementById(idArea);
            if (!isNaN(a) && !isNaN(b) && a > 0 && b > 0) {
                areaInput.value = (a * b).toFixed(3);
                areaInput.classList.add('auto-filled');
            } else {
                areaInput.classList.remove('auto-filled');
            }
        });
    });
    // Si el usuario escribe el área manualmente, quita el estilo auto
    document.getElementById(idArea).addEventListener('input', () => {
        document.getElementById(idArea).classList.remove('auto-filled');
    });
}

autoArea('c-ancho',  'c-alto',   'c-area');
autoArea('p-ancho',  'p-alto',   'p-area');
autoArea('rv-ancho', 'rv-largo', 'rv-area');

/* ─── Helpers ─── */

// Obtiene el área desde los campos del módulo
function getArea(idAncho, idAlto, idArea) {
    const direct = parseFloat(document.getElementById(idArea).value);
    if (!isNaN(direct) && direct > 0) return direct;
    const a = parseFloat(document.getElementById(idAncho).value);
    const b = parseFloat(document.getElementById(idAlto).value);
    if (!isNaN(a) && !isNaN(b) && a > 0 && b > 0) return a * b;
    return null;
}

// Genera una fila del desglose
function bdRow(label, value, isTotal = false) {
    return `<div class="bd-row${isTotal ? ' bd-total' : ''}">
            <span>${label}</span>
            <strong>${value}</strong>
          </div>`;
}

// Muestra la sección de resultados con animación
function showResults(id) {
    const el = document.getElementById(id);
    el.classList.add('visible');
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* =====================================================
   MÓDULO: CERÁMICAS
===================================================== */
function calcCeramica() {
    const area = getArea('c-ancho', 'c-alto', 'c-area');
    if (!area) { alert('Ingresa las dimensiones o el área total.'); return; }

    const baldosa = parseFloat(document.getElementById('c-baldosa').value);
    const porCaja = parseInt(document.getElementById('c-por-caja').value) || 1;
    const merma   = parseFloat(document.getElementById('c-merma').value) / 100;

    if (!baldosa || baldosa <= 0) { alert('Ingresa el área de la baldosa.'); return; }

    const baldosasNecesarias = Math.ceil(area / baldosa);
    const cajasBase          = Math.ceil(baldosasNecesarias / porCaja);
    const cajasConMerma      = Math.ceil(cajasBase * (1 + merma));

    document.getElementById('rc-area').textContent     = area.toFixed(2);
    document.getElementById('rc-baldosas').textContent = baldosasNecesarias;
    document.getElementById('rc-cajas').textContent    = cajasBase;
    document.getElementById('rc-total').textContent    = cajasConMerma;

    document.getElementById('bd-ceramica').innerHTML =
        bdRow('Área calculada',       area.toFixed(2) + ' m²')         +
        bdRow('Área por baldosa',     baldosa + ' m²')                  +
        bdRow('Baldosas por caja',    porCaja + ' ud.')                 +
        bdRow('Baldosas necesarias',  baldosasNecesarias + ' ud.')      +
        bdRow('Cajas base',           cajasBase + ' cajas')             +
        bdRow('Merma aplicada',       (merma * 100).toFixed(0) + '%')   +
        bdRow('⚠ Cajas recomendadas', cajasConMerma + ' cajas', true);

    showResults('res-ceramica');
}

/* =====================================================
   MÓDULO: PINTURA
===================================================== */
function calcPintura() {
    const area = getArea('p-ancho', 'p-alto', 'p-area');
    if (!area) { alert('Ingresa las dimensiones o el área total.'); return; }

    const rendimiento = parseFloat(document.getElementById('p-rendimiento').value);
    const manos       = parseInt(document.getElementById('p-manos').value) || 1;
    const tarro       = parseFloat(document.getElementById('p-tarro').value);
    const merma       = parseFloat(document.getElementById('p-merma').value) / 100;

    if (!rendimiento || rendimiento <= 0) { alert('Ingresa el rendimiento (m²/L).'); return; }
    if (!tarro || tarro <= 0)             { alert('Ingresa el tamaño del tarro (L).'); return; }

    const litros         = (area * manos) / rendimiento;
    const tarrosBase     = Math.ceil(litros / tarro);
    const tarrosConMerma = Math.ceil(tarrosBase * (1 + merma));

    document.getElementById('rp-area').textContent   = area.toFixed(2);
    document.getElementById('rp-litros').textContent = litros.toFixed(2);
    document.getElementById('rp-tarros').textContent = tarrosBase;
    document.getElementById('rp-total').textContent  = tarrosConMerma;

    document.getElementById('bd-pintura').innerHTML =
        bdRow('Área a pintar',         area.toFixed(2) + ' m²')        +
        bdRow('N° de manos',           manos)                           +
        bdRow('Rendimiento',           rendimiento + ' m²/L')           +
        bdRow('Litros necesarios',     litros.toFixed(2) + ' L')        +
        bdRow('Tamaño del tarro',      tarro + ' L')                    +
        bdRow('Tarros base',           tarrosBase + ' tarros')          +
        bdRow('Merma aplicada',        (merma * 100).toFixed(0) + '%')  +
        bdRow('⚠ Tarros recomendados', tarrosConMerma + ' tarros', true);

    showResults('res-pintura');
}

/* =====================================================
   MÓDULO: REVESTIMIENTO
===================================================== */
function calcRevestimiento() {
    const area = getArea('rv-ancho', 'rv-largo', 'rv-area');
    if (!area) { alert('Ingresa las dimensiones o el área total.'); return; }

    const pw    = parseFloat(document.getElementById('rv-panel-w').value);
    const ph    = parseFloat(document.getElementById('rv-panel-h').value);
    const merma = parseFloat(document.getElementById('rv-merma').value) / 100;

    if (!pw || pw <= 0 || !ph || ph <= 0) { alert('Ingresa las dimensiones del panel.'); return; }

    const areaPorPanel    = pw * ph;
    const panelesBase     = Math.ceil(area / areaPorPanel);
    const panelesConMerma = Math.ceil(panelesBase * (1 + merma));


    document.getElementById('rrv-area').textContent    = area.toFixed(2);
    document.getElementById('rrv-panel').textContent   = areaPorPanel.toFixed(2);
    document.getElementById('rrv-paneles').textContent = panelesBase;
    document.getElementById('rrv-total').textContent   = panelesConMerma;

    document.getElementById('bd-revestimiento').innerHTML =
        bdRow('Área calculada',          area.toFixed(2) + ' m²')         +
        bdRow('Dimensiones del panel',   pw + ' × ' + ph + ' m')          +
        bdRow('Área por panel',          areaPorPanel.toFixed(2) + ' m²') +
        bdRow('Paneles base',            panelesBase + ' ud.')             +
        bdRow('Merma aplicada',          (merma * 100).toFixed(0) + '%')   +
        bdRow('⚠ Paneles recomendados',  panelesConMerma + ' paneles', true);

    showResults('res-revestimiento');
}

/* POP UP "CÓMO FUNCIONA" */
const btnHowItWorks = document.getElementById('btn-como-funciona');
const modalHow = document.getElementById('modal-how');
const btnCloseModal = document.getElementById('btn-close-modal');

// Abrir el pop-up al hacer clic
btnHowItWorks.addEventListener('click', (e) => {
    e.preventDefault(); // Evita que la página salte bruscamente al inicio
    modalHow.classList.add('active');
});

// Cerrar el pop-up con la X
btnCloseModal.addEventListener('click', () => {
    modalHow.classList.remove('active');
});

// Cerrar el pop-up haciendo clic en el fondo oscuro
modalHow.addEventListener('click', (e) => {
    if (e.target === modalHow) {
        modalHow.classList.remove('active');
    }
});

/* Inicio de sesion (LOCALSTORAGE) */
document.addEventListener('DOMContentLoaded', () => {
    // Revisa si hay un nombre guardado en la memoria del navegador
    const userName = localStorage.getItem('cubik_user');

    const btnLogin = document.getElementById('btn-login');
    const btnProfile = document.getElementById('btn-profile');
    const displayUserName = document.getElementById('display-user-name');
    const dropdown = document.getElementById('user-dropdown');
    const btnLogout = document.getElementById('btn-logout');

    if (userName) {
        // Si hay sesion: ocultamos el botón de login y mostramos el perfil
        btnLogin.style.display = 'none';
        btnProfile.style.display = 'flex';
        displayUserName.textContent = userName;

        // Hacemos que el clic en el perfil del menu desplegable
        btnProfile.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('active');
        });

        // Logica para el boton cerrar sesion
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('cubik_user'); // Borramos la memoria
            window.location.reload();
        });

        // Si haces clic en cualquier lado fuera del menu, este se cierra
        document.addEventListener('click', (e) => {
            if (!btnProfile.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    }
});