'use client';

import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt, FaComments, FaGraduationCap, FaCode } from 'react-icons/fa';
import { CodeBracketIcon, RocketLaunchIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { track } from '@vercel/analytics';
import Masonry from 'react-masonry-css';

export default function Home() {
  const projects = [
    {
      name: "Intellichat",
      repo: "https://github.com/ravigangwar8010/intellichat",
      site: "https://intellichat-nine.vercel.app/",
      description: "Built intelligent chatbot application using Google's Gemini AI API for natural language conversations and assistance. Developed modern React.js frontend with real-time chat interface and message history management. Implemented secure backend with Node.js and Express.js, integrating Gemini AI for intelligent responses. Designed MongoDB database schema for user conversations and chat session persistence. Added user authentication and chat history features for personalized experience.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI API"],
      type: "Web 2",
      featured: true,
      category: "AI/ML",
      duration: "Jul 2024 - Aug 2024"
    },
    {
      name: "ShopHub",
      repo: "https://github.com/ravigangwar8010/ShopHub",
      site: "https://ecommerce-with-mern-frontend.onrender.com/",
      description: "Developed full-stack e-commerce platform with product catalog, shopping cart, and order management. Implemented secure user authentication, product search, and inventory management system. Built responsive React.js frontend with product filtering, user reviews, and wishlist functionality. Created RESTful API backend with Express.js for product management and order processing. Integrated payment gateway and implemented secure checkout process with order confirmation.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "RESTful API"],
      type: "Web 2",
      featured: true,
      category: "Business",
      duration: "Mar 2024 - Apr 2024"
    },
    {
      name: "Automax",
      repo: "https://github.com/priyanjal1234/AutoMax",
      site: "#",
      description: "Contributing as frontend developer in a group project building workflow automation platform inspired by n8n. Building React.js frontend with visual workflow designer and drag-and-drop interface for creating automation workflows. Implementing workflow builder UI with node configuration panels and real-time execution monitoring dashboard. Developing responsive user interface components for workflow visualization and node management. Collaborating with team members on backend API integration and ensuring seamless frontend-backend communication.",
      techStack: ["React.js", "Node.js", "API Integration", "Workflow Automation"],
      type: "Web 2",
      featured: true,
      category: "Productivity",
      duration: "Jan 2026 - Present"
    }
  ];

  const skills = [
    // Programming Languages
    "JavaScript", "HTML", "CSS",
    // Frontend Frameworks
    "React.js", "Next.js", "Redux", "Context API", "Hooks",
    // UI Libraries
    "Material-UI", "Tailwind CSS", "Styled Components", "CSS Modules",
    // State Management
    "Redux Toolkit", "Zustand", "React Query", "Local Storage",
    // Web Technologies
    "RESTful APIs", "JSON", "HTTP", "HTTPS", "Responsive Design",
    // Development Tools
    "Git", "GitHub", "VS Code", "npm", "Package Management", "Version Control",
    // Additional Skills
    "Frontend Development", "React Ecosystem", "UI/UX Design", "Performance Optimization", "Cross-browser Compatibility"
  ];

  const education = [
    {
      institution: "Shri Ram Murti Smarak College of Engineering & Technology",
      location: "Bareilly",
      degree: "Bachelor of Technology",
      field: "Computer Science & Engineering",
      duration: "2022 - 2026",
      status: "Currently Pursuing"
    }
  ];

  

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/ravigangwar8010", icon: FaGithub },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/ravi-gangwar-9ab012316?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", icon: FaLinkedin },
    { name: "LeetCode", url: "https://leetcode.com/u/ravi_8010/", icon: FaCode },
    { name: "Email", url: "mailto:ravigangwar8010@gmail.com", icon: FaEnvelope },
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      'Web 2': 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
      'Web 3': 'bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200',
      'Blockchain': 'bg-gray-400 dark:bg-gray-500 text-gray-800 dark:text-gray-200',
      'AI/ML': 'bg-gray-500 dark:bg-gray-400 text-gray-800 dark:text-gray-200',
      'Productivity': 'bg-gray-600 dark:bg-gray-300 text-gray-800 dark:text-gray-200',
      'Communication': 'bg-gray-700 dark:bg-gray-200 text-gray-800 dark:text-gray-200',
      'Utility': 'bg-gray-800 dark:bg-gray-100 text-gray-800 dark:text-gray-200',
      'Backend': 'bg-gray-900 dark:bg-gray-50 text-gray-800 dark:text-gray-200',
      'Business': 'bg-gray-950 dark:bg-gray-100 text-gray-800 dark:text-gray-200'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A] text-[#262626] dark:text-[#F5F5F5] transition-colors duration-300">
      
      {/* Grid Background */}
      <div className="fixed inset-0 grid-background pointer-events-none"></div>
      
      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section - Grid Layout */}
        <section className="container-custom py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-8">
              {/* Greeting */}
              <div className="animate-fade-in">
                <p className="text-lg text-[#737373] dark:text-[#A3A3A3] mb-2">Hello ,</p>
                <h1 className="text-6xl font-bold mb-4 animate-slide-up">
                  I&apos;m Ravi Gangwar <span className="text-[#525252] dark:text-[#D4D4D4] animate-pulse">*</span>
                </h1>
              </div>

              {/* About Section */}
              <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <p className="text-lg text-[#525252] dark:text-[#D4D4D4] leading-relaxed max-w-3xl">
                  Hi! I&apos;m a Frontend Developer based in Bareilly, Uttar Pradesh. I specialize in React.js development and creating responsive, user-friendly interfaces. 
                  I actively work on projects and continuously improve my skills in frontend technologies and web development.
                </p>
              </div>

              {/* Call to Action */}
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <a 
                  href="/resume.pdf" 
                  onClick={() => track('resume_download')}
                  className="flex items-center gap-2 text-[#525252] dark:text-[#D4D4D4] hover:text-[#262626] dark:hover:text-[#F5F5F5] transition-all duration-300 hover:scale-105"
                >
                  <FaFileAlt className="w-5 h-5" />
                  <span>If you want my resume <span className="text-[#262626] dark:text-[#F5F5F5]">**</span></span>
                </a>
                <a 
                  href="mailto:ravigangwar8010@gmail.com" 
                  onClick={() => track('contact_click', { method: 'email' })}
                  className="flex items-center gap-2 text-[#525252] dark:text-[#D4D4D4] hover:text-[#262626] dark:hover:text-[#F5F5F5] transition-all duration-300 hover:scale-105"
                >
                  <FaComments className="w-5 h-5" />
                  <span>Or have a chat</span>
                </a>
              </div>

              {/* Footnotes */}
              <div className="text-sm text-[#737373] dark:text-[#A3A3A3] space-y-1 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                <p><span className="text-[#262626] dark:text-[#F5F5F5]">*</span> A very passionate and competent person open to freelance offers and full-time opportunities.</p>
                <p><span className="text-[#262626] dark:text-[#F5F5F5]">**</span> if you want my portfolio, ask me. I don&apos;t bite.</p>
              </div>
            </div>

            {/* Social Links Sidebar */}
            <div className="lg:col-span-1">
              <div className="flex lg:flex-col gap-6 lg:gap-4 animate-slide-up" style={{ animationDelay: '0.8s' }}>
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('social_click', { platform: social.name.toLowerCase() })}
                    className="text-[#525252] dark:text-[#D4D4D4] hover:text-[#262626] dark:hover:text-[#F5F5F5] transition-all duration-300 hover:scale-105 font-medium"
                    style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="container-custom py-16">
          <h2 className="text-3xl font-bold mb-12 text-center animate-fade-in">Education</h2>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div 
                key={index} 
                className="group bg-white dark:bg-[#1A1A1A] rounded-xl p-6 shadow-sm border border-[#E5E5E5] dark:border-[#404040] hover:shadow-xl transition-all duration-300 animate-fade-in hover:-translate-y-1 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                    <FaGraduationCap className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-lg text-[#262626] dark:text-[#F5F5F5] group-hover:text-[#525252] dark:group-hover:text-[#D4D4D4] transition-colors">
                          {edu.institution}
                        </h3>
                        <p className="text-[#737373] dark:text-[#A3A3A3] text-sm">{edu.location}</p>
                        <p className="text-sm text-[#737373] dark:text-[#A3A3A3] mt-1">
                          {edu.degree} in {edu.field}
                        </p>
                      </div>
                      <div className="text-right text-sm text-[#737373] dark:text-[#A3A3A3]">
                        <p>{edu.duration}</p>
                        <p className="text-[#525252] dark:text-[#D4D4D4] font-medium">{edu.status}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* Skills Section */}
        <section className="container-custom py-16">
          <h2 className="text-3xl font-bold mb-12 text-center animate-fade-in">Skills</h2>
          <div className="space-y-8">
            {/* Programming Languages */}
            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-xl font-semibold mb-4 text-center text-[#525252] dark:text-[#D4D4D4]">Programming Languages</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {skills.slice(0, 3).map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white dark:bg-[#1A1A1A] border border-[#E5E5E5] dark:border-[#404040] rounded-lg text-sm font-medium hover:shadow-md transition-all duration-300 hover:border-[#A3A3A3] dark:hover:border-[#8A8A8A] hover:scale-105 text-[#525252] dark:text-[#D4D4D4]"
                    style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Frontend Frameworks */}
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-xl font-semibold mb-4 text-center text-[#525252] dark:text-[#D4D4D4]">Frontend Frameworks</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {skills.slice(3, 8).map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white dark:bg-[#1A1A1A] border border-[#E5E5E5] dark:border-[#404040] rounded-lg text-sm font-medium hover:shadow-md transition-all duration-300 hover:border-[#A3A3A3] dark:hover:border-[#8A8A8A] hover:scale-105 text-[#525252] dark:text-[#D4D4D4]"
                    style={{ animationDelay: `${0.3 + index * 0.05}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* UI Libraries */}
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-xl font-semibold mb-4 text-center text-[#525252] dark:text-[#D4D4D4]">UI Libraries</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {skills.slice(8, 12).map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white dark:bg-[#1A1A1A] border border-[#E5E5E5] dark:border-[#404040] rounded-lg text-sm font-medium hover:shadow-md transition-all duration-300 hover:border-[#A3A3A3] dark:hover:border-[#8A8A8A] hover:scale-105 text-[#525252] dark:text-[#D4D4D4]"
                    style={{ animationDelay: `${0.4 + index * 0.05}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* State Management */}
            <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-xl font-semibold mb-4 text-center text-[#525252] dark:text-[#D4D4D4]">State Management</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {skills.slice(12, 16).map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white dark:bg-[#1A1A1A] border border-[#E5E5E5] dark:border-[#404040] rounded-lg text-sm font-medium hover:shadow-md transition-all duration-300 hover:border-[#A3A3A3] dark:hover:border-[#8A8A8A] hover:scale-105 text-[#525252] dark:text-[#D4D4D4]"
                    style={{ animationDelay: `${0.5 + index * 0.05}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Web Technologies */}
            <div className="animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <h3 className="text-xl font-semibold mb-4 text-center text-[#525252] dark:text-[#D4D4D4]">Web Technologies</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {skills.slice(16, 21).map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white dark:bg-[#1A1A1A] border border-[#E5E5E5] dark:border-[#404040] rounded-lg text-sm font-medium hover:shadow-md transition-all duration-300 hover:border-[#A3A3A3] dark:hover:border-[#8A8A8A] hover:scale-105 text-[#525252] dark:text-[#D4D4D4]"
                    style={{ animationDelay: `${0.6 + index * 0.05}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Development Tools */}
            <div className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <h3 className="text-xl font-semibold mb-4 text-center text-[#525252] dark:text-[#D4D4D4]">Development Tools</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {skills.slice(21, 27).map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white dark:bg-[#1A1A1A] border border-[#E5E5E5] dark:border-[#404040] rounded-lg text-sm font-medium hover:shadow-md transition-all duration-300 hover:border-[#A3A3A3] dark:hover:border-[#8A8A8A] hover:scale-105 text-[#525252] dark:text-[#D4D4D4]"
                    style={{ animationDelay: `${0.7 + index * 0.05}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Additional Skills */}
            <div className="animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <h3 className="text-xl font-semibold mb-4 text-center text-[#525252] dark:text-[#D4D4D4]">Additional Skills</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {skills.slice(27).map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-white dark:bg-[#1A1A1A] border border-[#E5E5E5] dark:border-[#404040] rounded-lg text-sm font-medium hover:shadow-md transition-all duration-300 hover:border-[#A3A3A3] dark:hover:border-[#8A8A8A] hover:scale-105 text-[#525252] dark:text-[#D4D4D4]"
                    style={{ animationDelay: `${0.8 + index * 0.05}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="container-custom py-16">
          <h2 className="text-3xl font-bold mb-12 text-center animate-fade-in">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.filter(p => p.featured).map((project, index) => (
              <div 
                key={index} 
                className="group bg-white dark:bg-[#1A1A1A] rounded-xl p-6 shadow-sm border border-[#E5E5E5] dark:border-[#404040] hover:shadow-xl transition-all duration-300 animate-fade-in hover:-translate-y-1 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{project.category}</p>
                  </div>
                  <span className={clsx(
                    "text-xs px-3 py-1 rounded-full font-medium",
                    getCategoryColor(project.type)
                  )}>
                    {project.type}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-[#F5F5F5] dark:bg-[#262626] text-[#525252] dark:text-[#D4D4D4] px-2 py-1 rounded-md font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 pt-4 border-t border-[#E5E5E5] dark:border-[#404040]">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('project_click', { projectName: project.name, projectType: project.type, action: 'source' })}
                    className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                  >
                    <CodeBracketIcon className="w-4 h-4" />
                    Source
                  </a>
                  {project.site !== "#" && (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track('project_click', { projectName: project.name, projectType: project.type, action: 'live' })}
                      className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                    >
                      <RocketLaunchIcon className="w-4 h-4" />
                      Live
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All Projects Section */}
        <section className="container-custom py-16">
          <h2 className="text-3xl font-bold mb-12 text-center animate-fade-in">All Projects</h2>
          <Masonry
            breakpointCols={{
              default: 3,
              1100: 2,
              700: 1
            }}
            className="my-masonry-grid"
            columnClassName="my-masonry-grid_column"
          >
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="group bg-white dark:bg-[#1A1A1A] rounded-xl p-6 shadow-sm border border-[#E5E5E5] dark:border-[#404040] hover:shadow-xl transition-all duration-300 animate-fade-in hover:-translate-y-1 hover:scale-105 mb-6"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{project.category}</p>
                  </div>
                  <span className={clsx(
                    "text-xs px-3 py-1 rounded-full font-medium",
                    getCategoryColor(project.type)
                  )}>
                    {project.type}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-[#F5F5F5] dark:bg-[#262626] text-[#525252] dark:text-[#D4D4D4] px-2 py-1 rounded-md font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 pt-4 border-t border-[#E5E5E5] dark:border-[#404040]">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('project_click', { projectName: project.name, projectType: project.type, action: 'source' })}
                    className="flex items-center gap-2 text-sm text-[#737373] dark:text-[#A3A3A3] hover:text-[#525252] dark:hover:text-[#D4D4D4] transition-colors"
                  >
                    <CodeBracketIcon className="w-4 h-4" />
                    Source
                  </a>
                  {project.site !== "#" && (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track('project_click', { projectName: project.name, projectType: project.type, action: 'live' })}
                      className="flex items-center gap-2 text-sm text-[#737373] dark:text-[#A3A3A3] hover:text-[#525252] dark:hover:text-[#D4D4D4] transition-colors"
                    >
                      <RocketLaunchIcon className="w-4 h-4" />
                      Live
                    </a>
                  )}
                </div>
              </div>
            ))}
          </Masonry>
        </section>

        {/* Contact Section */}
        <section className="container-custom py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8 animate-fade-in">Let&apos;s Connect</h2>
            <p className="text-lg text-[#737373] dark:text-[#A3A3A3] mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Always open to discussing new projects, creative ideas, or opportunities to be part of your visions. 
              Feel free to reach out!
            </p>
            <div className="flex justify-center gap-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-white dark:bg-[#1A1A1A] rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-105 border border-[#E5E5E5] dark:border-[#404040]"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <social.icon className="w-6 h-6 text-[#525252] dark:text-[#D4D4D4] hover:text-[#262626] dark:hover:text-[#F5F5F5] transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="container-custom py-8 border-t border-[#E5E5E5] dark:border-[#404040]">
          <div className="text-center text-[#737373] dark:text-[#A3A3A3]">
            <p>© 2025 Ravi Gangwar. All rights reserved.</p>
            <p className="text-sm mt-2">Open source under MIT License and available on <a href="https://github.com" className="text-[#525252] dark:text-[#D4D4D4] hover:text-[#262626] dark:hover:text-[#F5F5F5] transition-colors">GitHub</a></p>
          </div>
        </footer>
      </div>
    </div>
  );
}
