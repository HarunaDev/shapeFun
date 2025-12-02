import NavBar from "./components/NavBar"
import Hero from "./sections/Hero"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Modular from "./sections/Modular";

const App = () => {
  return (

    <>
      <BrowserRouter>
      <NavBar />
      {/* <Routes> */}
        
      <main>
        <Hero />
        <Modular />
      </main>
        {/* </Routes> */}
      </BrowserRouter>
    </>
    
    
  )
}

export default App