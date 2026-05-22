import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'Face Recognition System',
    description: 'You can mark attendence by detecting the face. That is one system for both teacher and student and export data in Excelsheet',
    image: 'https://i1.wp.com/tl360.b-cdn.net/wp-content/uploads/2020/10/How-Facial-Recognition-Works.jpg?fit=1200%2C630&ssl=1',
    tech: ['Python', 'OpenCV', 'face_recognition', 'NumPy', 'CSV', 'File Handling'],
    live: '#',
    github: 'https://github.com/asfahan-farooky/Face-recognition-system.git',
  },
  {
    title: '"Fahan Wear" E-Commerce Website',
    description: 'ZappyMart is a full-featured e-commerce web application designed to provide a seamless and user-friendly online shopping experience. The platform allows users to browse a wide range of products, view detailed product information, add items to their cart, and securely place orders.',
    image: 'https://firebasestorage.googleapis.com/v0/b/ecommerce-app-6419e.firebasestorage.app/o/storage%2Fproducts%2FScreenshot%202026-05-22%20160546.png?alt=media&token=2d7be332-09c9-4fbf-9e2c-74c8a91dc0cb',
    tech: ['HTML5', 'Tailwind', 'JawaScript', 'React.js', 'Express', 'MongoDB'],
    live: 'https://fahan-wear-com.vercel.app/',
    github: 'https://github.com/asfahan-farooky/zappymart-e-commerce.git',
  },
  {
    title: 'Weather Application',
    description: 'A responsive weather application built with React, featuring real-time data, city search, geolocation, and dark mode using Open-Meteo API.',
    image: 'https://firebasestorage.googleapis.com/v0/b/ecommerce-app-6419e.firebasestorage.app/o/storage%2Fproducts%2FScreenshot%202026-05-22%20163743.png?alt=media&token=46745e23-c002-4fe4-8766-8b1e30500ea0',
    tech: ['React', 'Node.js', 'Express', 'REST APIs', 'TailwindCSS'],
    live: 'https://weather-app-five-zeta-n67p6fxit3.vercel.app/',
    github: 'https://github.com/asfahan-farooky/weather-app.git',
  },
  {
    title: '"Zappymart" E-Commerce Platform',
    description: 'ZappyMart is a full-featured e-commerce web application designed to provide a seamless and user-friendly online shopping experience. The platform allows users to browse a wide range of products, view detailed product information, add items to their cart, and securely place orders.',
    image: 'https://static.vecteezy.com/system/resources/previews/023/673/728/large_2x/e-commerce-internet-shopping-online-purchase-business-internet-and-technology-concept-ov-virtual-screen-add-to-cart-on-line-shopping-robotic-hand-touching-digital-interface-illustration-vector.jpg',
    tech: ['HTML5', 'Tailwind', 'JawaScript', 'React.js', 'Express', 'MongoDB'],
    live: '#',
    github: 'https://github.com/asfahan-farooky/zappymart-e-commerce.git',
  },
  {
    title: 'Amazon Clon Front Page',
    description: 'This project is a frontend clone of the popular e-commerce platform Amazon, built using HTML, CSS. It replicates the look and feel of a modern online shopping website with a focus on UI/UX design.',
    image: 'https://user-images.githubusercontent.com/109151753/252400714-f6a127b2-8ced-40f3-a245-95bd7fb623b2.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: '#',
    github: 'https://github.com/asfahan-farooky/amazone-clone-front-page.git',
  },
  {
    title: 'Task Manager App ',
    description: 'This task manager full stack app are contain frontend and backend. I am using the React.js for frontend, and Node.js, Express.js for backend and MongoDB for database.',
    image: 'https://res.cloudinary.com/monday-blogs/w_768,h_384,c_fit/fl_lossy,f_auto,q_auto/wp-blog/2020/11/task-management-app-1.jpg',
    tech: ['React.js', 'TailwindCSS', 'Node.js', 'Express', 'MongoDB'],
    live: '#',
    github: 'https://github.com/asfahan-farooky/task-manager-app.git',
  },
];

const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="glass-card rounded-2xl overflow-hidden group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <span 
              key={tech}
              className="px-3 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <FiGithub size={20} />
          </motion.a>
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <FiExternalLink size={20} />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Featured <span className="text-gradient">Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <motion.a
              href="https://github.com/asfahan-farooky"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 glass text-gray-800 dark:text-white rounded-full font-semibold border border-white/30 dark:border-gray-700 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300"
            >
              View All Projects
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;