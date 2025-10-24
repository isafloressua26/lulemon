// ======================= app.js =======================
// Chicos: lógica del "Hacer pedido" para playeras.
// Lee el formulario, calcula total (modelo * cantidad + extras + envío)
// y muestra un resumen. Está escrito paso a paso y con comentarios.

/** Utilidad: formatea a moneda MXN */
function toMXN(num) {
  return Number(num || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
}

/** Utilidad: toma precio desde data-precio (en selects/checks) */
function getPrecioFromDataset(el) {
  const raw = el?.dataset?.precio;
  return raw ? Number(raw) : 0;
}

document.addEventListener('DOMContentLoaded', () => {
  // Referencias del formulario
  const form = document.getElementById('formPedido');
  const outNombre = document.getElementById('outNombre');
  const outLista  = document.getElementById('outLista');
  const outTotal  = document.getElementById('outTotal');
  const btnConfirmar = document.getElementById('btnConfirmar');
  const confirmNombre = document.getElementById('confirmNombre');

  // Toast UX
  const toastBtn = document.getElementById('btnToast');
  const toastEl  = document.getElementById('toastAviso');
  const toast    = bootstrap.Toast.getOrCreateInstance(toastEl);
  toastBtn.addEventListener('click', () => toast.show());

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombreCliente').value.trim();
    const selModelo = document.getElementById('selModelo');
    const selTalla  = document.getElementById('selTalla');
    const selColor  = document.getElementById('selColor');
    const cantidad  = Number(document.getElementById('inpCantidad').value || 0);

    if (!nombre || !selModelo.value || !selTalla.value || !selColor.value || cantidad < 1) {
      alert('Completa nombre, modelo, talla, color y cantidad (mínimo 1).');
      return;
    }

    const optModelo = selModelo.options[selModelo.selectedIndex];
    const precioModelo = getPrecioFromDataset(optModelo);
    let total = precioModelo * cantidad;

    const chkNombreNumero = document.getElementById('chkNombreNumero');
    const chkParcheLiga   = document.getElementById('chkParcheLiga');

    const extrasSeleccionados = [];
    if (chkNombreNumero.checked) {
      total += getPrecioFromDataset(chkNombreNumero) * cantidad;
      extrasSeleccionados.push('Nombre y número');
    }
    if (chkParcheLiga.checked) {
      total += getPrecioFromDataset(chkParcheLiga) * cantidad;
      extrasSeleccionados.push('Parche de liga');
    }

    const inpNombre = document.getElementById('inpNombre').value.trim();
    const inpNumero = document.getElementById('inpNumero').value.trim();

    const selEnvio = document.getElementById('selEnvio');
    const optEnvio = selEnvio.options[selEnvio.selectedIndex];
    const costoEnvio = getPrecioFromDataset(optEnvio);
    total += costoEnvio;

    const txtInstr = document.getElementById('txtInstrucciones').value.trim();

    outNombre.textContent = nombre;
    outLista.innerHTML = `
      <li><strong>Modelo:</strong> ${selModelo.value} — ${toMXN(precioModelo)} c/u × ${cantidad}</li>
      <li><strong>Talla:</strong> ${selTalla.value}</li>
      <li><strong>Color:</strong> ${selColor.value}</li>
      <li><strong>Extras:</strong> ${extrasSeleccionados.length ? extrasSeleccionados.join(', ') : 'Ninguno'}</li>
      ${inpNombre || inpNumero ? `<li><strong>Personalización:</strong> ${inpNombre ? 'Nombre: ' + inpNombre : ''} ${inpNumero ? ' | Número: ' + inpNumero : ''}</li>` : ''}
      <li><strong>Envío:</strong> ${selEnvio.value} — ${toMXN(costoEnvio)}</li>
      ${txtInstr ? `<li><strong>Instrucciones:</strong> ${txtInstr}</li>` : ''}
    `;
    outTotal.textContent = toMXN(total);

    btnConfirmar.disabled = false;
    confirmNombre.textContent = nombre;
  });

  form.addEventListener('reset', () => {
    setTimeout(() => {
      outNombre.textContent = '—';
      outLista.innerHTML = '<li class="text-muted">Aún no has generado tu pedido.</li>';
      outTotal.textContent = '$0';
      btnConfirmar.disabled = true;
    }, 0);
  });
});

