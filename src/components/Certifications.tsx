import React, { useState } from 'react';
import { Award, Calendar, ExternalLink, Filter, Search, X, Download } from 'lucide-react';

export const Certifications: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCert, setSelectedCert] = useState<any>(null);

  const certifications = [
    {
      title: "Generative AI Leader",
      issuer: "Google",
      date: "Jul 2024",
      credentialId: "GenerativeAILeader20250719",
      category: "Programming",
      skills: ["Generative AI", "AI Leadership", "Machine Learning", "Artificial Intelligence"],
      logo: "🤖",
      certificateImage: "/GenerativeAILeader20250719-28-l9edv2 (1).pdf",
      hasCertificate: true
    },
    {
      title: "Salesforce Certified Sales Cloud Consultant",
      issuer: "Salesforce",
      date: "Jun 2025",
      credentialId: "6306153",
      category: "Salesforce",
      skills: ["Sales Cloud", "Sales Process", "Lead Management", "Opportunity Management", "Sales Analytics", "Territory Management"],
      logo: "⚡",
      certificateImage: "/Cert6306153_SalesCloudConsultant_20250627 (1).pdf",
      hasCertificate: true
    },
    {
      title: "National Career Readiness Certificate",
      issuer: "ACT",
      date: "Aug 2024",
      credentialId: "H6G970QXDBN4",
      category: "Professional",
      skills: ["Applied Mathematics", "Graphic Literacy", "Workplace Documents"],
      logo: "🏆",
      certificateImage: "/ncrc-certificate.png",
      hasCertificate: true
    },
    {
      title: "Automating Real-World Tasks with Python",
      issuer: "Google",
      date: "Jul 2024",
      credentialId: "6VLQLPZALQZ7",
      category: "Programming",
      skills: ["Python", "Automation"],
      logo: "🐍",
      certificateImage: "/python-automation-certificate.pdf",
      hasCertificate: true
    },
    {
      title: "Configuration Management and the Cloud",
      issuer: "Google",
      date: "Jul 2024",
      credentialId: "L3SQWGJHLU5S",
      category: "Cloud",
      skills: ["Cloud Computing", "Configuration Management"],
      logo: "☁️",
      certificateImage: "/cloud-config-certificate.png",
      hasCertificate: true
    },
    {
      title: "Google Cloud Certified Cloud Digital Leader",
      issuer: "Google Cloud",
      date: "Feb 2026",
      credentialId: "116672",
      category: "Cloud",
      skills: ["Cloud Strategy", "Digital Transformation", "Google Cloud", "Cloud Leadership"],
      logo: "☁️",
      certificateImage: "/google-cloud-digital-leader-certificate.png",
      hasCertificate: true
    },
    {
      title: "Google IT Automation with Python Specialization",
      issuer: "Google",
      date: "Jul 2024",
      credentialId: "LYQWSHGC379G",
      category: "Programming",
      skills: ["Python Programming Language"],
      logo: "🔧",
      certificateImage: "/google-automation-specialization-certificate.png",
      hasCertificate: true
    },
    {
      title: "Troubleshooting and Debugging Techniques",
      issuer: "Google",
      date: "May 2024",
      credentialId: "Y42975T3554G",
      category: "Programming",
      skills: ["Debugging", "Problem Solving"],
      logo: "🔍",
      certificateImage: "/troubleshooting-debugging-certificate.png",
      hasCertificate: true
    },
    {
      title: "Introduction to Git and GitHub",
      issuer: "Google",
      date: "Apr 2024",
      credentialId: "9RQBGYQQMVX3",
      category: "Programming",
      skills: ["Git", "GitHub", "Version Control"],
      logo: "📝",
      certificateImage: "/image copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Web Developer",
      issuer: "CT State Community College",
      date: "Apr 2024",
      credentialId: "",
      category: "Web Development",
      skills: ["Java", "HTML", "CSS", "PHP", "MySQL", "Data Analysis", "UX Design"],
      logo: "🌐",
      certificateImage: "/image copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Crash Course on Python",
      issuer: "Google",
      date: "Mar 2024",
      credentialId: "RNDJYCEZEZCS",
      category: "Programming",
      skills: ["Python Programming Language"],
      logo: "🐍",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Using Python to Interact with the Operating System",
      issuer: "Google",
      date: "Mar 2024",
      credentialId: "GLFGWBN3QB92",
      category: "Programming",
      skills: ["Operating Systems", "Bash", "Python", "Linux"],
      logo: "💻",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Google Data Analytics Capstone: Complete a Case Study",
      issuer: "Google",
      date: "Feb 2024",
      credentialId: "WN8EE2XMAGYA",
      category: "Data Analytics",
      skills: ["R Programming", "Google Sheets", "Tableau", "SQL", "Critical Thinking", "Data Processing", "Google Slides", "Data Cleaning", "Microsoft Excel", "Data Analysis", "Analytics", "Google BigQuery"],
      logo: "📊",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Google Data Analytics Specialization",
      issuer: "Google",
      date: "Feb 2024",
      credentialId: "WKCPYUT7CRGE",
      category: "Data Analytics",
      skills: ["R Programming Language", "Google Sheets", "Quantitative Analytics", "Tableau", "SQL", "Data Science", "Google Slides", "Microsoft Excel", "Data Analysis", "Google BigQuery"],
      logo: "📈",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Build Dynamic User Interfaces (UI) for Websites",
      issuer: "Google",
      date: "Jan 2024",
      credentialId: "XL5VBMX9W25M",
      category: "UX/UI Design",
      skills: ["UX Design", "User Interface Design"],
      logo: "🎨",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Data Analysis with R Programming",
      issuer: "Google",
      date: "Jan 2024",
      credentialId: "SNDFRT3JYX73",
      category: "Data Analytics",
      skills: ["R Programming Language", "R Programming"],
      logo: "📊",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Design a User Experience for Social Good & Prepare for Jobs",
      issuer: "Google",
      date: "Jan 2024",
      credentialId: "GDX7ULKKUCJP",
      category: "UX/UI Design",
      skills: ["Figma Software", "UX Research", "User Experience (UX)", "Interpersonal Skills"],
      logo: "🤝",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Google UX Design Specialization",
      issuer: "Google",
      date: "Jan 2024",
      credentialId: "GL2DZZ9XP6KZ",
      category: "UX/UI Design",
      skills: ["Figma Software", "User Requirements", "User Experience (UX)", "Empathic Design"],
      logo: "🎯",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Analyze Data to Answer Questions",
      issuer: "Google",
      date: "Dec 2023",
      credentialId: "E62DNGMEZAVV",
      category: "Data Analytics",
      skills: ["Quantitative Analytics", "Data Analysis"],
      logo: "❓",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Build Wireframes and Low-Fidelity Prototypes",
      issuer: "Google",
      date: "Dec 2023",
      credentialId: "WZYDAZHRDRBJ",
      category: "UX/UI Design",
      skills: ["UX Research", "Wireframing"],
      logo: "📐",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Conduct UX Research and Test Early Concepts",
      issuer: "Google",
      date: "Dec 2023",
      credentialId: "AMGF5ZGBZCPN",
      category: "UX/UI Design",
      skills: ["UX Research"],
      logo: "🔬",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Create High-Fidelity Designs and Prototypes in Figma",
      issuer: "Google",
      date: "Dec 2023",
      credentialId: "8UV88CALF8ZM",
      category: "UX/UI Design",
      skills: ["User Interface Prototyping", "Wireframing"],
      logo: "🎨",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Process Data from Dirty to Clean",
      issuer: "Google",
      date: "Dec 2023",
      credentialId: "XZ3RXGXMS37R",
      category: "Data Analytics",
      skills: ["Microsoft Office", "Attention to Detail", "Database Queries", "Data Processing"],
      logo: "🧹",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Share Data Through the Art of Visualization",
      issuer: "Google",
      date: "Dec 2023",
      credentialId: "KQMECZM45BAD",
      category: "Data Analytics",
      skills: ["R Programming Language", "Tableau"],
      logo: "📊",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Ask Questions to Make Data-Driven Decisions",
      issuer: "Google",
      date: "Nov 2023",
      credentialId: "N87EZSSH2ML3",
      category: "Data Analytics",
      skills: ["Business Understanding", "Business Requirements", "Research Skills"],
      logo: "💡",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Foundations of User Experience (UX) Design",
      issuer: "Google",
      date: "Nov 2023",
      credentialId: "LXZ9EMCEZ28N",
      category: "UX/UI Design",
      skills: ["UX Design"],
      logo: "🏗️",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Foundations: Data, Data, Everywhere",
      issuer: "Google",
      date: "Nov 2023",
      credentialId: "J2M8PUXFP4AP",
      category: "Data Analytics",
      skills: ["Statistical Data Analysis", "Databases"],
      logo: "📚",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Prepare Data for Exploration",
      issuer: "Google",
      date: "Nov 2023",
      credentialId: "RPCE4XEX4AC7",
      category: "Data Analytics",
      skills: ["Data Collection", "Data Cleaning"],
      logo: "🔍",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Start the UX Design Process: Empathize, Define, and Ideate",
      issuer: "Google",
      date: "Nov 2023",
      credentialId: "DHGW63AATRJM",
      category: "UX/UI Design",
      skills: ["UX Design", "User Interface Prototyping", "UX Research", "Wireframing"],
      logo: "🚀",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Salesforce Certified Platform Developer I",
      issuer: "Salesforce",
      date: "Jan 2023",
      credentialId: "2918765",
      category: "Salesforce",
      skills: ["Apex Programming", "Triggers", "Salesforce Lightning"],
      logo: "⚡",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "SkillUP certified Salesforce Administrator and App Builder",
      issuer: "Simplilearn",
      date: "Dec 2022",
      credentialId: "4020034",
      category: "Salesforce",
      skills: ["Salesforce.com Administration"],
      logo: "🔧",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "SkillUP certified Salesforce Platform App Builder",
      issuer: "Simplilearn",
      date: "Dec 2022",
      credentialId: "4022547",
      category: "Salesforce",
      skills: ["Salesforce.com Administration", "Salesforce.com Implementation"],
      logo: "🏗️",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Salesforce Certified Administrator (SCA)",
      issuer: "Salesforce",
      date: "Nov 2022",
      credentialId: "2730982",
      category: "Salesforce",
      skills: ["Salesforce.com Administration", "Software as a Service (SaaS)", "Salesforce.com", "Dashboards"],
      logo: "👨‍💼",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Copado Salesforce DevOps Fundamental II",
      issuer: "Copado",
      date: "Oct 2022",
      credentialId: "022821",
      category: "DevOps",
      skills: ["Copado Salesforce DevOps"],
      logo: "🔄",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    },
    {
      title: "Copado Salesforce DevOps Fundamental I",
      issuer: "Copado",
      date: "Sep 2022",
      credentialId: "022519",
      category: "DevOps",
      skills: ["Copado"],
      logo: "🔄",
      certificateImage: "/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png",
      hasCertificate: true
    }
  ];

  const categories = ['All', 'Data Analytics', 'UX/UI Design', 'Programming', 'Salesforce', 'Web Development', 'Cloud', 'DevOps', 'Professional'];

  const filteredCertifications = certifications.filter(cert => {
    const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;
    const matchesSearch = cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.issuer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (category: string) => {
    const colors = {
      'Data Analytics': 'bg-blue-100 text-blue-800',
      'UX/UI Design': 'bg-purple-100 text-purple-800',
      'Programming': 'bg-green-100 text-green-800',
      'Salesforce': 'bg-orange-100 text-orange-800',
      'Web Development': 'bg-teal-100 text-teal-800',
      'Cloud': 'bg-sky-100 text-sky-800',
      'DevOps': 'bg-red-100 text-red-800',
      'Professional': 'bg-gray-100 text-gray-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const openCertificateModal = (cert: any) => {
    if (cert.hasCertificate) {
      setSelectedCert(cert);
    }
  };

  const closeCertificateModal = () => {
    setSelectedCert(null);
  };

  const renderCertificateContent = (cert: any) => {
    if (cert.certificateImage.endsWith('.pdf')) {
      return (
        <iframe
          src={cert.certificateImage}
          className="w-full h-[500px] border border-gray-300 rounded-lg shadow-inner"
          title={`${cert.title} Certificate`}
        />
      );
    } else {
      return (
        <img
          src={cert.certificateImage}
          alt={`${cert.title} Certificate`}
          className="w-full max-h-[500px] object-contain border border-gray-300 rounded-lg shadow-inner"
        />
      );
    }
  };

  return (
    <section id="certifications" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Certifications & Licenses
          </h2>
          <div className="w-24 h-1 bg-teal-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive collection of professional certifications demonstrating expertise across multiple domains.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl">
            <div className="text-3xl font-bold text-teal-600 mb-2">35</div>
            <div className="text-gray-600 font-medium">Total Certifications</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
            <div className="text-3xl font-bold text-blue-600 mb-2">8</div>
            <div className="text-gray-600 font-medium">Categories</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
            <div className="text-3xl font-bold text-purple-600 mb-2">2025</div>
            <div className="text-gray-600 font-medium">Latest Year</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl">
            <div className="text-3xl font-bold text-orange-600 mb-2">5</div>
            <div className="text-gray-600 font-medium">Top Providers</div>
          </div>
        </div>

        {/* Top Providers Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-900 text-center mb-8">Top Certification Providers</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-4xl mb-4">🔍</div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Google</h4>
              <div className="text-2xl font-bold text-blue-600 mb-1">19</div>
              <p className="text-sm text-gray-600">Certifications</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-4xl mb-4">⚡</div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Salesforce</h4>
              <div className="text-2xl font-bold text-orange-600 mb-1">5</div>
              <p className="text-sm text-gray-600">Certifications</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-4xl mb-4">📚</div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Simplilearn</h4>
              <div className="text-2xl font-bold text-green-600 mb-1">2</div>
              <p className="text-sm text-gray-600">Certifications</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-4xl mb-4">🔄</div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Copado</h4>
              <div className="text-2xl font-bold text-purple-600 mb-1">2</div>
              <p className="text-sm text-gray-600">Certifications</p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-4xl mb-4">🏆</div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">ACT</h4>
              <div className="text-2xl font-bold text-teal-600 mb-1">1</div>
              <p className="text-sm text-gray-600">Certifications</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search certifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-teal-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCertifications.map((cert, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 overflow-hidden">
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="text-4xl">{cert.logo}</div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(cert.category)}`}>
                    {cert.category}
                  </div>
                </div>

                {/* Title and Issuer */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors duration-300 line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-gray-600 font-medium mb-4">{cert.issuer}</p>

                {/* Date and Credential */}
                <div className="flex items-center text-sm text-gray-500 mb-6">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{cert.date}</span>
                  {cert.credentialId && (
                    <>
                      <span className="mx-2">•</span>
                      <span className="font-mono text-xs">ID: {cert.credentialId}</span>
                    </>
                  )}
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Skills Covered:</h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.slice(0, 4).map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                    {cert.skills.length > 4 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs">
                        +{cert.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                {cert.hasCertificate ? (
                  <button 
                    onClick={() => openCertificateModal(cert)}
                    className="w-full bg-teal-500 hover:bg-teal-600 text-white px-4 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-md flex items-center justify-center group"
                  >
                    <Award className="w-4 h-4 mr-2" />
                    View Certificate
                    <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </button>
                ) : (
                  <div className="w-full bg-gray-300 text-gray-500 px-4 py-3 rounded-lg font-medium flex items-center justify-center cursor-not-allowed">
                    <Award className="w-4 h-4 mr-2" />
                    Certificate Verified
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCertifications.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No certifications found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Certificate Modal */}
        {selectedCert && selectedCert.hasCertificate && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-5xl max-h-[95vh] overflow-hidden shadow-2xl w-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-teal-50 to-blue-50">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{selectedCert.logo}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedCert.title}</h3>
                    <p className="text-gray-600 font-medium">{selectedCert.issuer} • {selectedCert.date}</p>
                    {selectedCert.credentialId && (
                      <p className="text-sm text-gray-500 font-mono">Credential ID: {selectedCert.credentialId}</p>
                    )}
                  </div>
                </div>
                <button
                  onClick={closeCertificateModal}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
              
              <div className="p-6 overflow-auto max-h-[75vh]">
                <div className="text-center">
                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    {renderCertificateContent(selectedCert)}
                  </div>
                  
                  {/* Certificate Details */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6 text-left">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-3">Skills Covered</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCert.skills.map((skill: string, index: number) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-3">Certificate Details</h4>
                      <div className="space-y-2 text-sm">
                        <div><span className="font-medium">Issuer:</span> {selectedCert.issuer}</div>
                        <div><span className="font-medium">Date:</span> {selectedCert.date}</div>
                        <div><span className="font-medium">Category:</span> {selectedCert.category}</div>
                        {selectedCert.credentialId && (
                          <div><span className="font-medium">ID:</span> {selectedCert.credentialId}</div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex justify-center space-x-4">
                    <a
                      href={selectedCert.certificateImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center shadow-lg hover:shadow-xl"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open Full Certificate
                    </a>
                    <a
                      href={selectedCert.certificateImage}
                      download
                      className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center shadow-lg hover:shadow-xl"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Certificate
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};