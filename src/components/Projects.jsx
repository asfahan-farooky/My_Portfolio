import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'Face Recognition System',
    description: 'You can mark attendence by detecting the face. That is one system for both teacher and student and export data in Excelsheet',
    image: 'https://firebasestorage.googleapis.com/v0/b/ecommerce-app-6419e.firebasestorage.app/o/storage%2Fproducts%2Fa1.jpg?alt=media&token=a4ced90b-c455-498a-a55b-4102dccab637',
    tech: ['Python', 'OpenCV', 'face_recognition', 'NumPy', 'CSV', 'File Handling'],
    live: 'https://github.com/asfahan-farooky/Face-recognition-system.git',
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
    image: 'https://firebasestorage.googleapis.com/v0/b/ecommerce-app-6419e.firebasestorage.app/o/storage%2Fproducts%2Fa2.jpg?alt=media&token=072ff06b-4585-4674-a5ce-0bdf07d8157e',
    tech: ['HTML5', 'Tailwind', 'JawaScript', 'React.js', 'Express', 'MongoDB'],
    live: '#',
    github: 'https://github.com/asfahan-farooky/zappymart-e-commerce.git',
  },
  {
    title: 'Professional Physiotherapy & Rehabilitation Center Website',
    description: 'A modern physiotherapy clinic website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Responsive physiotherapy clinic website featuring treatment services, appointment booking, testimonials, and contact information.',
    image: 'https://firebasestorage.googleapis.com/v0/b/ecommerce-app-6419e.firebasestorage.app/o/storage%2Fproducts%2Fproject_clinic.png?alt=media&token=d035b998-a3d7-4908-9c6e-df4b141128fb',
    tech: ['TypeScript', 'TSX (TypeScript + JSX)', 'JSON ', 'JavaScript', 'Markdown', 'Tailwind'],
    live: 'https://physio-clinic-ashy.vercel.app/',
    github: 'https://github.com/asfahan-farooky/physio-clinic.git',
  },
  {
    title: 'Task Manager App ',
    description: 'This task manager full stack app are contain frontend and backend. I am using the React.js for frontend, and Node.js, Express.js for backend and MongoDB for database.',
    image: 'https://res.cloudinary.com/monday-blogs/w_768,h_384,c_fit/fl_lossy,f_auto,q_auto/wp-blog/2020/11/task-management-app-1.jpg',
    tech: ['React.js', 'TailwindCSS', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://task-manager-app-eosin-one.vercel.app/',
    github: 'https://github.com/asfahan-farooky/task-manager-app.git',
  },
];

const shopifyWordPressProjects = [
  {
    title: 'Yaguza – Premium Streetwear Shopify Store',
    description: 'A fully responsive Shopify store for a premium fashion brand featuring oversized graphic apparel, optimized product pages, seamless navigation, and an intuitive shopping experience across all devices.',
    category: 'Shopify',
    image: 'https://firebasestorage.googleapis.com/v0/b/ecommerce-app-6419e.firebasestorage.app/o/storage%2Fproducts%2Fyaguza.png?alt=media&token=e363d164-5777-4e23-a75a-41248d4d8095',
    tech: ['Shopify', 'Liquid', 'Theme Customization', 'UI/UX'],
    link: 'https://yaguza.in/',
  },
  {
    title: 'Velence – Premium Intimate Products E-commerce Store',
    description: 'Developed a high-performance Shopify store with a modern UI, intuitive navigation, conversion-focused layouts, and a fully responsive design to enhance the online shopping experience.',
    category: 'WordPress',
    image: 'https://firebasestorage.googleapis.com/v0/b/ecommerce-app-6419e.firebasestorage.app/o/storage%2Fproducts%2Fvelance.png?alt=media&token=2c6df388-69d4-42cc-9f65-12c240fc4628',
    tech: ['WordPress', 'Elementor', 'Plugins', 'SEO'],
    link: 'https://velance.in/',
  },
  {
    title: 'PRAUME – Shopify Clothing Store',
    description: 'Built a high-performance Shopify store for a streetwear fashion brand with custom collections, promotional sections, responsive product pages, and an intuitive shopping experience across all devices',
    category: 'Shopify',
    image: 'https://firebasestorage.googleapis.com/v0/b/ecommerce-app-6419e.firebasestorage.app/o/storage%2Fproducts%2Fpraume.png?alt=media&token=fc174cd9-b46d-4a6a-a83f-f920789fb4e5',
    tech: ['Shopify', 'Liquid', 'Theme Customization', 'UI/UX'],
    link: 'https://praume.in/',
  },
];

const ProjectDescription = ({ text }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > 120;

  return (
    <div>
      <p className={`text-gray-600 dark:text-gray-300 mb-2 ${expanded ? '' : 'line-clamp-2'}`}>
        {text}
      </p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  );
};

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
        <div className="mb-4">
          <ProjectDescription text={project.description} />
        </div>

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
    <>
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

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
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

      <section id="shopify-wordpress-projects" className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Shopify & <span className="text-gradient">WordPress</span> Projects
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
              A dedicated space to highlight your storefront, theme, and content-driven web projects.
            </p>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {shopifyWordPressProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="glass-card rounded-2xl overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>

                  <div className="p-6">
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <div className="mb-4">
                      <ProjectDescription text={project.description} />
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <motion.a
                      href={project.link}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      View Project <FiExternalLink size={16} />
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Projects;