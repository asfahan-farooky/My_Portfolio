import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaReact, FaNodeJs, FaPython, FaDatabase } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiMongodb, SiExpress } from 'react-icons/si';

const techStack = [
  { icon: FaReact, name: 'React', color: 'text-blue-400' },
  { icon: SiTypescript, name: 'TypeScript', color: 'text-blue-500' },
  { icon: FaNodeJs, name: 'Node.js', color: 'text-green-500' },
  { icon: SiTailwindcss, name: 'Tailwind', color: 'text-cyan-400' },
  { icon: SiMongodb, name: 'MongoDB', color: 'text-green-600' },
  { icon: FaPython, name: 'Python', color: 'text-yellow-500' },
  { icon: SiExpress, name: 'Express', color: 'text-blue-300' },
  { icon: FaDatabase, name: 'SQL', color: 'text-orange-400' },
];

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About <span className="text-gradient">Me</span>
          </h2>

          <div className="glass-card rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
                  Passionate Developer & Problem Solver
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  I'm a Computer Science student with a deep passion for building innovative solutions. 
                  With expertise in full-stack development, I love turning complex problems into simple, 
                  beautiful, and intuitive designs.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  My goal is to create technology that makes a difference. When I'm not coding, 
                  I'm exploring new technologies, contributing to open-source, or sharing knowledge 
                  with the developer community.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
                  Tech I Work With
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  {techStack.map((tech, index) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex flex-col items-center p-3 glass rounded-xl hover:shadow-lg transition-all duration-300 group"
                    >
                      <tech.icon className={`text-3xl ${tech.color} mb-2 group-hover:animate-pulse`} />
                      <span className="text-xs text-gray-600 dark:text-gray-400">{tech.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;