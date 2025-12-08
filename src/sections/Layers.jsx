// import HeroExperience from "../components/HeroModels/HeroExperience"
import LayerExperience from "../components/HeroModels/LayerExperience"
import { useState, useEffect } from "react"

const Layers = () => {
    const [activeLayer, setActiveLayer] = useState(0)
  
    const layerData = [
      {
        title: "BASE LAYER",
        subtitle: "Blockchain",
        description: "The immutable foundation. Secure, transparent, and decentralized ledger technology.",
        color: "#7B3FE4",
        size: "Large"
      },
      {
        title: "MIDDLE LAYER", 
        subtitle: "Protocols",
        description: "The connective framework. Smart protocols enabling seamless interoperability.",
        color: "#FF3CF0",
        size: "Medium"
      },
      {
        title: "TOP LAYER",
        subtitle: "dApps",
        description: "The user experience. Decentralized applications transforming interactions.",
        color: "#C8FF00",
        size: "Compact"
      }
    ]
  

  const currentLayer = layerData[activeLayer]

  // Auto-switch indicator dots
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLayer((prev) => (prev + 1) % 3)
    }, 3000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <section className='relative overflow-hidden bg-[#0F0F1A] pb-24' id='layers'>
      <div className='hero-layout bg-[#0F0F1A]'>
        {/* Left text content */}
        <div className='flex flex-col justify-center md:w-full w-screen md:px-20 px-5'>
          <div className='flex flex-col gap-6'>
            <div className='hero-text'>
              {/* <h1 className="text-4xl md:text-6xl font-bold">The Building</h1>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Blocks Evolve</h1> */}
              
              {/* Dynamic layer text */}
              <div className="transition-all duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex gap-2">
                    {layerData.map((_, index) => (
                      <div 
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === activeLayer ? 'scale-125' : 'opacity-30'
                        }`}
                        style={{ backgroundColor: currentLayer.color }}
                      />
                    ))}
                  </div>
                  <span 
                    className="text-sm font-semibold uppercase tracking-wider"
                    style={{ color: currentLayer.color }}
                  >
                    {currentLayer.title}
                  </span>
                </div>
                
                <h2 
                  className="text-5xl md:text-7xl font-bold mb-4 transition-all duration-500"
                  style={{ color: currentLayer.color }}
                >
                  {currentLayer.subtitle}
                </h2>
                
              </div>
            </div>

            <p className="text-white-70 md:text-lg max-w-lg">
              {currentLayer.description}
            </p>

            <p className="text-white-50 md:text-xl max-w-lg italic">
              "Circular perfection meets infinite scalability. Our multi-layered approach redefines boundaries."
            </p>
            
            {/* Manual controls */}
            <div className="flex gap-4 mt-4">
              {layerData.map((layer, index) => (
                <button
                  key={index}
                  onClick={() => setActiveLayer(index)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                    index === activeLayer 
                      ? 'scale-105 shadow-xl' 
                      : 'opacity-70 hover:opacity-100 hover:scale-95'
                  }`}
                  style={{ 
                    backgroundColor: index === activeLayer ? layer.color + '40' : 'transparent',
                    border: `2px solid ${layer.color}${index === activeLayer ? 'FF' : '40'}`,
                    color: layer.color
                  }}
                >
                  {layer.subtitle}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right 3d model */}
        <figure>
          <div className="layer-3d-layout">
            <LayerExperience onLayerChange={setActiveLayer} />
          </div>
        </figure>
      </div>
    </section>
  )
}

export default Layers