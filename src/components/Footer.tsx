import React from 'react';
import { Heart, Code2 } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 dark:bg-navy-950 text-white py-12">
      <div className="container-padding">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Code2 size={24} className="text-teal-400" />
            <div>
              <p className="font-bold text-white text-lg">Nalain Haider</p>
              <p className="text-navy-300 text-sm">MERN Developer</p>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-navy-300 mb-2">
              © {currentYear} Nalain Haider. All rights reserved.
            </p>
            <div className="flex items-center justify-center gap-2 text-navy-400">
              <span>Made with</span>
              <Heart size={16} className="text-red-400 fill-current animate-pulse" />
              <span>using React & Tailwind CSS</span>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-navy-800 text-center">
          <p className="text-navy-400 leading-relaxed max-w-2xl mx-auto">
            This portfolio showcases my journey as a MERN Developer.<br/>
            Feel free to explore my work and get in touch for opportunities!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;