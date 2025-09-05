import Aboutimg from "../assets/about.png";
export default function About() {
    return< section id="about" className="flex flex-col md:flex-row bg-tertiary">
        <div className="md:w-1/2">
            <img src={Aboutimg}/>
        </div>
        <div className=" md:w-1/2 flex justify-center">
        <div className="flex flex-col justify-center text-white">
            <h1 className="text-4xl border-b-4 mb-5 w-[170px] font-hero-font">About Me</h1>
        <p className=" pb-5 ">I am a passionate and motivated web developer with a strong interest in building clean, responsive,
             and user-friendly websites.</p>
             <p className="pb-5"> Currently focusing on front-end development with React,
             I enjoy learning new technologies and applying them to real-world projects.</p>
             <p className="pb-5 "> I believe in continuous growth and creativity, 
              and I’m excited to contribute my skills to innovative teams and projects.</p>

</div>
         
        </div>
    </section>
}