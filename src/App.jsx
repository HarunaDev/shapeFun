import NavBar from "./components/NavBar"
import Hero from "./sections/Hero"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Modular from "./sections/Modular";
import Partners from "./sections/Partners";
import Download from "./sections/Download";
import Footer from "./sections/Footer";
import Layers from "./sections/Layers";

const App = () => {
  return (

    <>
      <BrowserRouter>
      <NavBar />
      {/* <Routes> */}
        
      <main>
        <Hero />
        <Modular />
        <Layers />
        <Partners />
        <Download />
      </main>

      <Footer />
        {/* </Routes> */}
      </BrowserRouter>
    </>
    
    
  )
}

export default App