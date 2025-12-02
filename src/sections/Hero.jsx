import { useGSAP } from "@gsap/react"
import Button from "../components/Button"
import HeroExperience from "../components/HeroModels/HeroExperience"
import { words } from "../constants"
import gsap from "gsap"
import AnimatedCounter from "../components/AnimatedCounter"

const Hero = () => {
    useGSAP(() => {
        gsap.fromTo('.hero-text h1', {
            y: 50,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            stagger: 0.5,
            duration: 1,
            ease: 'power2.inOut'
        })
    }, [])
  return (
    <section className='relative overflow-hidden bg-[#0F0F1A] pb-24' id='hero'>
        {/* <div className='absolute top-0 left-0 z-10'>
            <img src='/images/bg.png' alt='background'/>
        </div> */}

        <div className='hero-layout bg-[#0F0F1A]'>
            {/* Left hero content */}
            <header className='flex flex-col justify-center md:w-full w-screen md:px-20 px-5'>
                <div className='flex flex-col gap-4'>
                    <div className='hero-text'>
                        <h1>The Building 
                            {/* <span className='slide'>
                                <span className='wrapper'>
                                    {words.map((word) => (
                                        <span key={word.text} className='flex items-center md:gap-3 gap-1 pb-2'>
                                            <img src={word.imgPath} alt={word.text} className='xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50'/>

                                            {word.text}
                                        </span>
                                    ))}
                                </span>
                            </span> */}
                        </h1>
                        <h1>Blocks Evolve</h1>
                        {/* <h1>that Deliver Results</h1> */}
                    </div>

                    <p className="text-white-50 md:text-xl relative z-10 pointer-events-none w-96">Where shapes transform and possibilities realign. The next evolution of decentralized architecture is here.</p>

                    <Button className="md:w-80 md:h-12 w-60 h-8" id="counter" text="Start building"/>
                </div>

            </header>

            {/* Right 3d model */}
            <figure>
                <div className="hero-3d-layout">
                    <HeroExperience />
                </div>
            </figure>
        </div>

        <AnimatedCounter />
    </section>
  )
}

export default Hero