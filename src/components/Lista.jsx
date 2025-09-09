import FormatoTarea from "./FormatoTarea"
import { deleteData } from "../services/fetch.js"

function Lista({listaTareas}) {

  const eliminarTarea = async (id) => {
  try {
    await deleteData("tareas", id);
  } catch (error) {
    console.error("Error al eliminar tarea:", error);
  }
};
  return (
    <div>
      {listaTareas.map((tarea)=>{
        return(
          <FormatoTarea
            key={tarea.id}
            texto={tarea.texto}
            estado={tarea.completada}
            clickEliminar={()=>eliminarTarea(tarea.id)}
          />
        )
      })}
        
    </div>
  )
}



export default Lista