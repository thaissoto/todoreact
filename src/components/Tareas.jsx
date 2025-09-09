import { useState } from "react"
import { postData } from "../services/fetch.js"
import { useEffect } from "react"
function Tareas() {
  const [textoTarea, setTextoTarea] = useState('')

  /*
      Crear la función asincróna para tomar los datos y enviarlos al postData
  */

  const agregarTarea = async () => {
    const nuevaTarea = {
      texto: textoTarea,
      completada: false,
    }

    try {
      const respuesta = await postData("tareas", nuevaTarea)
      console.log("Tarea agregada:", respuesta)
      setTextoTarea("")
    } catch (error) {
      console.error("Error al agregar tarea:", error)
    }
  }

  return (
    <div className="todo-input">
      <input
        type="text"
        onChange={(e) => setTextoTarea(e.target.value)}
        placeholder="Ingresar tarea"
        onKeyDown={(e)=>{
          if (e.key === "Enter") {
            agregarTarea()
          }
        }}
      />
      <button 
        onClick={agregarTarea}
      className="btn-add">Agregar</button>
    </div>
  )
}
export default Tareas