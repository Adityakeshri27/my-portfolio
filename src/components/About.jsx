import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-950 text-white py-24"
    >

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">


        {/* Left Content */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h1 className="text-5xl font-bold mb-8">
            About <span className="text-emerald-400">Me</span>
          </h1>


          <p className="text-lg leading-8 text-slate-400">
            I am a passionate
            <span className="text-emerald-400 font-semibold">
              {" "}Java Full Stack Developer
            </span>
            focused on building scalable, secure and modern web applications.
          </p>


          <p className="mt-6 text-lg leading-8 text-slate-400">
            I specialize in backend development using
            <span className="text-emerald-400 font-semibold">
              {" "}Java, Spring Boot
            </span>
            and designing responsive frontend experiences with
            <span className="text-emerald-400 font-semibold">
              {" "}React.
            </span>
          </p>


          <p className="mt-6 text-lg leading-8 text-slate-400">
            I enjoy solving real-world problems, creating REST APIs,
            working with databases and continuously improving my skills
            through practical projects and new technologies.
          </p>


        </motion.div>





        {/* Stats Cards */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6"
        >


          {[
            {
              number: "5+",
              title: "Projects Built"
            },
            {
              number: "3+",
              title: "Technologies"
            },
            {
              number: "1+",
              title: "Years Learning"
            },
            {
              number: "100%",
              title: "Dedication"
            }

          ].map((item,index)=>(

            <motion.div

              key={index}

              initial={{ opacity:0, y:40 }}

              whileInView={{
                opacity:1,
                y:0
              }}

              transition={{
                delay:index * 0.2,
                duration:0.5
              }}

              viewport={{
                once:true
              }}

              whileHover={{
                y:-8
              }}

              className="
              bg-slate-900
              border
              border-slate-800
              rounded-2xl
              p-6
              hover:border-emerald-400
              transition
              "

            >

              <h2 className="text-4xl font-bold text-emerald-400">
                {item.number}
              </h2>

              <p className="mt-2 text-slate-400">
                {item.title}
              </p>


            </motion.div>


          ))}


        </motion.div>


      </div>


    </section>
  );
};

export default About;