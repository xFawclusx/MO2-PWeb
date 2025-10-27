import { useState } from 'react'
import './App.css'
import ListaTareas from './componentes/ListaTareas'

function App() {

  const[tareas, setTareas] = useState([]);

   const agregarTarea = (texto) => {
    if (texto.trim() !== "") {
      const nuevaTarea = {
        id: Date.now(),      // ID único
        texto: texto,        // El texto de la tarea
        completada: false    // Estado inicial
      };
      setTareas([nuevaTarea, ...tareas]);
    }
  }
  const eliminarTarea = (id) => {
    const nuevasTareas = tareas.filter(tarea => tarea.id !== id);
    setTareas(nuevasTareas);
  }

  const tareasCompletas=(id)=>{
    const nuevasTareas = tareas.map(tarea=>
      tarea.id == id ? {...tarea, completada: !tarea.completada} : tarea
    )
    setTareas(nuevasTareas)
  }

  //reodrdenar
  const tareasOrdenadas= [
    ...tareas.filter(tarea=> !tarea.completada),
    ...tareas.filter(tarea => tarea.completada)
  ]



  return (
    <div className="contenedorGeneral">
      <h1>LISTA DE TAREAS</h1>
      <ListaTareas 
        tareas={tareasOrdenadas} 
        agregarTarea={agregarTarea} 
        eliminarTarea={eliminarTarea}
        tareasCompletas={tareasCompletas}
        />
    </div>
  )
}

export default App
