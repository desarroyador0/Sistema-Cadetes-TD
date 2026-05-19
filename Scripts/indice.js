import supabase from "./supab_publico.js";

async function generateHash(contra) {
  const encoder = new TextEncoder();
  const data = encoder.encode(contra);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

document.getElementById("logueo").addEventListener("submit", async (e) => {
    e.preventDefault();
    const hash_cont = await generateHash(document.getElementById("Codigo").value.trim());

    if (hash_cont) {
        const { data, error } = await supabase
            .from('Cadete')
            .select('*')
            .eq('Codigo_seguridad', hash_cont)
            .maybeSingle();

        if (error || !data) {
            alert("No se encontró el usuario, por favor contactar con soporte.");
        } else {
            localStorage.setItem("id_cadete", data.ID_Cadete);
            localStorage.setItem("nombre_cadete", data.Nombre);
            localStorage.setItem("telefono_cadete", data.Telef);
            localStorage.setItem("tipo_vehi", data.Tipo_Vehi);
            localStorage.setItem("ubicacion_cadete", data.Ubicacion);
            localStorage.setItem("fecha_union_cadete", data.F_Creac);
            try {
                const response = await fetch("/actualizar_estado", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        id_cadete: data.ID_Cadete,
                        nuevo_estado: "libre"
                    })
                });
            } catch (error) {
                console.error("Error en la solicitud para actualizar el estado del cadete:", error);
            }

            return window.location.href = "/Plantillas/Dashboard_SPA.html";
        
        }
    } else {
        return;
    }
});
