import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  SiReact, SiHtml5, SiCss, SiTailwindcss, SiJavascript, 
  SiNodedotjs, SiExpress, SiPython, SiMongodb, 
  SiPostgresql, SiMysql, SiPostman, SiJupyter, SiGit, 
  SiGithub, SiFigma, SiShopify, SiWordpress
} from 'react-icons/si';
import { FaCode, FaServer, FaTools } from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Frontend',
    icon: FaCode,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'React', level: 90, icon: SiReact, color: 'text-blue-400' },
      { name: 'HTML', level: 85, icon: SiHtml5, color: 'text-green-500' },
      { name: 'CSS', level: 75, icon: SiCss, color: 'text-red-500' },
      { name: 'JavaScript', level: 88, icon: SiJavascript, color: 'text-pink-400' },
      { name: 'Tailwind CSS', level: 95, icon: SiTailwindcss, color: 'text-cyan-400' },
    ]
  },
  {
    title: 'Backend',
    icon: FaServer,
    color: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Node.js', level: 92, icon: SiNodedotjs, color: 'text-green-600' },
      { name: 'Express', level: 90, icon: SiExpress, color: 'text-gray-400' },
      { name: 'REST APIs', level: 85, icon: FaServer, color: 'text-green-700' },
      { name: 'Python', level: 80, icon: SiPython, color: 'text-gray-500' },
      { name: 'MongoDB', level: 88, icon: SiMongodb, color: 'text-green-500' },
      // { name: 'PostgreSQL', level: 85, icon: SiPostgresql, color: 'text-blue-600' },
      { name: 'MySQL', level: 75, icon: SiMysql, color: 'text-red-500' },
    ]
  },
  {
    title: 'Tools & DevOps',
    icon: FaTools,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'Postman', level: 85, icon: SiPostman, color: 'text-blue-400' },
      { name: 'Google Colab', level: 70, icon: SiJupyter, color: 'text-blue-500' },
      { name: 'Git', level: 95, icon: SiGit, color: 'text-orange-600' },
      { name: 'GitHub Actions', level: 80, icon: SiGithub, color: 'text-gray-700 dark:text-gray-300' },
      { name: 'Shopify', level: 78, icon: SiShopify, color: 'text-green-600' },
      { name: 'WordPress', level: 80, icon: SiWordpress, color: 'text-blue-500' },
      // { name: 'Jest', level: 78, icon: SiJest, color: 'text-red-600' },
    ]
  }
];

const SkillBar = ({ skill, index, inView }) => {
  const Icon = skill.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      className="mb-4"
    >
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <Icon className={`text-xl ${skill.color}`} />
          <span className="text-gray-700 dark:text-gray-300">{skill.name}</span>
        </div>
        <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.1 }}
          className={`h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full`}
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            My <span className="text-gradient">Skills</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, idx) => {
              const CategoryIcon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: idx * 0.2 }}
                  whileHover={{ y: -5 }}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} text-white`}>
                      <CategoryIcon size={24} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-1">
                    {category.skills.map((skill, index) => (
                      <SkillBar key={skill.name} skill={skill} index={index} inView={inView} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;