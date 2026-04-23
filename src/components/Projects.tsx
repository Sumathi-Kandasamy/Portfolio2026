import React from 'react';
import { ExternalLink, Calendar, Users, BookOpen, BarChart3, GraduationCap } from 'lucide-react';

export const Projects: React.FC = () => {
  const projects = [
    {
      title: "Book Tutor Web Application",
      description: "Designed and developed a comprehensive web application for book tutoring services, featuring user-friendly interfaces for both tutors and students with booking systems, progress tracking, and interactive learning modules.",
      image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Web Development", "UX/UI Design", "Education Technology", "User Experience"],
      metrics: {
        duration: "8 months",
        team: "Solo Project",
        impact: "Enhanced learning experience"
      },
      icon: <BookOpen className="w-6 h-6" />,
      category: "Web Development"
    },
    {
      title: "Marketing Data Analysis Platform",
      description: "Conducted comprehensive data analysis for marketing companies, developing insights and visualizations to optimize campaign performance, customer segmentation, and ROI tracking using advanced analytics tools.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Data Analysis", "Marketing Analytics", "Tableau", "Python", "Statistical Analysis"],
      metrics: {
        duration: "6 months",
        team: "Data Analytics Team",
        impact: "25% improvement in campaign ROI"
      },
      icon: <BarChart3 className="w-6 h-6" />,
      category: "Data Analytics"
    },
    {
      title: "Assistant Professor - Academic Excellence",
      description: "Served as Assistant Professor for college students in India, developing curriculum, conducting lectures, mentoring students, and contributing to academic research while fostering an engaging learning environment.",
      image: "https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?auto=compress&cs=tinysrgb&w=800",
      tags: ["Education", "Curriculum Development", "Student Mentoring", "Academic Research"],
      metrics: {
        duration: "2 years",
        team: "Academic Faculty",
        impact: "200+ students mentored"
      },
      icon: <GraduationCap className="w-6 h-6" />,
      category: "Education"
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      'Web Development': 'from-teal-500 to-cyan-500',
      'Data Analytics': 'from-blue-500 to-indigo-500',
      'Education': 'from-purple-500 to-pink-500'
    };
    return colors[category as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const getCategoryBadgeColor = (category: string) => {
    const colors = {
      'Web Development': 'bg-teal-100 text-teal-700',
      'Data Analytics': 'bg-blue-100 text-blue-700',
      'Education': 'bg-purple-100 text-purple-700'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-teal-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing diverse projects spanning web development, data analytics, and education that demonstrate technical expertise and real-world impact.
          </p>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl font-bold text-teal-600 mb-2">3</div>
            <div className="text-gray-600 font-medium">Major Projects</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
            <div className="text-gray-600 font-medium">Different Domains</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">200+</div>
            <div className="text-gray-600 font-medium">People Impacted</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              {/* Project Image with Overlay */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(project.category)} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                <div className="absolute top-4 left-4">
                  <div className={`p-2 bg-white rounded-lg shadow-md text-gray-700`}>
                    {project.icon}
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryBadgeColor(project.category)}`}>
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors duration-300">
                  {project.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors duration-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Metrics */}
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-teal-500" />
                    <span className="font-medium">Duration:</span>
                    <span className="ml-2">{project.metrics.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-2 text-teal-500" />
                    <span className="font-medium">Team:</span>
                    <span className="ml-2">{project.metrics.team}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <ExternalLink className="w-4 h-4 mr-2 text-teal-500" />
                    <span className="font-medium">Impact:</span>
                    <span className="ml-2">{project.metrics.impact}</span>
                  </div>
                </div>
                
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};