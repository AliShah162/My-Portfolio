import React from 'react';
import { 
  Code2, 
  Database, 
  Server, 
  Globe, 
  Layers, 
  Terminal,
  FileCode,
  Palette
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Code2 size={24} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React']
    },
    {
      title: 'Backend',
      icon: <Server size={24} />,
      skills: ['Node.js', 'Express.js']
    },
    {
      title: 'Database',
      icon: <Database size={24} />,
      skills: ['MongoDB', 'MySQL']
    },
    {
      title: 'Tools',
      icon: <Terminal size={24} />,
      skills: ['Git', 'VS Code', 'npm', 'Postman']
    }
  ];

  return (
    <section id="skills" className="section-padding bg-navy-50 dark:bg-navy-950">
      <div className="container-padding">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-white mb-6">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-teal-600 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-navy-700 dark:text-navy-300 max-w-3xl mx-auto">
            Technologies I'm currently working with and continuously improving upon
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="card p-8 text-center group hover:scale-105 transition-transform duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 dark:bg-teal-900/30 rounded-full text-teal-600 dark:text-teal-400 mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-6">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className="px-4 py-2 bg-navy-50 dark:bg-navy-800 rounded-lg text-navy-700 dark:text-navy-300 font-medium hover:bg-teal-50 dark:hover:bg-teal-900/20 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-300"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Learning Path */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-8">
            Currently Learning
          </h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
            {['TypeScript', 'Next.js', 'GraphQL', 'Docker', 'AWS'].map((tech, index) => (
              <div 
                key={index}
                className="px-6 py-3 bg-gradient-to-r from-teal-500 to-navy-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;