const formulario = document.getElementById("formLogin");
const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("btnEntrar");

// Si ya hay sesión activa
fetch("/api/auth/verificar")
    .then((respuesta) => {
        if (respuesta.ok) window.location.replace("dashboard.html");
    })
    .catch(() => {});

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    mensaje.textContent = "";
    boton.disabled = true;

    const correo = document.getElementById("correo").value.trim();
    const contrasena = document.getElementById("contrasena").value;

    try {
        const respuesta = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ correo, contrasena })
        });
        const datos = await respuesta.json();

        if (datos.ok) {
            window.location.href = "dashboard.html";
        } else {
            mensaje.textContent = datos.mensaje;
        }
    } catch (error) {
        mensaje.textContent = "Error al conectar con el servidor";
    } finally {
        boton.disabled = false;
    }
});
