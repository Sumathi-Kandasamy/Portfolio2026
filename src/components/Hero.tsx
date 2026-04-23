import React from 'react';
import { ChevronDown, Mail, Linkedin, Zap, TrendingUp, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/85 via-navy-800/75 to-teal-900/65"></div>
      </div>

      {/* Floating Tech Elements */}
      <div className="absolute inset-0 z-5">
        <div className="absolute top-20 left-10 animate-pulse">
          <div className="w-2 h-2 bg-teal-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute top-40 right-20 animate-bounce">
          <div className="w-3 h-3 bg-coral-400 rounded-full opacity-40"></div>
        </div>
        <div className="absolute bottom-40 left-20 animate-pulse">
          <div className="w-2 h-2 bg-purple-400 rounded-full opacity-50"></div>
        </div>
        <div className="absolute bottom-60 right-10 animate-bounce">
          <div className="w-4 h-4 bg-blue-400 rounded-full opacity-30"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="mb-8">
          <img
            src="/image.png"
            alt="Sumathi Kandasamy"
            className="w-36 h-36 rounded-full mx-auto mb-8 border-4 border-white shadow-2xl object-cover ring-4 ring-teal-400/30"
          />
        </div>
        
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Sumathi 
          <span className="text-teal-400 block sm:inline sm:ml-4">Kandasamy</span>
        </h1>
        
        <div className="mb-8">
          <p className="text-2xl sm:text-3xl lg:text-4xl mb-4 font-light opacity-95 bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
            Adaptive Emerging Tech Enthusiast
          </p>
          <div className="flex justify-center items-center space-x-6 text-lg opacity-80">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span>Innovative</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span>Adaptive</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span>Collaborative</span>
            </div>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-lg sm:text-xl mb-6 opacity-90 leading-relaxed">
            A motivated and adaptive IT professional with a strong enthusiasm for learning and staying updated with emerging technologies. 
            I take a proactive approach to understanding new concepts and trends in the field.
          </p>
          <p className="text-lg sm:text-xl mb-8 opacity-85 leading-relaxed">
            One of my key strengths lies in my ability to <span className="text-teal-300 font-semibold">simplify and communicate complex technical information</span> in a clear and easily understandable manner, 
            enabling effective knowledge sharing and collaborative learning within teams.
          </p>
        </div>

        {/* Key Strengths Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
            <span className="text-sm font-medium">Continuous Learning</span>
          </div>
          <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
            <span className="text-sm font-medium">Technical Communication</span>
          </div>
          <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
            <span className="text-sm font-medium">Emerging Technologies</span>
          </div>
          <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
            <span className="text-sm font-medium">Team Collaboration</span>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-12">
          <a
            href="#contact"
            className="p-4 bg-white/15 backdrop-blur-sm rounded-full hover:bg-white/25 transition-all duration-300 hover:scale-110 group"
          >
            <Mail size={24} className="group-hover:text-teal-300 transition-colors duration-300" />
          </a>
          <a
            href="https://linkedin.com/in/sumathi-kandasamy-59449a258"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-white/15 backdrop-blur-sm rounded-full hover:bg-white/25 transition-all duration-300 hover:scale-110 group"
          >
            <Linkedin size={24} className="group-hover:text-blue-300 transition-colors duration-300" />
          </a>
        </div>

        {/* CTA Button */}
        <div className="mb-16">
          <a
            href="#about"
            className="inline-flex items-center bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-teal-500/25 group"
          >
            <span>Explore My Tech Journey</span>
            <TrendingUp className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center">
            <ChevronDown size={32} className="text-white/70 mb-2" />
            <div className="w-px h-8 bg-gradient-to-b from-white/70 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};