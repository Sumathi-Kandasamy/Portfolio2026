import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Minimize2, Maximize2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "I'd be happy to help! You can ask me about Sumathi's Profile.",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const knowledgeBase = {
    // Personal Information
    name: "Sumathi Kandasamy",
    title: "Adaptive Emerging Tech Enthusiast",
    location: "Connecticut, USA",
    email: "sumathivisionary@gmail.com",
    phone: "+1 (860) 718-6486",
    linkedin: "https://www.linkedin.com/in/sumathi-kandasamy-59449a258/",
    
    // About
    about: "A motivated and adaptive IT professional with a strong enthusiasm for learning and staying updated with emerging technologies. I take a proactive approach to understanding new concepts and trends in the field. One of my key strengths lies in my ability to simplify and communicate complex technical information in a clear and easily understandable manner, enabling effective knowledge sharing and collaborative learning within teams.",
    
    keyStrengths: [
      "Continuous Learning",
      "Technical Communication", 
      "Emerging Technologies",
      "Team Collaboration"
    ],
    
    values: [
      "Always Learning - I believe in continuous growth and staying curious about new technologies, methodologies, and industry trends.",
      "Clear Communication - I enjoy breaking down complex technical concepts into simple, understandable explanations for diverse audiences.",
      "Practical Problem-Solving - I approach challenges with a practical mindset, focusing on finding solutions that work in real-world scenarios."
    ],
    
    drives: [
      "Professional Growth - I'm committed to staying current with industry trends and continuously expanding my skill set.",
      "Collaborative Spirit - I thrive in environments where knowledge sharing is valued.",
      "Practical Application - I'm most excited when I can apply knowledge to solve real problems.",
      "Adaptability - I approach new challenges with curiosity rather than apprehension."
    ],
    
    // Education
    education: [
      {
        degree: "Master of Engineering",
        field: "Control & Instrumentation Engineering Technology",
        institution: "Kongu Engineering College",
        location: "Tamil Nadu, India",
        year: "May 2013",
        type: "Masters"
      },
      {
        degree: "B.E. Electrical & Electronics Engineering",
        field: "Electrical & Electronics Engineering",
        institution: "Vivekanandha College of Engineering for Women",
        location: "Tamil Nadu, India", 
        year: "May 2009",
        type: "Bachelor's"
      }
    ],
    
    // Skills
    skills: {
      core: ["Strategic Thinking", "Problem Solving", "Data Analysis", "Team Collaboration", "Technical Proficiency"],
      programming: ["Python", "R", "SQL", "JavaScript", "HTML/CSS", "PHP"],
      analytics: ["Tableau", "Google Analytics", "Excel", "BigQuery", "Data Visualization"],
      platforms: ["Salesforce", "Figma", "Git/GitHub", "UX Design"]
    },
    
    // Certifications Stats
    certificationStats: {
      total: 35,
      categories: 8,
      latestYear: 2026,
      topProviders: 5
    },
    
    // Top Certification Providers
    providers: [
      { name: "Google", count: 19, icon: "🔍" },
      { name: "Salesforce", count: 5, icon: "⚡" },
      { name: "Simplilearn", count: 2, icon: "📚" },
      { name: "Copado", count: 2, icon: "🔄" },
      { name: "ACT", count: 1, icon: "🏆" }
    ],
    
    // Key Certifications
    keyCertifications: [
      "Google Cloud Certified Cloud Digital Leader (Feb 2026)",
      "Salesforce Certified Sales Cloud Consultant (Jun 2025)",
      "National Career Readiness Certificate (Aug 2024)",
      "Generative AI Leader (Jul 2024)",
      "Google IT Automation with Python Specialization (Jul 2024)",
      "Google Data Analytics Specialization (Feb 2024)",
      "Google UX Design Specialization (Jan 2024)",
      "Salesforce Certified Platform Developer I (Jan 2023)",
      "Salesforce Certified Administrator (Nov 2022)"
    ],
    
    // Projects
    projects: [
      {
        title: "Book Tutor Web Application",
        category: "Web Development",
        description: "Designed and developed a comprehensive web application for book tutoring services, featuring user-friendly interfaces for both tutors and students with booking systems, progress tracking, and interactive learning modules.",
        duration: "8 months",
        team: "Solo Project",
        impact: "Enhanced learning experience",
        technologies: ["Web Development", "UX/UI Design", "Education Technology", "User Experience"]
      },
      {
        title: "Marketing Data Analysis Platform", 
        category: "Data Analytics",
        description: "Conducted comprehensive data analysis for marketing companies, developing insights and visualizations to optimize campaign performance, customer segmentation, and ROI tracking using advanced analytics tools.",
        duration: "6 months",
        team: "Data Analytics Team",
        impact: "25% improvement in campaign ROI",
        technologies: ["Data Analysis", "Marketing Analytics", "Tableau", "Python", "Statistical Analysis"]
      },
      {
        title: "Assistant Professor - Academic Excellence",
        category: "Education", 
        description: "Served as Assistant Professor for college students in India, developing curriculum, conducting lectures, mentoring students, and contributing to academic research while fostering an engaging learning environment.",
        duration: "2 years",
        team: "Academic Faculty",
        impact: "200+ students mentored",
        technologies: ["Education", "Curriculum Development", "Student Mentoring", "Academic Research"]
      }
    ]
  };

  const generateResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Greeting responses
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! I'm here to help you learn more about Sumathi Kandasamy. You can ask me about her education, skills, certifications, projects, or experience. What interests you most?";
    }
    
    // Contact information
    if (message.includes('contact') || message.includes('email') || message.includes('phone') || message.includes('reach')) {
      return `You can reach Sumathi at:\n\n📧 Email: ${knowledgeBase.email}\n📱 Phone: ${knowledgeBase.phone}\n💼 LinkedIn: ${knowledgeBase.linkedin}\n📍 Location: ${knowledgeBase.location}`;
    }
    
    // About/Background
    if (message.includes('about') || message.includes('background') || message.includes('who')) {
      return `${knowledgeBase.about}\n\n🚀 Key Strengths:\n${knowledgeBase.keyStrengths.map(strength => `• ${strength}`).join('\n')}\n\nShe's passionate about continuous learning, clear communication, and collaborative problem-solving.`;
    }
    
    // Values and what drives her
    if (message.includes('value') || message.includes('drive') || message.includes('motivate') || message.includes('passion')) {
      return `What drives Sumathi:\n\n${knowledgeBase.drives.map(drive => `🎯 ${drive}`).join('\n\n')}\n\nHer core values include:\n${knowledgeBase.values.map(value => `💡 ${value}`).join('\n\n')}`;
    }
    
    // Education
    if (message.includes('education') || message.includes('degree') || message.includes('study') || message.includes('college') || message.includes('university')) {
      return `Sumathi has a strong engineering background:\n\n🎓 ${knowledgeBase.education[0].degree} in ${knowledgeBase.education[0].field}\n   ${knowledgeBase.education[0].institution}, ${knowledgeBase.education[0].location} (${knowledgeBase.education[0].year})\n\n⚡ ${knowledgeBase.education[1].degree}\n   ${knowledgeBase.education[1].institution}, ${knowledgeBase.education[1].location} (${knowledgeBase.education[1].year})\n\nHer education provides a solid foundation in control systems, instrumentation, and electrical engineering principles.`;
    }
    
    // Skills
    if (message.includes('skill') || message.includes('technology') || message.includes('programming') || message.includes('technical')) {
      return `Sumathi has diverse technical skills:\n\n🎯 Core Competencies:\n${knowledgeBase.skills.core.map(skill => `• ${skill}`).join('\n')}\n\n💻 Programming & Development:\n${knowledgeBase.skills.programming.join(', ')}\n\n📊 Data & Analytics:\n${knowledgeBase.skills.analytics.join(', ')}\n\n🛠️ Platforms & Tools:\n${knowledgeBase.skills.platforms.join(', ')}`;
    }
    
    // Certifications
    if (message.includes('certification') || message.includes('certified') || message.includes('credential')) {
      return `Sumathi has an impressive certification portfolio:\n\n📊 ${knowledgeBase.certificationStats.total} Total Certifications across ${knowledgeBase.certificationStats.categories} categories\n\n🏆 Top Providers:\n${knowledgeBase.providers.map(provider => `${provider.icon} ${provider.name}: ${provider.count} certifications`).join('\n')}\n\n⭐ Key Recent Certifications:\n${knowledgeBase.keyCertifications.slice(0, 5).map(cert => `✅ ${cert}`).join('\n')}\n\n...and many more across Data Analytics, UX/UI Design, Programming, Cloud, and DevOps!`;
    }
    
    // Projects
    if (message.includes('project') || message.includes('work') || message.includes('portfolio') || message.includes('experience')) {
      return `Here are Sumathi's featured projects:\n\n📚 ${knowledgeBase.projects[0].title} (${knowledgeBase.projects[0].category})\n${knowledgeBase.projects[0].description}\n⏱️ Duration: ${knowledgeBase.projects[0].duration} | Impact: ${knowledgeBase.projects[0].impact}\n\n📊 ${knowledgeBase.projects[1].title} (${knowledgeBase.projects[1].category})\n${knowledgeBase.projects[1].description}\n⏱️ Duration: ${knowledgeBase.projects[1].duration} | Impact: ${knowledgeBase.projects[1].impact}\n\n🎓 ${knowledgeBase.projects[2].title} (${knowledgeBase.projects[2].category})\n${knowledgeBase.projects[2].description}\n⏱️ Duration: ${knowledgeBase.projects[2].duration} | Impact: ${knowledgeBase.projects[2].impact}`;
    }
    
    // Salesforce specific
    if (message.includes('salesforce')) {
      const salesforceCerts = knowledgeBase.keyCertifications.filter(cert => cert.includes('Salesforce'));
      return `Sumathi is a Salesforce expert with multiple certifications:\n\n${salesforceCerts.map(cert => `⚡ ${cert}`).join('\n')}\n\nShe has expertise in:\n• Sales Cloud Consulting\n• Platform Development (Apex, Triggers, Lightning)\n• Administration and Configuration\n• DevOps with Copado\n\nHer Salesforce skills span from foundational administration to advanced development and consulting.`;
    }
    
    // Data Analytics
    if (message.includes('data') || message.includes('analytics') || message.includes('analysis')) {
      return `Sumathi has comprehensive data analytics expertise:\n\n📈 Google Data Analytics Specialization (Complete)\n📊 Tools & Technologies: Tableau, R, Python, SQL, BigQuery, Excel\n💼 Real Impact: 25% ROI improvement in marketing campaigns\n🔍 Skills: Statistical analysis, data visualization, business intelligence\n\nShe excels at:\n• Extracting insights from complex datasets\n• Creating compelling data visualizations\n• Making data-driven recommendations\n• Optimizing campaign performance through analytics`;
    }
    
    // UX/UI Design
    if (message.includes('design') || message.includes('ux') || message.includes('ui') || message.includes('figma')) {
      return `Sumathi has comprehensive UX/UI design expertise:\n\n🎨 Google UX Design Specialization (Complete)\n🖼️ Tools: Figma, prototyping, wireframing\n📱 Skills: User research, testing, empathic design\n💡 Approach: User-centered design thinking\n\nHer design capabilities include:\n• Building wireframes and prototypes\n• Conducting UX research and testing\n• Creating high-fidelity designs\n• Designing for social good and accessibility\n• Building dynamic user interfaces`;
    }
    
    // Programming/Development
    if (message.includes('programming') || message.includes('coding') || message.includes('development') || message.includes('python')) {
      return `Sumathi has strong programming and development skills:\n\n🐍 Python: Automation, data analysis, system interaction\n💾 Databases: SQL, BigQuery for data management\n🌐 Web: JavaScript, HTML/CSS, PHP for web development\n📊 Analytics: R programming for statistical analysis\n🔧 Tools: Git/GitHub for version control\n\nSpecializations:\n• IT Automation with Python\n• Troubleshooting and debugging\n• Operating system interaction\n• Real-world task automation\n• Web application development`;
    }
    
    // Strengths/Advantages
    if (message.includes('strength') || message.includes('advantage') || message.includes('good at') || message.includes('excel')) {
      return `Sumathi's key strengths include:\n\n🎯 Strategic Thinking: Developing comprehensive strategies to achieve goals\n🔧 Problem Solving: Analyzing complex challenges and implementing effective solutions\n📊 Data Analysis: Extracting insights from data for informed decision-making\n🤝 Team Collaboration: Working effectively with diverse teams\n💻 Technical Proficiency: Leveraging technology to optimize processes\n\nWhat makes her unique:\n• Ability to simplify complex technical concepts\n• Bridge between technical complexity and practical understanding\n• Continuous learning mindset\n• Adaptability to new technologies and challenges`;
    }
    
    // Career/Professional
    if (message.includes('career') || message.includes('professional') || message.includes('job') || message.includes('role')) {
      return `Sumathi's professional journey highlights:\n\n🎓 Academic Excellence: Assistant Professor role mentoring 200+ students\n📊 Data Analytics: Marketing analysis with measurable ROI improvements\n💻 Technical Leadership: Solo web development projects and team collaborations\n🏆 Continuous Growth: 35+ certifications across multiple domains\n\nHer career demonstrates:\n• Versatility across education, technology, and analytics\n• Leadership in both academic and technical environments\n• Commitment to professional development\n• Impact-driven approach to work`;
    }
    
    // Learning/Growth
    if (message.includes('learn') || message.includes('growth') || message.includes('development') || message.includes('improve')) {
      return `Sumathi is passionate about continuous learning:\n\n📚 35+ Professional Certifications (2022-2026)\n🎯 Diverse Domains: Data Analytics, UX/UI, Programming, Salesforce, Cloud, AI\n🚀 Latest Achievement: Google Cloud Certified Cloud Digital Leader (Feb 2026)\n💡 Learning Approach: Proactive understanding of emerging technologies\n\nHer learning philosophy:\n• Staying curious about new technologies and methodologies\n• Actively seeking learning opportunities through certifications and courses\n• Applying knowledge to solve real-world problems\n• Sharing knowledge through clear communication and teaching`;
    }
    
    // Default response
    return "I'd be happy to help! You can ask me about Sumathi's Profile.";
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateResponse(inputValue),
        isBot: true,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white p-4 rounded-full shadow-2xl hover:shadow-teal-500/25 transition-all duration-300 hover:scale-110 group"
      >
        <MessageCircle size={24} className="group-hover:rotate-12 transition-transform duration-300" />
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 transition-all duration-300 ${
      isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
    }`}>
      {/* Header */}
      <div className={`flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-teal-50 to-blue-50 ${
        isMinimized ? 'rounded-2xl border-b-0' : 'rounded-t-2xl'
      }`}>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
            <Bot size={20} className="text-white" />
          </div>
          <div className={isMinimized ? 'hidden' : 'block'}>
            <h3 className="font-semibold text-gray-900">Sumathi's Assistant</h3>
            <p className="text-xs text-gray-500">Ask me anything!</p>
          </div>
          {isMinimized && (
            <div>
              <h3 className="font-semibold text-gray-900 text-sm">Sumathi's Assistant</h3>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 hover:bg-white/50 rounded-lg transition-all duration-200 hover:scale-110 group"
            title={isMinimized ? "Maximize" : "Minimize"}
          >
            {isMinimized ? (
              <Maximize2 size={16} className="text-gray-600 group-hover:text-teal-600" />
            ) : (
              <Minimize2 size={16} className="text-gray-600 group-hover:text-teal-600" />
            )}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-110 group"
            title="Close"
          >
            <X size={16} className="text-gray-600 group-hover:text-red-500" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 h-[480px]">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`flex items-start space-x-2 max-w-[80%] ${
                  message.isBot ? 'flex-row' : 'flex-row-reverse space-x-reverse'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.isBot 
                      ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {message.isBot ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div className={`rounded-2xl px-4 py-3 ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-gradient-to-r from-teal-500 to-teal-600 text-white'
                  }`}>
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                    <p className={`text-xs mt-2 ${
                      message.isBot ? 'text-gray-500' : 'text-teal-100'
                    }`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
                    <Bot size={16} className="text-white" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl px-4 py-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about Sumathi's background..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="p-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-xl transition-all duration-300 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};