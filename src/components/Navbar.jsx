import { useEffect, useState } from "react";


const Navbar = () => {


  const [active, setActive] = useState("home");


  const navItems = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "certifications",
    "contact"
  ];



  useEffect(() => {


    const handleScroll = () => {


      let current = "home";


      navItems.forEach((item)=>{


        const section = document.getElementById(item);


        if(section){


          const top = section.offsetTop - 120;


          if(window.scrollY >= top){

            current = item;

          }

        }


      });


      setActive(current);


    };



    window.addEventListener(
      "scroll",
      handleScroll
    );



    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  }, []);





  return (

    <header
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-slate-900/70
      backdrop-blur-lg
      border-b
      border-slate-800
      "
    >


      <nav
        className="
        max-w-7xl
        mx-auto
        flex
        items-center
        justify-between
        px-6
        py-4
        "
      >



        {/* Logo */}


        <h1
        className="
        text-2xl
        font-bold
        text-emerald-400
        "
        >
          AK.
        </h1>





        {/* Menu */}


        <ul
        className="
        hidden
        md:flex
        gap-8
        text-slate-300
        "
        >


        {
          navItems.map((item)=>(


            <li key={item}>


              <a

              href={`#${item}`}

              className={`
              
              capitalize
              transition

              ${
                active === item
                ? "text-emerald-400 font-semibold"
                : "hover:text-emerald-400"
              }

              `}

              >

                {item}

              </a>


            </li>


          ))
        }


        </ul>





        {/* Resume */}


        <a

        href="/Resume.pdf"

        target="_blank"

        rel="noreferrer"

        className="
        bg-emerald-500
        text-black
        px-6
        py-3
        rounded-xl
        font-semibold
        hover:bg-emerald-400
        transition
        "

        >

          Resume

        </a>




      </nav>


    </header>

  );


};


export default Navbar;