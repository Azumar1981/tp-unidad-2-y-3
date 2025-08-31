import logo from './logo.svg';
import './App.css';
import React, { useState } from "react";
import Titulo from './Components/Titulo';
import TarjetaDePerfil from './Components/TarjetaDePerfil';
import ListaDeHabilidades from './Components/ListaDeHabilidades';

function App() {
  const usuario = {
    nombre: 'Azucena',
    profesion: 'Estudiante',
    edad: '30 años'
  }

  const [mostrarLista, setMostrarLista] = useState(true);

  const toggleLista = () => {
    setMostrarLista(prev => !prev)
  }

  const habilidades = ['React', 'JavaScript', 'HTML'];

  return (
    <div className="App">
     <Titulo/>
     <TarjetaDePerfil nombre = {usuario.nombre} profesion = {usuario.profesion} edad = {usuario.edad}/>

     <button onClick={toggleLista}>
      {mostrarLista ? 'Ocultar habilidades': 'Mostrar habilidades'}
     </button>

     {mostrarLista && <ListaDeHabilidades habilidades={habilidades} />}

    </div>
  );
}

export default App;
