import { motion } from "framer-motion";

const skills = [
  {
    category: "Backend Development",
    items: [
      "Java",
      "Spring Boot",
      "REST API",
      "JDBC"
    ]
  },

  {
    category: "Frontend Development",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS"
    ]
  },

  {
    category: "Database",
    items: [
      "MySQL",
      "SQL"
    ]
  },

  {
    category: "Tools & Others",
    items: [
      "Git",
      "GitHub",
      "Intellij IDEA",
      "VS Code"
    ]
  }

];


const Skills = () => {

  return (

    <section
      id="skills"
      className="
      min-h-screen
      bg-slate-950
      text-white
      py-24
      "
    >

      <div className="max-w-6xl mx-auto px-6">


        {/* Heading */}

        <motion.div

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

        >

          <h1 className="text-5xl font-bold mb-12">

            My <span className="text-emerald-400">
              Skills
            </span>

          </h1>

        </motion.div>





        {/* Skill Cards */}

        <div className="
        grid
        md:grid-cols-2
        gap-8
        ">


        {
          skills.map((skill,index)=>(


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
                delay:index * 0.15,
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
              p-7
              hover:border-emerald-400
              transition
              "

            >


              <h2 className="
              text-2xl
              font-bold
              mb-6
              text-emerald-400
              ">
                {skill.category}
              </h2>



              <div className="
              flex
              flex-wrap
              gap-3
              ">


                {
                  skill.items.map((item,i)=>(


                    <motion.span

                      key={i}

                      whileHover={{
                        scale:1.1
                      }}

                      className="
                      px-4
                      py-2
                      rounded-full
                      bg-emerald-400/10
                      border
                      border-emerald-400/20
                      text-emerald-300
                      text-sm
                      font-medium
                      "

                    >

                      {item}

                    </motion.span>


                  ))
                }


              </div>


            </motion.div>


          ))
        }


        </div>



      </div>


    </section>

  );

};


export default Skills;