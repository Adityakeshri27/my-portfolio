import { motion } from "framer-motion";

const education = [

  {
    degree: "Master of Computer Applications (MCA)",
    institute: "Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar",
    year: "2025 - 2027",
    status: "Currently Pursuing"
  },

  {
    degree: "Bachelor of Science in Information Technology (B.Sc. IT)",
    institute: "CIMAGE Group of Institutions, Patliputra University",
    year: "2021 - 2024",
    status: "Percentage: 63.66%"
  },

  {
    degree: "Higher Secondary (Class XII)",
    institute: "L.P. Shahi College, Bihar School Examination Board (BSEB)",
    year: "2021",
    status: "Percentage: 55.8%"
  },

  {
    degree: "Secondary (Class X)",
    institute: "Himalayan International School, Central Board of Secondary Education (CBSE)",
    year: "2019",
    status: "Percentage: 59.16%"
  }

];


const Education = () => {

  return (

    <section
      id="education"
      className="
      min-h-screen
      bg-slate-950
      text-white
      py-24
      "
    >

      <div className="max-w-6xl mx-auto px-6">


        {/* Heading */}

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
          mb-16
          "

        >

          My <span className="text-emerald-400">
            Education
          </span>


        </motion.h1>





        {/* Timeline */}

        <div className="relative border-l-2 border-emerald-400/30 ml-4">


        {
          education.map((item,index)=>(


            <motion.div

              key={index}

              initial={{
                opacity:0,
                x:-50
              }}

              whileInView={{
                opacity:1,
                x:0
              }}

              transition={{
                delay:index*0.2,
                duration:0.6
              }}

              viewport={{
                once:true
              }}

              className="
              mb-12
              ml-8
              relative
              "


            >


              {/* Circle */}

              <div
                className="
                absolute
                -left-[43px]
                top-2
                h-6
                w-6
                rounded-full
                bg-emerald-400
                border-4
                border-slate-950
                "
              ></div>




              {/* Card */}

              <motion.div

                whileHover={{
                  y:-8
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


                <h2 className="
                text-2xl
                font-bold
                "
                >

                  {item.degree}

                </h2>



                <p className="
                text-emerald-400
                mt-3
                font-medium
                ">

                  {item.institute}

                </p>



                <p className="
                text-slate-400
                mt-3
                "
                >

                  {item.year}

                </p>




                <span
                className="
                inline-block
                mt-4
                px-4
                py-2
                rounded-full
                bg-emerald-400/10
                text-emerald-300
                text-sm
                border
                border-emerald-400/20
                "
                >

                  {item.status}

                </span>


              </motion.div>



            </motion.div>


          ))
        }


        </div>


      </div>


    </section>


  );

};


export default Education;