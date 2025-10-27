import React from 'react'
import '../estilos/TextoTarea.css'

const TextoTarea = ({texto, tareasCompletas}) => {
  
  const manejarCheck = ()=>{
    tareasCompletas(texto.id)
  }


  return (
    <div className={`textoTarea ${texto.completada ? 'textoTarea-completada' : ''}`}>
      <input 
        type="checkbox"
        checked={texto.completada}
        onChange={manejarCheck}
        />
        <p className={texto.completada ? 'texto-tachado' : ''}>{texto.texto}</p>
    </div>
  )
}

export default TextoTarea
