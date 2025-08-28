//import logo from './logo.svg';
import './App.css';

import Titulo from "./components/Titulo";
import TarjetaDePerfil from "./components/TarjetaDePerfil";
import { useState } from "react";
import ListaDeHabilidades from "./components/ListaDeHabilidades";


function App() {
  
  const usuario = {
    nombre: "Sebastián",
    profesion: "Estudiante de Analisis de Sistema",
    edad: 25,
  };

  
  const [mostrarLista, setMostrarLista] = useState(true);


  const cambiarEstado = () => {
    setMostrarLista(!mostrarLista);
  };


  const habilidades = ["React", "JavaScript", "HTML"];
  return (
    <div>
      <Titulo />
      <TarjetaDePerfil usuario={usuario} />

      <button onClick={cambiarEstado}>
        {mostrarLista ? "Ocultar habilidades" : "Mostrar habilidades"}
      </button>

      {mostrarLista && <ListaDeHabilidades habilidades={habilidades} />}
    </div>
  );
}

export default App;
