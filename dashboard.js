async function verificarSesion() {
    try {
        const respuesta = await fetch("/api/auth/verificar");
        const datos = await respuesta.json();

        if (!datos.ok) {
            window.location.replace("index.html");
            return;
        }

        document.getElementById("nombre").textContent = datos.nombre;
        document.getElementById("correo").textContent = datos.correo;
        document.getElementById("rol").textContent = datos.rol;
        document.getElementById("registro").textContent = datos.registro || "";

        // El administrador no tiene número de registro
        document.getElementById("registro").hidden = !datos.registro;
        document.getElementById("etiquetaRegistro").hidden = !datos.registro;
        document.getElementById("panel").hidden = false;
    } catch (error) {
        window.location.replace("index.html");
    }
}

document.getElementById("btnSalir").addEventListener("click", async () => {
    // Pregunta antes de cerrar la sesión
    if (!confirm("¿Seguro que quieres cerrar sesión?")) {
        return;
    }

    await fetch("/api/auth/logout", { method: "POST" });
    window.location.replace("index.html");
});

window.addEventListener("pageshow", verificarSesion);
