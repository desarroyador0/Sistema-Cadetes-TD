import canal_realtime from "/Scripts/conexion_realtime.js";

canal_realtime();
window.onload = () => {
    if (!localStorage.getItem("id_cadete")) {
        return window.location.href = "/";
    }
}
document.getElementById("boton_deslogueo").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "/";
});