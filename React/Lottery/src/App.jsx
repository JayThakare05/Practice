import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Ticket from './components/Ticket'
import Lottery from './components/Lottery'
function App() {
  
  let winningCond = (arr) => {
  return arr[0]==0;
};

   
  return (
    <>
      
      <Lottery n={3} winningCond={winningCond} />
    </>
  )
}

export default App
