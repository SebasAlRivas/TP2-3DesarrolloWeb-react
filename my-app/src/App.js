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


  const alternarVisibilidad = () => {
    setMostrarLista(!mostrarLista);
  };


  const habilidades = ["React", "JavaScript", "HTML"];
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <Titulo />
      <TarjetaDePerfil usuario={usuario} />

      <button onClick={alternarVisibilidad}>
        {mostrarLista ? "Ocultar habilidades" : "Mostrar habilidades"}
      </button>

      {mostrarLista && <ListaDeHabilidades habilidades={habilidades} />}
    </div>
  );
}

export default App;
