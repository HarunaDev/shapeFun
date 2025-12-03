import NavBar from "./components/NavBar"
import Hero from "./sections/Hero"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Modular from "./sections/Modular";
import Partners from "./sections/Partners";

const App = () => {
  return (

    <>
      <BrowserRouter>
      <NavBar />
      {/* <Routes> */}
        
      <main>
        <Hero />
        <Modular />
        <Partners />
      </main>
        {/* </Routes> */}
      </BrowserRouter>
    </>
    
    
  )
}

export default App