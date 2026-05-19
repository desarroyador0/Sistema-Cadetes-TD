import supabase from "./supab_publico.js";
 export default function canal_realtime() {
    const idCadete = localStorage.getItem("id_cadete");

    if (!idCadete) {
      console.warn("No hay id_cadete en localStorage; no se inicializa canal realtime.");
      return null;
    }

    const channel = supabase
      .channel('Recibo_pedidos_asignados')
      .on(
        'postgres_changes', 
        { 
          event: 'UPDATE', 
          schema: 'public', 
          table: 'Pedido',
          filter: `ID_Cadete=eq.${idCadete}`
      }, 
      (payload) => {
        console.log('¡Llegó el UPDATE de la base de datos!', payload);
      }
    )
    .subscribe((status) => {
      // Esto te va a ayudar a saber si se conectó bien al websocket
      console.log('Estado de la suscripción:', status); 
    });

  console.log('Canal inicializado:', channel);
 }
