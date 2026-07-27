const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

const rejilla = document.getElementById("rejillaInstrumentos");
const mensajeLista = document.getElementById("mensajeLista");
const buscador = document.getElementById("buscador");
const filtroFamilia = document.getElementById("filtroFamilia");

const dialogo = document.getElementById("dialogoFormulario");
const formInstrumento = document.getElementById("formInstrumento");
const tituloFormulario = document.getElementById("tituloFormulario");
const mensajeFormulario = document.getElementById("mensajeFormulario");

let instrumentos = []; // Copia local de los datos para poder filtrar sin llamar al servidor cada vez

// ------------------- Consultar todos los instrumentos (Fetch GET) -------------------
async function cargarInstrumentos() {
  mensajeLista.textContent = "Cargando...";
  mensajeLista.className = "mensaje";

  try {
    const respuesta = await fetch("/api/instrumentos", {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}` }
    });

    if (respuesta.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "login.html";
      return;
    }

    instrumentos = await respuesta.json();
    mensajeLista.textContent = "";
    renderizarInstrumentos();
  } catch (error) {
    mensajeLista.textContent = "No se pudieron cargar los instrumentos";
    mensajeLista.classList.add("error");
  }
}

// ------------------- Buscar y filtrar (en el navegador, sobre los datos ya cargados) -------------------
function renderizarInstrumentos() {
  const textoBusqueda = buscador.value.toLowerCase();
  const familiaSeleccionada = filtroFamilia.value;

  const filtrados = instrumentos.filter((item) => {
    const coincideNombre = item.nombre.toLowerCase().includes(textoBusqueda);
    const coincideFamilia = familiaSeleccionada ? item.familia === familiaSeleccionada : true;
    return coincideNombre && coincideFamilia;
  });

  rejilla.innerHTML = "";

  if (filtrados.length === 0) {
    mensajeLista.textContent = "No hay instrumentos que coincidan con la búsqueda";
    return;
  }

  mensajeLista.textContent = "";

  filtrados.forEach((item) => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-instrumento";

    const imagen = item.imagenUrl || "https://placehold.co/300x150?text=Instrumento";

    tarjeta.innerHTML = `
      <img src="${imagen}" alt="${item.nombre}">
      <div class="contenido">
        <h3>${item.nombre}</h3>
        <p><strong>País:</strong> ${item.paisOrigen || "-"}</p>
        <p><strong>Familia:</strong> ${item.familia || "-"}</p>
        <p><strong>Material:</strong> ${item.materialPrincipal || "-"}</p>
        <div class="acciones-tarjeta">
          <button class="btn-editar" data-id="${item._id}">Editar</button>
          <button class="btn-eliminar" data-id="${item._id}">Eliminar</button>
        </div>
      </div>
    `;

    rejilla.appendChild(tarjeta);
  });

  // Conectar botones de editar y eliminar recién creados
  document.querySelectorAll(".btn-editar").forEach((boton) => {
    boton.addEventListener("click", () => abrirFormularioEdicion(boton.dataset.id));
  });

  document.querySelectorAll(".btn-eliminar").forEach((boton) => {
    boton.addEventListener("click", () => eliminarInstrumento(boton.dataset.id));
  });
}

buscador.addEventListener("input", renderizarInstrumentos);
filtroFamilia.addEventListener("change", renderizarInstrumentos);

// ------------------- Abrir formulario para crear -------------------
document.getElementById("btnNuevo").addEventListener("click", () => {
  formInstrumento.reset();
  document.getElementById("instrumentoId").value = "";
  tituloFormulario.textContent = "Nuevo instrumento";
  mensajeFormulario.textContent = "";
  dialogo.showModal();
});

document.getElementById("btnCancelar").addEventListener("click", (evento) => {
  evento.preventDefault();
  dialogo.close();
});

// ------------------- Abrir formulario para editar -------------------
function abrirFormularioEdicion(id) {
  const item = instrumentos.find((i) => i._id === id);
  if (!item) return;

  document.getElementById("instrumentoId").value = item._id;
  document.getElementById("nombre").value = item.nombre || "";
  document.getElementById("paisOrigen").value = item.paisOrigen || "";
  document.getElementById("region").value = item.region || "";
  document.getElementById("familia").value = item.familia || "Cuerda";
  document.getElementById("materialPrincipal").value = item.materialPrincipal || "";
  document.getElementById("formaGeneralUso").value = item.formaGeneralUso || "";
  document.getElementById("sonidoCaracteristico").value = item.sonidoCaracteristico || "";
  document.getElementById("antiguedadEstimada").value = item.antiguedadEstimada || "";
  document.getElementById("imagenUrl").value = item.imagenUrl || "";

  tituloFormulario.textContent = "Editar instrumento";
  mensajeFormulario.textContent = "";
  dialogo.showModal();
}

// ------------------- Crear o modificar (Fetch POST / PUT) -------------------
formInstrumento.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const id = document.getElementById("instrumentoId").value;

  const datos = {
    nombre: document.getElementById("nombre").value,
    paisOrigen: document.getElementById("paisOrigen").value,
    region: document.getElementById("region").value,
    familia: document.getElementById("familia").value,
    materialPrincipal: document.getElementById("materialPrincipal").value,
    formaGeneralUso: document.getElementById("formaGeneralUso").value,
    sonidoCaracteristico: document.getElementById("sonidoCaracteristico").value,
    antiguedadEstimada: document.getElementById("antiguedadEstimada").value,
    imagenUrl: document.getElementById("imagenUrl").value
  };

  const url = id ? `/api/instrumentos/${id}` : "/api/instrumentos";
  const metodo = id ? "PUT" : "POST";

  try {
    const respuesta = await fetch(url, {
      method: metodo,
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datos)
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      mensajeFormulario.textContent = resultado.mensaje || "Error al guardar";
      mensajeFormulario.className = "mensaje error";
      return;
    }

    dialogo.close();
    cargarInstrumentos();
  } catch (error) {
    mensajeFormulario.textContent = "No se pudo conectar con el servidor";
    mensajeFormulario.className = "mensaje error";
  }
});

// ------------------- Eliminar (Fetch DELETE) -------------------
async function eliminarInstrumento(id) {
  const confirmar = confirm("¿Seguro que deseas eliminar este instrumento?");
  if (!confirmar) return;

  try {
    const respuesta = await fetch(`/api/instrumentos/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    });

    if (!respuesta.ok) {
      const resultado = await respuesta.json();
      alert(resultado.mensaje || "Error al eliminar");
      return;
    }

    cargarInstrumentos();
  } catch (error) {
    alert("No se pudo conectar con el servidor");
  }
}

// ------------------- Cerrar sesión -------------------
document.getElementById("btnCerrarSesion").addEventListener("click", () => {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
  window.location.href = "login.html";
});

// Carga inicial
cargarInstrumentos();
