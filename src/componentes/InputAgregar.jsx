import React, { useState } from 'react'
import '../estilos/InputAgregar.css'

const InputAgregar = ({valor, setValor}) => {

    const manejarInput = (e) =>{
      setValor(e.target.value)
    }
    
  return (
    <div>
      <input  type="text" placeholder="Agregar nuevo elemento" className='inputAgregar' value={valor} onChange={manejarInput}/>
    </div>
  )
}

export default InputAgregar
