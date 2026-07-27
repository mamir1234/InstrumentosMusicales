// se obtiene el token
const token = localStorage.getItem("token");

// Si no hay token, regresa al login
if (!token) {
  window.location.href = "login.html";
}

// Mostrar datos del usuario guardados en Local Storage
const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
document.getElementById("nombreUsuario").textContent = usuario.nombre || "";
document.getElementById("correoUsuario").textContent = usuario.correo || "";

// Verificar que el token siga siendo válido consultando el perfil
async function verificarSesion() {
  try {
    const respuesta = await fetch("/api/auth/perfil", {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}` }
    });

    if (!respuesta.ok) {
      cerrarSesion();
    }
  } catch (error) {
    console.error("Error al verificar la sesión:", error);
  }
}

function cerrarSesion() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
  window.location.href = "login.html";
}

document.getElementById("btnCerrarSesion").addEventListener("click", cerrarSesion);

verificarSesion();
