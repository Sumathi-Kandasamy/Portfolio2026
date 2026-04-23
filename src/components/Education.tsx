import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, Users, Lightbulb } from 'lucide-react';

export const Education: React.FC = () => {
  const education = [
    {
      degree: "Master of Engineering",
      field: "Control & Instrumentation Engineering Technology",
      institution: "Kongu Engineering College",
      location: "Tamil Nadu, India",
      year: "May 2013",
      type: "Masters",
      icon: "🎓",
      description: "Advanced studies in control systems, instrumentation design, and engineering principles with focus on automation and process control.",
      highlights: [
        "Control Systems Design",
        "Instrumentation Technology",
        "Process Automation",
        "Engineering Research"
      ]
    },
    {
      degree: "B.E. Electrical & Electronics Engineering",
      field: "Electrical & Electronics Engineering",
      institution: "Vivekanandha College of Engineering for Women",
      location: "Tamil Nadu, India",
      year: "May 2009",
      type: "Bachelor's",
      icon: "⚡",
      description: "Comprehensive foundation in electrical and electronics engineering principles, circuit design, and power systems.",
      highlights: [
        "Circuit Analysis & Design",
        "Power Systems",
        "Electronics & Communication",
        "Engineering Mathematics"
      ]
    }
  ];

  const getTypeBadgeColor = (type: string) => {
    return type === 'Masters' 
      ? 'bg-purple-100 text-purple-800' 
      : 'bg-blue-100 text-blue-800';
  };

  return (
    <section id="education" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Education
          </h2>
          <div className="w-24 h-1 bg-teal-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Strong academic foundation in engineering with specialized expertise in control systems and electrical engineering.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {education.map((edu, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="text-4xl">{edu.icon}</div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeBadgeColor(edu.type)}`}>
                    {edu.type}
                  </div>
                </div>

                {/* Degree Info */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors duration-300 line-clamp-2">
                  {edu.degree}
                </h3>
                <h4 className="text-lg font-semibold text-gray-700 mb-4">{edu.field}</h4>
                
                {/* Institution and Details */}
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="w-4 h-4 mr-2 text-teal-500" />
                    <span className="font-medium">{edu.institution}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-teal-500" />
                    <span>{edu.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-teal-500" />
                    <span>{edu.year}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  {edu.description}
                </p>

                {/* Highlights */}
                <div>
                  <h5 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                    <Award className="w-4 h-4 mr-2 text-teal-500" />
                    Key Areas of Study:
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight, highlightIndex) => (
                      <span
                        key={highlightIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Academic Excellence Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <GraduationCap className="w-8 h-8 text-blue-500 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Academic Foundation</h3>
            </div>
            <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto">
              My educational journey in engineering has provided a strong technical foundation that continues to inform 
              my approach to problem-solving and innovation. The combination of control systems expertise and electrical 
              engineering principles has been instrumental in my professional development.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-purple-600 mb-3 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Engineering Excellence
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Specialized education in control and instrumentation engineering, providing deep understanding 
                of automated systems, process control, and engineering design principles.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-blue-600 mb-3 flex items-center">
                <Lightbulb className="w-5 h-5 mr-2" />
                Technical Foundation
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Comprehensive background in electrical and electronics engineering, establishing core competencies 
                in circuit design, power systems, and electronic communication systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};