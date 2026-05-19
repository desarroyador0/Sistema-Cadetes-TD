import canal_realtime from "/Scripts/conexion_realtime.js";
const id_cadete = localStorage.getItem("id_cadete");
const nombre_cadete = localStorage.getItem("nombre_cadete");
const telefono_cadete = localStorage.getItem("telefono_cadete");
const tipo_vehi = localStorage.getItem("tipo_vehi");
const ubicacion_cadete = localStorage.getItem("ubicacion_cadete");
const fecha_union_cadete = localStorage.getItem("fecha_union_cadete");
canal_realtime();

window.onload = async () => {
    if (!localStorage.getItem("id_cadete")) {
        return window.location.href = "/";
    }
    else{
        await login();
    }
}

async function login() {
    try {
        const response = await fetch("/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_cadete }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Error desconocido");
        }
        alert("Sesión iniciada correctamente");
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        alert("Error al iniciar sesión: " + error.message);
    }
}

document.getElementById("boton_actualizar").addEventListener("click", async () => {
    const nueva_ubicacion = await obtener_ubi();
    try {
        const response = await fetch("/actualizar_ubicacion", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_cadete, nueva_ubicacion }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Error desconocido");
        }
        alert("Ubicación actualizada correctamente");
    } catch (error) {
        console.error("Error al actualizar ubicación:", error);
        alert("Error al actualizar ubicación: " + error.message);
    }
});

function obtener_ubi() {
    if (navigator.geolocation) {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    resolve(`SRID=4326;POINT(${lon} ${lat})`);
                },
                (error) => {
                    reject(new Error("No se pudo obtener la ubicación: " + error.message));
                }
            );
        });
    } else {
        throw new Error("Geolocalización no es soportada por este navegador.");
    }
}

async function deslogueo() {
        try {
        const response = await fetch("/logout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_cadete }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Error desconocido");
        }
        alert("Sesión cerrada correctamente");
    } catch (error) {
        console.error("Error al cerrar sesión:", error);
        alert("Error al cerrar sesión: " + error.message);
    }
}

document.getElementById("boton_deslogueo").addEventListener("click", async () => {
    localStorage.clear();
    await deslogueo();
    window.location.href = "/";
});