import React from 'react';
import { Mail, Phone, MapPin, Linkedin, MessageCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "sumathivisionary@gmail.com",
      link: "mailto:sumathivisionary@gmail.com"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+1 (860) 718-6486",
      link: "tel:+18607186486"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      value: "Connecticut, USA",
      link: null
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://linkedin.com/in/sumathi-kandasamy-59449a258"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Let's Connect
          </h2>
          <div className="w-24 h-1 bg-teal-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to collaborate? I'd love to hear about your next project or opportunity.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Information */}
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <h3 className="text-3xl font-semibold text-gray-900 mb-8 text-center">Get in Touch</h3>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed text-center max-w-2xl mx-auto">
              I'm always open to discussing new opportunities, partnerships, or projects. 
              Whether you have a question or just want to say hello, I'd be happy to hear from you.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-6 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                  <div className="flex-shrink-0 p-4 bg-teal-100 rounded-xl text-teal-600">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h4>
                    {info.link ? (
                      <a 
                        href={info.link}
                        className="text-gray-600 hover:text-teal-600 transition-colors duration-300 text-lg"
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span className="text-gray-600 text-lg">{info.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center">
              <div className="flex items-center justify-center mb-4">
                <MessageCircle className="w-8 h-8 text-blue-500 mr-3" />
                <h4 className="text-2xl font-semibold text-gray-900">Let's Connect Professionally</h4>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                I'm active on LinkedIn and would love to connect with you there. 
                Feel free to reach out for networking, collaboration opportunities, or professional discussions.
              </p>
              
              {/* LinkedIn Connect Button */}
              <div className="flex justify-center">
                <a
                  href="https://linkedin.com/in/sumathi-kandasamy-59449a258"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  <Linkedin className="w-6 h-6 mr-3" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};