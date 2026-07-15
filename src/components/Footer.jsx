import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";


const Footer = () => {


  return (

    <footer
      className="
      bg-slate-950
      text-white
      border-t
      border-slate-800
      "
    >


      <div className="
      max-w-6xl
      mx-auto
      px-6
      py-12
      ">



        <div className="
        grid
        md:grid-cols-3
        gap-10
        ">




          {/* Logo Section */}


          <div>


            <h1 className="
            text-3xl
            font-bold
            text-emerald-400
            "
            >

              AK.

            </h1>



            <p className="
            text-slate-400
            mt-4
            leading-7
            "
            >

              Java Full Stack Developer building
              scalable and modern web applications.

            </p>


          </div>







          {/* Quick Links */}


          <div>


            <h2 className="
            text-xl
            font-semibold
            mb-5
            "
            >

              Quick Links

            </h2>



            <ul className="
            space-y-3
            text-slate-400
            ">


              <li>
                <a 
                href="#home"
                className="hover:text-emerald-400 transition"
                >
                  Home
                </a>
              </li>


              <li>
                <a 
                href="#about"
                className="hover:text-emerald-400 transition"
                >
                  About
                </a>
              </li>


              <li>
                <a 
                href="#projects"
                className="hover:text-emerald-400 transition"
                >
                  Projects
                </a>
              </li>


              <li>
                <a 
                href="#contact"
                className="hover:text-emerald-400 transition"
                >
                  Contact
                </a>
              </li>


            </ul>


          </div>







          {/* Social */}


          <div>


            <h2 className="
            text-xl
            font-semibold
            mb-5
            "
            >

              Connect

            </h2>




            <div className="
            flex
            gap-5
            "
            >


              <motion.a

              whileHover={{
                y:-5,
                scale:1.1
              }}

              href="https://github.com/Adityakeshri27"

              target="_blank"

              rel="noreferrer"

              className="
              p-3
              rounded-xl
              bg-slate-900
              border
              border-slate-800
              text-xl
              hover:text-emerald-400
              hover:border-emerald-400
              transition
              "

              >

                <FaGithub/>

              </motion.a>





              <motion.a

              whileHover={{
                y:-5,
                scale:1.1
              }}

              href="https://www.linkedin.com/in/aditya-keshri-b4a4bb299"

              target="_blank"

              rel="noreferrer"

              className="
              p-3
              rounded-xl
              bg-slate-900
              border
              border-slate-800
              text-xl
              hover:text-emerald-400
              hover:border-emerald-400
              transition
              "

              >

                <FaLinkedin/>

              </motion.a>





              <motion.a

              whileHover={{
                y:-5,
                scale:1.1
              }}

              href="mailto:aaditya0278@gmail.com"

              className="
              p-3
              rounded-xl
              bg-slate-900
              border
              border-slate-800
              text-xl
              hover:text-emerald-400
              hover:border-emerald-400
              transition
              "

              >

                <FaEnvelope/>

              </motion.a>



            </div>


          </div>



        </div>






        {/* Bottom */}


        <div className="
        border-t
        border-slate-800
        mt-10
        pt-6
        text-center
        text-slate-500
        "
        >


          © {new Date().getFullYear()} Aditya Keshri.
          All rights reserved.


        </div>



      </div>



    </footer>

  );

};


export default Footer;