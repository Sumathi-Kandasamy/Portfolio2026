import React from 'react';
import { Users, Lightbulb, Target, BarChart, Code } from 'lucide-react';

export const Skills: React.FC = () => {
  const coreCompetencies = [
    { icon: <Target className="w-6 h-6" />, name: "Strategic Thinking", description: "Developing comprehensive strategies to achieve organizational goals" },
    { icon: <Lightbulb className="w-6 h-6" />, name: "Problem Solving", description: "Analyzing complex challenges and implementing effective solutions" },
    { icon: <BarChart className="w-6 h-6" />, name: "Data Analysis", description: "Extracting insights from data to drive informed decision-making" },
    { icon: <Users className="w-6 h-6" />, name: "Team Collaboration", description: "Working effectively with diverse teams to achieve common objectives" },
    { icon: <Code className="w-6 h-6" />, name: "Technical Proficiency", description: "Leveraging technology and automation to optimize processes" }
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-teal-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive skill set developed through years of professional experience and continuous learning.
          </p>
        </div>

        {/* Core Competencies */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {coreCompetencies.map((competency, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
              <div className="flex justify-center mb-6 text-teal-500 group-hover:text-teal-600 transition-colors duration-300">
                <div className="p-4 bg-teal-50 rounded-full group-hover:bg-teal-100 transition-colors duration-300">
                  {competency.icon}
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors duration-300">
                {competency.name}
              </h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {competency.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Skills Summary */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-semibold text-gray-900 text-center mb-8">Technical Proficiencies</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h4 className="text-lg font-semibold text-teal-600 mb-4">Programming & Development</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {['Python', 'R', 'SQL', 'JavaScript', 'HTML/CSS', 'PHP'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold text-purple-600 mb-4">Data & Analytics</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {['Tableau', 'Google Analytics', 'Excel', 'BigQuery', 'Data Visualization'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold text-orange-600 mb-4">Platforms & Tools</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {['Salesforce', 'Figma', 'Git/GitHub', 'UX Design'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};