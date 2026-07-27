const formLogin = document.getElementById("formLogin");
const mensaje = document.getElementById("mensaje");

formLogin.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const correo = document.getElementById("correo").value;
  const clave = document.getElementById("clave").value;

  mensaje.textContent = "";
  mensaje.className = "mensaje";

  try {
    const respuesta = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo, clave })
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      mensaje.textContent = datos.mensaje || "Error al iniciar sesión";
      mensaje.classList.add("error");
      return;
    }

    localStorage.setItem("token", datos.token);
    localStorage.setItem("usuario", JSON.stringify(datos.usuario));

    window.location.href = "index.html";
  } catch (error) {
    mensaje.textContent = "No se pudo conectar con el servidor";
    mensaje.classList.add("error");
  }
});
