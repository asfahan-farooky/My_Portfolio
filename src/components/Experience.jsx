import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCertificate, FaGraduationCap } from 'react-icons/fa';

const timelineItems = [
  {
    type: 'education',
    title: 'B.Tech Computer Science',
    organization: 'Shobhit University Meerut',
    date: '2022 - 2026',
    description: 'Specializing in Software Engineering. Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems.',
    icon: FaGraduationCap,
  },
  {
    type: 'certification',
    title: 'The Complete Full-Stack Web Devlopment Bootcamp',
    organization: 'Udemy',
    date: '2025',
    description: 'Full-Stack Web Developer with just ONE course. HTML, CSS, Javascript, Node, React, PostgreSQL, Web3 and DApps',
    icon: FaCertificate,
  },

  {
    type: 'certification',
    title: 'React Workshop',
    organization: 'Shobhit University Meerut',
    date: '2024',
    description: 'Attend a 12-days React.js workshop and making the fully responsive weather application.',
    icon: FaCertificate,
  },
];

const TimelineItem = ({ item, index, inView }) => {
  const Icon = item.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.2 }}
      className="relative flex items-start gap-6 mb-12"
    >
      <div className="flex-shrink-0">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
          <Icon size={20} />
        </div>
      </div>

      <div className="flex-grow">
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
            {item.title}
          </h3>
          <p className="text-blue-500 dark:text-blue-400 font-medium mb-2">
            {item.organization}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            {item.date}
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Certification & <span className="text-gradient">Education</span>
          </h2>

          <div className="max-w-3xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 hidden md:block" />

            {timelineItems.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} inView={inView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;