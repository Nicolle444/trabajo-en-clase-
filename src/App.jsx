import './App.css'
import Titulo from './components/Titulo' 
import Buton from './components/Buton'
import Profile from './components/Profile'
import MisDatos from './components/MisDatos'
import { useState } from "react";
import { PerfilProvider } from './context/PerfilContext'
import BotonRollPerdonaje from './components/BotonRollPerdonaje'



function App() {

  let logueado = true;
  const [count,setCount] = useState(0);
  function handleClick(){
    console.log("Me hicieron click");
    setCount(count + 1);
  }

  return(
    <>
      <PerfilProvider>
        <Titulo></Titulo>
        <Buton count = {count} onClick = {handleClick}/>
        <Buton count = {count} onClick = {handleClick}/>
        <Profile></Profile>
        <br/>
        <BotonRollPerdonaje></BotonRollPerdonaje>
        <br/>
        <div>
          {logueado ? <MisDatos />:<p>No estás logueado</p> }
        </div>
      </PerfilProvider>

    </>    

  )
}

export default App
