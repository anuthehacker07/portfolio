import resumeimg from '../assets/resume.jpg'
import resumepdf from '../assets/resume.pdf' 

export default function Resume() {
    return (
        <section id="resume" className='flex flex-col md:flex-row bg-tertiary py-20 px-5 justify-center items-center'>
            <div className='py-5 md:w-1/2 flex justify-end'>
                <img className='w-[300px]' src={resumeimg} alt="Resume preview"/>
            </div>
            <div className='md:w-1/2 flex justify-center '>
                <div className='flex flex-col justify-center text-white'>
                    <h1 className='text-4xl border-b-4 border-primary mb-5 w-[140px] font-hero-font'>Resume</h1>
                    <p className='pb-5'>
                        You can view my resume 
                        <a 
                            className='btn ml-2' 
                            href={resumepdf} 
                            download="resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Download
                        </a>
                    </p>
                </div>
            </div>
        </section>
    );
}