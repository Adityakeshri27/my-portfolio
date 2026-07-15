import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";


const Contact = () => {


  return (

    <section
      id="contact"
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

          Contact <span className="text-emerald-400">
            Me
          </span>


        </motion.h1>





        <div className="
        grid
        lg:grid-cols-2
        gap-12
        ">




          {/* Left Side */}


          <motion.div

            initial={{
              opacity:0,
              x:-60
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:0.7
            }}

            viewport={{
              once:true
            }}

          >


            <h2 className="
            text-3xl
            font-bold
            "
            >

              Let's Work Together 🚀

            </h2>



            <p className="
            text-slate-400
            mt-5
            leading-7
            "
            >

              I am currently looking for internship and
              full-time opportunities as a Java Full Stack Developer.
              Feel free to connect with me.

            </p>




            <div className="
            mt-8
            space-y-5
            ">



              <div className="
              flex
              items-center
              gap-4
              bg-slate-900
              border
              border-slate-800
              p-4
              rounded-xl
              hover:border-emerald-400
              transition
              ">

                <FaEnvelope className="text-emerald-400 text-xl"/>

                <span>
                  aaditya0278@gmail.com
                </span>


              </div>





              <div className="
              flex
              items-center
              gap-4
              bg-slate-900
              border
              border-slate-800
              p-4
              rounded-xl
              hover:border-emerald-400
              transition
              ">

                <FaPhone className="text-emerald-400 text-xl"/>

                <span>
                  7091546544
                </span>


              </div>





              <div className="
              flex
              items-center
              gap-4
              bg-slate-900
              border
              border-slate-800
              p-4
              rounded-xl
              hover:border-emerald-400
              transition
              ">


                <FaMapMarkerAlt className="text-emerald-400 text-xl"/>

                <span>
                  Patna, Bihar
                </span>


              </div>



            </div>






            {/* Social Links */}


            <div className="
            flex
            gap-5
            mt-8
            ">


              <a

              href="https://github.com/Adityakeshri27"

              target="_blank"

              rel="noreferrer"

              className="
              p-4
              rounded-xl
              bg-slate-900
              border
              border-slate-800
              text-2xl
              hover:text-emerald-400
              hover:border-emerald-400
              transition
              "

              >

                <FaGithub/>

              </a>





              <a

              href="https://www.linkedin.com/in/aditya-keshri-b4a4bb299"

              target="_blank"

              rel="noreferrer"

              className="
              p-4
              rounded-xl
              bg-slate-900
              border
              border-slate-800
              text-2xl
              hover:text-emerald-400
              hover:border-emerald-400
              transition
              "

              >

                <FaLinkedin/>

              </a>



            </div>



          </motion.div>







          {/* Form */}



          <motion.form

          initial={{
            opacity:0,
            x:60
          }}

          whileInView={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:0.7
          }}

          viewport={{
            once:true
          }}


          className="
          bg-slate-900/70
          backdrop-blur-lg
          border
          border-slate-800
          rounded-2xl
          p-8
          space-y-5
          "

          >



            <input

            type="text"

            placeholder="Your Name"

            className="
            w-full
            bg-slate-950
            border
            border-slate-700
            rounded-lg
            px-4
            py-3
            outline-none
            focus:border-emerald-400
            "

            />





            <input

            type="email"

            placeholder="Your Email"

            className="
            w-full
            bg-slate-950
            border
            border-slate-700
            rounded-lg
            px-4
            py-3
            outline-none
            focus:border-emerald-400
            "

            />






            <textarea

            rows="5"

            placeholder="Your Message"

            className="
            w-full
            bg-slate-950
            border
            border-slate-700
            rounded-lg
            px-4
            py-3
            outline-none
            focus:border-emerald-400
            "

            ></textarea>






            <button

            type="submit"

            className="
            w-full
            bg-emerald-500
            text-black
            font-semibold
            py-3
            rounded-lg
            hover:bg-emerald-400
            transition
            "

            >

              Send Message

            </button>



          </motion.form>




        </div>


      </div>


    </section>


  );

};


export default Contact;