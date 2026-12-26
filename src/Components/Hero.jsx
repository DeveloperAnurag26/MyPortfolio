import { motion } from "framer-motion";
import Pic from "../assets/profiles.png";


export default function Hero() {
      
    return (
        <section
            id="home"
            className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-6 pt-20 
                 bg-white dark:bg-gray-900 transition-colors duration-300"
        >
            {/* Text */}
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                className="md:w-1/2"
            >
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                    Hell'o EveryOne
                </h1>
                <p className="mt-4 font-serif text-xl text-gray-700 dark:text-gray-300">
                  I'm a full stack developer who enjoys turning ideas into reliable, easy-to-use web applications. I work across the whole stack, from building responsive interfaces to designing APIs, modeling databases and deploying to the cloud.

On the front end, I use React, TypeScript and Tailwind CSS to create fast, accessible experiences. On the back end, I build with Node.js, Express and Python, with PostgreSQL and MongoDB for data. I'm also comfortable with Git, Docker, CI/CD pipelines and AWS.
                </p>
       <a href="/Ayush_resume.pdf" download>
  <button
    style={{
        
    border: '2px solid gray',
    color:'Green',
      height: "60px",
      fontSize: "25px",
      width: "140px",
      borderRadius: "15px",
      fontFamily: 'sans-serif',
      fontStyle: 'bold',
      marginTop: "80px",
      

    }}
    
  >
     RESUME
  </button>
</a>

            </motion.div>

            {/* Profile Image */}
    <motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ duration: 1 }}
>
  <img
    src={Pic}
    alt="Profile"
    className="w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 object-cover rounded-full border-4 border-black-500 shadow-lg"
  />
</motion.div>

            
        </section>
    );
}