// ================== Actividades DOM (Banner, Testimonios, Contacto) ==================
document.addEventListener('DOMContentLoaded', () => {
  const banner = document.getElementById('banner');
  const btnPromo = document.getElementById('btnPromo');

  btnPromo?.addEventListener('click', () => {
    banner.classList.remove('bg-dark', 'bg-primary', 'bg-success', 'bg-info', 'bg-danger', 'bg-warning');
    banner.classList.add('bg-warning', 'text-dark');
    banner.classList.remove('text-white');
  });

  const vipItems = document.getElementsByClassName('testimonio-vip');
  for (const item of vipItems) item.classList.add('text-primary');

  const allParagraphs = document.getElementsByTagName('p');
  for (const p of allParagraphs) p.classList.add('text-danger');

  const firstTextInput = document.querySelector('#formContacto input[type="text"]');
  firstTextInput?.classList.add('bg-success', 'bg-opacity-10');

  const contactoButtons = document.querySelectorAll('#formContacto button');
  contactoButtons.forEach(btn => {
    btn.classList.remove('btn-primary', 'btn-outline-secondary');
    btn.classList.add('btn-danger');
  });

  const nombreInputs = document.getElementsByName('nombre');
  if (nombreInputs.length > 0) {
    const nombreInput = nombreInputs[0];
    nombreInput.classList.add('text-warning');
    const label = document.querySelector('label[for="cNombre"]');
    label?.classList.add('text-warning');
  }
});

// ======= WhatsApp flotante =======
document.addEventListener('DOMContentLoaded', () => {
  const waBtn = document.querySelector('.whatsapp-float');
  if (!waBtn) return;

  const h = new Date().getHours();
  const enHorario = h >= 9 && h < 18;
  const msg = enHorario ? '¡Respondo ahora!' : 'Fuera de horario, te contesto pronto';
  waBtn.title = `WhatsApp — ${msg}`;
  waBtn.setAttribute('aria-label', `Chatea por WhatsApp — ${msg}`);

  const telefono = '527221234567';
  const texto = encodeURIComponent('Hola, vengo del sitio de Profe Joako. Me interesa una playera.');
  waBtn.href = `https://wa.me/${telefono}?text=${texto}`;

  const UMBRAL = 300;
  const toggleWA = () => {
    if (window.scrollY > UMBRAL) waBtn.classList.add('show');
    else waBtn.classList.remove('show');
  };

  toggleWA();
  window.addEventListener('scroll', toggleWA, { passive: true });
});

// ======== Cambio de fondo dinámico con el mouse ========
document.addEventListener("mousemove", (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  const hue = Math.floor(x * 360);
  const lightness = 50 + y * 10;
  document.body.style.backgroundColor = `hsl(${hue}, 80%, ${lightness}%)`;
});

// ================== Carrito de compras ==================
const listaCarrito = document.getElementById("lista-carrito");
const contenedorProductos = document.getElementById("productos");

const productos = [
  { id: 1, nombre: "Producto 1", precio: 100 },
  { id: 2, nombre: "Producto 2", precio: 200 },
];

function agregarAlCarrito(producto) {
  const li = document.createElement("li");
  li.textContent = `${producto.nombre} — $${producto.precio}`;

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "X";
  btnEliminar.className = "btn btn-sm btn-danger ms-2";
  btnEliminar.onclick = () => li.remove();

  li.appendChild(btnEliminar);
  listaCarrito.appendChild(li);
}

productos.forEach(producto => {
  const btn = document.createElement("button");
  btn.textContent = `Agregar ${producto.nombre}`;
  btn.className = "btn btn-primary btn-sm m-1";
  btn.onclick = () => agregarAlCarrito(producto);
  contenedorProductos.appendChild(btn);
});

// === ICONO DEL CARRITO EN NAVBAR ===
const iconoCarrito = document.getElementById("icono-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const contenedorCarrito = document.getElementById("carrito-app");

iconoCarrito.addEventListener("click", () => {
  contenedorCarrito.classList.toggle("mostrar");
});

// Actualizar contador visual
function actualizarContador() {
  contadorCarrito.textContent = carrito.length;
}

// Modifica tus funciones existentes:
function agregarAlCarrito(producto) {
  carrito.push(producto);
  mostrarCarrito();
  actualizarContador();
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  mostrarCarrito();
  actualizarContador();
}
 