import React from 'react'
import Formulario from './Formulario'
import Tarea from './Tarea'

const ListaTareas = ({tareas, agregarTarea, eliminarTarea, tareasCompletas, tareasOrdenadas}) => {
    
  return (
    <div className="contenedorTareas">
      <Formulario agregarTarea={agregarTarea}/>
      {tareas.map((tarea) => (
        <Tarea 
        tareas={tareasOrdenadas}
          key={tarea.id} 
          texto={tarea} 
          eliminarTarea={eliminarTarea}
          tareasCompletas={tareasCompletas}/>
      ))}
      </div>
  )
}

export default ListaTareas
