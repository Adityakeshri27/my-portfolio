import { motion } from "framer-motion";


const projects = [

  {
    title: "Hotel Management System",
    description:
      "A complete hotel management application to manage employee records, staff details, room allocation, reservations, check-in/check-out, billing, payment records and reports.",
    tech: [
      "Java",
      "MySQL"
    ]
  },


  {
    title: "Weather App",
    description:
      "A responsive weather application that fetches live weather data using Weather API and displays temperature, weather condition, humidity and wind speed.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "REST API"
    ]
  },


  {
    title: "Portfolio Website",
    description:
      "A modern responsive developer portfolio built using React and Tailwind CSS to showcase skills, education, certifications and projects.",
    tech: [
      "React",
      "Tailwind CSS",
      "JavaScript"
    ]
  }

];



const Projects = () => {


  return (

    <section
      id="projects"
      className="
      min-h-screen
      bg-slate-950
      text-white
      py-24
      "
    >


      <div className="max-w-6xl mx-auto px-6">


        <motion.h1

          initial={{
            opacity:0,
            y:-40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.7
          }}

          viewport={{
            once:true
          }}

          className="
          text-5xl
          font-bold
          mb-12
          "

        >

          My <span className="text-emerald-400">
            Projects
          </span>

        </motion.h1>




        <div className="
        grid
        md:grid-cols-2
        lg:grid-cols-3
        gap-8
        ">


        {
          projects.map((project,index)=>(


            <motion.div


              key={index}


              initial={{
                opacity:0,
                y:60
              }}


              whileInView={{
                opacity:1,
                y:0
              }}


              transition={{
                delay:index*0.2,
                duration:0.6
              }}


              viewport={{
                once:true
              }}


              whileHover={{
                y:-10
              }}


              className="
              bg-slate-900/70
              backdrop-blur-lg
              border
              border-slate-800
              rounded-2xl
              p-6
              hover:border-emerald-400
              transition
              "

            >


              <p className="
              text-emerald-400
              text-sm
              font-semibold
              mb-3
              ">
                Project {index+1}
              </p>



              <h2 className="
              text-2xl
              font-bold
              "
              >

                {project.title}

              </h2>




              <p className="
              text-slate-400
              mt-4
              leading-7
              "
              >

                {project.description}

              </p>




              <div className="
              flex
              flex-wrap
              gap-2
              mt-6
              ">


              {
                project.tech.map((item,i)=>(

                  <span

                    key={i}

                    className="
                    px-3
                    py-1
                    rounded-full
                    bg-emerald-400/10
                    text-emerald-300
                    text-sm
                    border
                    border-emerald-400/20
                    "

                  >

                    {item}

                  </span>


                ))
              }


              </div>



              <button

              className="
              mt-6
              px-5
              py-2
              rounded-lg
              border
              border-slate-700
              hover:border-emerald-400
              hover:text-emerald-400
              transition
              "

              >

                View Details

              </button>



            </motion.div>


          ))
        }


        </div>


      </div>


    </section>

  );

};


export default Projects;