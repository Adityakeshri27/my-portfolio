import { motion } from "framer-motion";


const certifications = [

  {
    title: "Prompt Engineering for ChatGPT",
    issuer: "Great Learning Academy",
    year: "2024",
    date: "29/05/2024"
  },


  {
    title: "Google for Education AI Implementation Program",
    issuer: "upEducators",
    year: "2026",
    date: "25/04/2026"
  },


  {
    title: "Data Science & Analytics",
    issuer: "HP LIFE",
    year: "2026",
    date: "14/07/2026"
  }

];



const Certifications = () => {


  return (

    <section
      id="certifications"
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
          mb-12
          "

        >

          My <span className="text-emerald-400">
            Certifications
          </span>

        </motion.h1>





        {/* Cards */}


        <div className="
        grid
        md:grid-cols-2
        lg:grid-cols-3
        gap-8
        ">



        {
          certifications.map((certificate,index)=>(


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


              <div className="
              text-emerald-400
              text-4xl
              mb-5
              ">
                🎓
              </div>



              <h2 className="
              text-xl
              font-bold
              "
              >

                {certificate.title}

              </h2>



              <p className="
              text-slate-400
              mt-4
              "
              >

                Issued By:
                <span className="text-slate-200">
                  {" "}{certificate.issuer}
                </span>

              </p>



              <div className="
              flex
              justify-between
              items-center
              mt-6
              ">


                <span
                className="
                px-4
                py-2
                rounded-full
                bg-emerald-400/10
                text-emerald-300
                text-sm
                "
                >

                  {certificate.year}

                </span>



                <span className="
                text-sm
                text-slate-500
                "
                >

                  {certificate.date}

                </span>


              </div>



            </motion.div>


          ))
        }


        </div>


      </div>


    </section>

  );

};


export default Certifications;