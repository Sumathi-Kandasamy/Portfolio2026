import React from 'react';
import { BookOpen, Users, Lightbulb } from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    {
      icon: <BookOpen className="w-8 h-8 text-teal-500" />,
      title: "Always Learning",
      description: "I believe in continuous growth and staying curious about new technologies, methodologies, and industry trends."
    },
    {
      icon: <Users className="w-8 h-8 text-blue-500" />,
      title: "Clear Communication",
      description: "I enjoy breaking down complex technical concepts into simple, understandable explanations for diverse audiences."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-yellow-500" />,
      title: "Practical Problem-Solving",
      description: "I approach challenges with a practical mindset, focusing on finding solutions that work in real-world scenarios."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About Me
          </h2>
          <div className="w-24 h-1 bg-teal-500 mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6">
              A Journey of Continuous Learning
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I'm someone who genuinely enjoys learning new things, especially in the ever-evolving world of technology. 
              What started as curiosity about how things work has grown into a passion for understanding emerging technologies 
              and finding ways to apply them meaningfully.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Throughout my career, I've discovered that I have a knack for taking complex technical concepts and explaining 
              them in ways that make sense to others. Whether it's helping a colleague understand a new system or presenting 
              findings to stakeholders, I find satisfaction in bridging the gap between technical complexity and practical understanding.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              I'm motivated by the opportunity to grow, contribute to meaningful projects, and work with teams where we can 
              learn from each other. I believe that staying adaptable and maintaining a learning mindset are essential in 
              today's fast-paced tech landscape.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex justify-center mb-4 p-3 bg-gray-50 rounded-full w-16 h-16 mx-auto items-center">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          {/* Personal Touch Section */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-xl font-semibold text-gray-900 mb-6 text-center">What Drives Me</h4>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="font-semibold text-teal-600 mb-3">Professional Growth</h5>
                <p className="text-gray-600 text-sm leading-relaxed">
                  I'm committed to staying current with industry trends and continuously expanding my skill set. 
                  I actively seek out learning opportunities, whether through certifications, online courses, or hands-on projects.
                </p>
              </div>
              <div>
                <h5 className="font-semibold text-blue-600 mb-3">Collaborative Spirit</h5>
                <p className="text-gray-600 text-sm leading-relaxed">
                  I thrive in environments where knowledge sharing is valued. I believe that the best solutions come from 
                  diverse perspectives and open communication within teams.
                </p>
              </div>
              <div>
                <h5 className="font-semibold text-yellow-600 mb-3">Practical Application</h5>
                <p className="text-gray-600 text-sm leading-relaxed">
                  While I love learning about new technologies, I'm most excited when I can apply that knowledge to solve 
                  real problems and create value for organizations and users.
                </p>
              </div>
              <div>
                <h5 className="font-semibold text-purple-600 mb-3">Adaptability</h5>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Technology changes rapidly, and I've learned to embrace that change. I approach new challenges with 
                  curiosity rather than apprehension, seeing them as opportunities to grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};