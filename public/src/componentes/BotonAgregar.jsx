
import React from 'react'
import '../estilos/BotonAgregar.css'

const BotonAgregar = ({manejarClick}) => {
  return (
    <div>
      <button  className='boton-agregar' onClick={manejarClick}>Agregar</button>
    </div>
  )
}

export default BotonAgregar
