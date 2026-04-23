import React from 'react';
import { Heart, Mail, Linkedin, ChevronUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Sumathi Kandasamy</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Passionate professional dedicated to creating meaningful impact through 
              innovative solutions and strategic excellence.
            </p>
            <div className="flex space-x-4">
              <a
                href="mailto:sumathivisionary@gmail.com"
                className="p-2 bg-gray-800 hover:bg-teal-600 rounded-lg transition-colors duration-300"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://linkedin.com/in/sumathi-kandasamy-59449a258"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 hover:bg-teal-600 rounded-lg transition-colors duration-300"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Education', 'Skills', 'Certifications', 'Projects', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Let's Connect</h4>
            <div className="space-y-3 text-gray-300">
              <p>sumathivisionary@gmail.com</p>
              <p>+1 (860) 718-6486</p>
              <p>Connecticut, USA</p>
            </div>
            
            <button
              onClick={scrollToTop}
              className="mt-6 inline-flex items-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors duration-300"
            >
              <ChevronUp size={20} className="mr-2" />
              Back to Top
            </button>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Sumathi Kandasamy. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center">
              Made with <Heart size={16} className="text-red-500 mx-1" /> and dedication
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};