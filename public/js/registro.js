const formRegistro = document.getElementById("formRegistro");
const mensaje = document.getElementById("mensaje");

formRegistro.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const clave = document.getElementById("clave").value;
  const confirmarClave = document.getElementById("confirmarClave").value;

  mensaje.textContent = "";
  mensaje.className = "mensaje";

  if (clave !== confirmarClave) {
    mensaje.textContent = "Las contraseñas no coinciden";
    mensaje.classList.add("error");
    return;
  }

  try {
    const respuesta = await fetch("/api/auth/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, correo, clave })
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      mensaje.textContent = datos.mensaje || "Error al registrar";
      mensaje.classList.add("error");
      return;
    }

    mensaje.textContent = "Registro exitoso, redirigiendo al login...";
    mensaje.classList.add("exito");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  } catch (error) {
    mensaje.textContent = "No se pudo conectar con el servidor";
    mensaje.classList.add("error");
  }
});
