import personal from "../data/personal";
import profile from "../assets/profile.jpg";
import { Typewriter } from "react-simple-typewriter";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
        id="home"
 className="
 relative 
 overflow-hidden 
 min-h-screen 
 bg-slate-950 
 text-white 
 flex 
 items-center
 pt-28
 lg:pt-0
 "
        
    >
        <div className="absolute top-32 left-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-[120px]"></div>

        <div className="absolute bottom-20 right-20 h-80 w-80 rounded-full bg-blue-500/20 blur-[150px]"></div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>

          <p className="text-emerald-400 text-lg mb-3">
            👋 Hello, I'm
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent">
            {personal.name}
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-slate-300">
            <Typewriter
                words={[
                "Java Full Stack Developer",
                "Backend Developer",
                "Spring Boot Developer",
                "React Developer",
        ]}
        loop={0}
        cursor
        cursorStyle="|"
        typeSpeed={70}
        deleteSpeed={50}
        delaySpeed={1800}
       />
       </h2>

          <p className="mt-8 text-lg leading-8 text-slate-400 max-w-xl">
            {personal.tagline}
          </p>
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 px-4 py-2 rounded-full mt-8">
               <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Open to Internship & Full-Time Opportunities
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">

         <motion.a
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  href={personal.resume}
  download
  className="
  bg-emerald-500
  text-black
  px-7
  py-3
  rounded-xl
  font-semibold
  hover:bg-emerald-400
  "
>
  Download Resume
</motion.a>

    <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href="#projects"
        className="px-7 py-3 rounded-xl border border-slate-600 hover:border-emerald-400 hover:text-emerald-400 transition"
    >
        View Projects
    </motion.a>

      </div>
      <div className="flex gap-6 mt-8 text-2xl">

    <motion.a
        whileHover={{ y: -5, scale: 1.2 }}
        href={personal.github}
        target="_blank"
        rel="noreferrer"
        className="hover:text-emerald-400 transition"
    >
        <FaGithub />
    </motion.a>

    <a
        href={personal.linkedin}
        target="_blank"
        rel="noreferrer"
        className="hover:text-emerald-400 transition"
    >
        <FaLinkedin />
    </a>
 
    <a
        href={`mailto:${personal.email}`}
        className="hover:text-emerald-400 transition"
    >
        <FaEnvelope />
    </a>
    <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400"
    >
        ↓ Scroll
    </motion.div>

      </div>

    </div>

        {/* Right Image */}

        <div className="relative flex justify-center">

          <div className="absolute h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"></div>

          <motion.img
            src={profile}
            alt="Aditya Keshri"
            animate={{ y: [0, -10, 0] }}
            whileHover={{
            scale: 1.05,
            rotate: 1,
        }}
            transition={{
            duration: 4,
            repeat: Infinity,
           }}
          className="
w-64 h-64
sm:w-80 sm:h-80
object-cover
rounded-full
border-2 border-emerald-400
shadow-[0_0_80px_rgba(16,185,129,0.45)]
"
        />

        </div>

      </div>
    </section>
  );
};

export default Hero;