// import HeroExperience from "../components/HeroModels/HeroExperience"
import LayerExperience from "../components/HeroModels/LayerExperience"

const Layers = () => {
  return (
    <section className='relative overflow-hidden bg-[#0F0F1A] pb-24' id='layers'>
        

        <div className='hero-layout bg-[#0F0F1A]'>
            {/* Left text content */}
            <div className='flex flex-col justify-center md:w-full w-screen md:px-20 px-5'>
                <div className='flex flex-col gap-4'>
                    <div className='hero-text'>
                        <h1>The Building</h1>
                        <h1>Blocks Evolve</h1>
                        {/* <h1>that Deliver Results</h1> */}
                    </div>

                    <p className="text-white-50 md:text-xl relative z-10 pointer-events-none w-96">Where shapes transform and possibilities realign. The next evolution of decentralized architecture is here.</p>

                </div>

            </div>

            {/* Right 3d model */}
            <figure>
                <div className="layer-3d-layout">
                    <LayerExperience />
                </div>
            </figure>
        </div>

        {/* <AnimatedCounter /> */}
    </section>
  )
}

export default Layers