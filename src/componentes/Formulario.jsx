import React, {useState} from 'react'
import InputAgregar from './InputAgregar'
import BotonAgregar from './BotonAgregar'
import '../estilos/Formulario.css'

const Formulario = ({agregarTarea}) => {
  
  const [valor, setValor] = useState('');

  const manejarClick = () => {
    if (valor.trim() !== "") {
      agregarTarea(valor);
      setValor('');
    }
  }

  return (
    <div className="formularioContenedor">
      <div className="formulario">
        <InputAgregar valor={valor} setValor={setValor}/>
        <BotonAgregar manejarClick={manejarClick}/>
      </div>

    </div>
  )
}

export default Formulario
