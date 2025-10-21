import React from 'react';
import { ChevronDown, Download, Mail } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-50 via-white to-teal-50 dark:from-navy-950 dark:via-navy-900 dark:to-navy-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-navy-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container-padding text-center relative z-10">
        <div className="animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold text-navy-900 dark:text-white mb-6 leading-tight">
            Hi, I'm <span className="text-teal-600 dark:text-teal-400">Nalain Haider</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-navy-600 dark:text-navy-300 mb-8 font-medium">
            MERN Stack Developer
          </h2>
          <p className="text-xl text-navy-700 dark:text-navy-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Passionate about creating modern web applications with cutting-edge technologies.<br/>
            Currently mastering the <span className="font-semibold text-teal-600 dark:text-teal-400">FULL STACK</span> and building amazing user experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary flex items-center gap-2"
            >
              <Mail size={18} />
              View My Work
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary flex items-center gap-2"
            >
              <Download size={18} />
              Get In Touch
            </button>
          </div>
        </div>
        
        <button 
          onClick={scrollToAbout}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors duration-300"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;