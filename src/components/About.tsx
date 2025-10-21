import React from 'react';
import { Code2, Database, Server, Globe } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-padding bg-white dark:bg-navy-900">
      <div className="container-padding">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-white mb-6">
            About Me
          </h2>
          <div className="w-24 h-1 bg-teal-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div>
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-teal-400 to-navy-600 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="w-72 h-72 bg-white dark:bg-navy-800 rounded-xl flex items-center justify-center">
                  <Code2 size={120} className="text-teal-600" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-teal-500 rounded-full flex items-center justify-center shadow-lg">
                <Globe size={32} className="text-white" />
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-navy-900 dark:text-white mb-6">
              Passionate MERN Developer
            </h3>
            <p className="text-lg text-navy-700 dark:text-navy-300 leading-relaxed">
              I'm a dedicated MERN stack developer with a strong foundation in modern web technologies. 
              Currently expanding my expertise in the <span className="font-semibold text-teal-600">MERN stack</span>, 
              I enjoy tackling complex problems and creating elegant solutions that make a difference.
            </p>
            <p className="text-lg text-navy-700 dark:text-navy-300 leading-relaxed">
              My journey in web development began with curiosity about how things work behind the scenes. 
              Now, I'm focused on building scalable applications that provide exceptional user experiences 
              while maintaining clean, efficient code.
            </p>
            
            {/* Key Strengths */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                <span className="text-navy-700 dark:text-navy-300 font-medium">Problem Solver</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                <span className="text-navy-700 dark:text-navy-300 font-medium">Team Player</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                <span className="text-navy-700 dark:text-navy-300 font-medium">Fast Learner</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                <span className="text-navy-700 dark:text-navy-300 font-medium">Detail Oriented</span>
              </div>
            </div>

            {/* Specializations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-4 bg-teal-50 dark:bg-navy-800 rounded-lg">
                <Code2 size={24} className="text-teal-600" />
                <div>
                  <h4 className="font-semibold text-navy-900 dark:text-white">Frontend</h4>
                  <p className="text-sm text-navy-600 dark:text-navy-300">React, JavaScript, CSS</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-teal-50 dark:bg-navy-800 rounded-lg">
                <Server size={24} className="text-teal-600" />
                <div>
                  <h4 className="font-semibold text-navy-900 dark:text-white">Backend</h4>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Node.js, Express.js</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-teal-50 dark:bg-navy-800 rounded-lg">
                <Database size={24} className="text-teal-600" />
                <div>
                  <h4 className="font-semibold text-navy-900 dark:text-white">Database</h4>
                  <p className="text-sm text-navy-600 dark:text-navy-300">MongoDB, MySQL</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-teal-50 dark:bg-navy-800 rounded-lg">
                <Globe size={24} className="text-teal-600" />
                <div>
                  <h4 className="font-semibold text-navy-900 dark:text-white">Web Dev</h4>
                  <p className="text-sm text-navy-600 dark:text-navy-300">MERN Stack Solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;