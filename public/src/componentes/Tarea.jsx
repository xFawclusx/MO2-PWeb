import React from 'react'
import TextoTarea from './TextoTarea'
import BotonEliminar from './BotonEliminar'
import '../estilos/Tarea.css'

const Tarea = ({texto, eliminarTarea, tareasCompletas}) => {
  return (
    <div className={`tarea ${texto.completada ? 'tarea-completada' : ''}`}>
      <TextoTarea 
        texto={texto}
        tareasCompletas={tareasCompletas}/>
      <BotonEliminar 
        id={texto.id}
        eliminarTarea={eliminarTarea}/>
    </div>
  )
}

export default Tarea
