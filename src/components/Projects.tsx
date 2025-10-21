import { Github, ExternalLink, Code2, Star } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A modern e-commerce solution with user authentication, product management, shopping cart, and secure payment integration.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe API'],
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      demo: 'https://demo.example.com',
      featured: true,
      status: 'Completed'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, team collaboration features, and comprehensive project tracking.',
      technologies: ['React', 'Node.js', 'Socket.io', 'MySQL'],
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      demo: 'https://demo.example.com',
      featured: true,
      status: 'In Progress'
    },
    {
      title: 'Weather Dashboard',
      description: 'A responsive weather application displaying current conditions and forecasts with beautiful data visualizations.',
      technologies: ['React', 'OpenWeather API', 'CSS3'],
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
      github: 'https://github.com',
      demo: 'https://demo.example.com',
      featured: false,
      status: 'Completed'
    },
    {
      title: 'Blog Platform',
      description: 'A modern blog platform with user authentication, rich text editor, categories, and interactive comment system.',
      technologies: ['React', 'Express.js', 'MongoDB', 'JWT'],
      image: 'https://images.pexels.com/photos/262508/pexels-photo-262508.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
      status: 'Completed'
    },
    {
      title: 'Portfolio Website',
      description: 'A responsive portfolio website showcasing projects, skills, and professional experience with modern design principles.',
      technologies: ['React', 'Tailwind CSS', 'Vite'],
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
      status: 'Completed'
    },
  ];

  return (
    <section id="projects" className="section-padding bg-white dark:bg-navy-900">
      <div className="container-padding">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-white mb-6">
            My Projects
          </h2>
          <div className="w-24 h-1 bg-teal-600 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-navy-700 dark:text-navy-300 max-w-3xl mx-auto">
            A showcase of projects that demonstrate my skills and experience in MERN stack development
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {projects.filter(project => project.featured).map((project, index) => (
            <div key={index} className="card overflow-hidden group hover:scale-[1.02] transition-all duration-500">
              <div className="relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star size={14} />
                    Featured
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    project.status === 'Completed' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-yellow-500 text-white'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">{project.title}</h3>
                <p className="text-navy-700 dark:text-navy-300 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="bg-navy-100 dark:bg-navy-800 text-navy-700 dark:text-navy-300 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-6">
                  <a 
                    href={project.github}
                    className="flex items-center gap-2 text-navy-600 dark:text-navy-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-300 font-medium"
                  >
                    <Github size={20} />
                    <span>Code</span>
                  </a>
                  <a 
                    href={project.demo}
                    className="flex items-center gap-2 text-navy-600 dark:text-navy-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-300 font-medium"
                  >
                    <ExternalLink size={20} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.filter(project => !project.featured).map((project, index) => (
            <div key={index} className="card overflow-hidden group hover:scale-105 transition-all duration-300">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-navy-900 dark:text-white text-lg">{project.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Completed' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-navy-600 dark:text-navy-300 text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="bg-navy-100 dark:bg-navy-800 text-navy-600 dark:text-navy-300 px-2 py-1 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-navy-500 dark:text-navy-400 text-xs">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
                <div className="flex gap-4">
                  <a 
                    href={project.github}
                    className="flex items-center gap-2 text-navy-500 dark:text-navy-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-300 text-sm font-medium"
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </a>
                  <a 
                    href={project.demo}
                    className="flex items-center gap-2 text-navy-500 dark:text-navy-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-300 text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    <span>Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="https://github.com/AliShah162?tab=repositories"
            className="inline-flex items-center gap-3 bg-navy-900 dark:bg-navy-700 text-white px-8 py-4 rounded-lg hover:bg-navy-800 dark:hover:bg-navy-600 transition-colors duration-300 font-medium shadow-lg hover:shadow-xl"
          >
            <Code2 size={20} />
            <span>View All Projects on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;