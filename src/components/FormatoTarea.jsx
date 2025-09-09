import React from 'react'

const FormatoTarea = ({texto,estado,clickEliminar}) => {
  return (
    <div>
        <h3>{texto}</h3>
        <p>{estado}</p>
        <button onClick={clickEliminar}>Eliminar</button>
        <button>Editar</button>
    </div>
  )
}

export default FormatoTarea