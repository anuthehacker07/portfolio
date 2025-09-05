import HeroImg from '../assets/hero1.png'
import { AiOutlineTwitter, AiOutlineLinkedin, AiOutlineGithub } from "react-icons/ai";

export default function Hero() {

    return  <section className='flex flex-col md:flex-row px-5 py-32 bg-secondary justify-center'>
        <div className='w-1/2 flex flex-col'>   
            <h1 className=' text-white text-6xl font-hero-font'>Hi, <br/> Im Anuprabha.B  
        <p className='text-2xl'>A passionate Frontend Developer skilled in React and web technologies.</p>
        </h1>
        <div className='flex py-10'>

            <a
              href="https://github.com/anuthehacker07"
              target="_blank"
              rel="noopener noreferrer"
              className='pr-5 hover:text-gray-400'
            >
              <AiOutlineGithub size={40}/>
            </a>
            <a
              href="https://www.linkedin.com/in/anuprabha-balamurugan-92b341372"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500"
            >
              <AiOutlineLinkedin size={40}/>
            </a>
        </div>

        </div>
        
        
        <img className=' md:w-1/2' src={HeroImg} />
    </section>
}
