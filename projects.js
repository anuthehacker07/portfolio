import websiteimg1 from '../assets/ecommerce.jpg'
import websiteimg2 from '../assets/cat.jpg'
import websiteimg3 from '../assets/website.jpg'

export default function Projects() {
    return<section id='project' className="flex flex-col py-20 px-5 justify-center bg-secondary text-white">
        < div className="w-full">
<div className=" flex flex-col px-5 py-10 w-1/2">
    <h1 className=" text-4xl border-b-4 mb-5 w-[140px] font-hero-font">Projects</h1>
    <p> These are some of my projects .I have build these using react,mern stack.Check them out</p>

</div>
</div>
<div className="w-full">
<div className='flex flex-col md:flex-row  px-5 gap-5'>
    <div className='relative'> 
            <img className='h-[200px] w-[500px] ' src={websiteimg1}/>
            <div className='project-desc'>
                <p className='text-center px-5 py-5'>
                A E-commerce website built with MERN stack.
            </p>

            </div>
            


    </div>
    <div className='relative'>
            <img className='h-[200px] ' src={websiteimg2}/>    
            <div className='project-desc'>
                <p className='text-center py-5'>
                A parallax scrolling webpage showcasing information and images of five popular cat breeds.
            </p>
            </div>
            

    </div>    
    <div className='relative'>
            <img className='h-[200px] ' src={websiteimg3}/>
            <div className='project-desc'>
                <p>
                This is a React app that displays a list of clothing items.


            </p>
            </div>
            
    </div>


</div>



</div>
    </section>
}