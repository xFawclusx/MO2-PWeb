import React from 'react'
import '../estilos/BotonEliminar.css'

const BotonEliminar = ({id, eliminarTarea}) => {

  const manejarEliminar = () =>{
    eliminarTarea(id)
  }
  
  return (
    <div>
      <button className='botonEliminar' onClick={manejarEliminar}>Eliminar</button>
    </div>
  )
}

export default BotonEliminar
