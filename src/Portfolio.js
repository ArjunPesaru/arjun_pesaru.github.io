import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, Phone, Award, Briefcase, GraduationCap, Code, Brain, TrendingUp } from 'lucide-react';

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const testimonials = [
    { quote: "Arjun was responsive, adaptable, and insightful. He handled shifting requirements with ease and consistently delivered data-driven insights that supported decision-making.", author: "Chris Pepper-Callahan, Director of Program Operations, Wellist" },
    { quote: "I'm not one to over-hype, but Arjun's attention to detail and technical execution are exceptional. His work consistently meets production standards.", author: "Lance Breeden, CTO, Wellist" },
    { quote: "Arjun's research-driven approach and ability to apply ML concepts to real-world challenges impressed me. He collaborated seamlessly with the team while bridging theory and practical application effectively.", author: "Vinay, Principal Research Engineer, Euler Motors (Ex-Researcher, National University of Singapore)" },
    { quote: "Arjun demonstrated commendable system design skills and orchestrated cross-disciplinary collaboration effectively. His mature approach to building production-ready AI systems and consistent delivery stood out.", author: "Dr. Chinmaya Sahu, Professor, Vellore Institute of Technology" }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100' : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900'}`}>
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Arjun Pesaru
          </div>
          
          <div className="hidden md:flex gap-8">
            {['Experience', 'Education', 'Achievements', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-gray-300 hover:text-blue-400 transition-colors text-sm font-medium"
              >
                {item}
              </button>
            ))}
          </div>

          <button 
            className="md:hidden text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
          <button 
  className="md:hidden text-gray-300"
  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
>
  {mobileMenuOpen ? '✕' : '☰'}
</button>

{/* Dark Mode Toggle */}
<button
  onClick={() => setDarkMode(!darkMode)}
  className="ml-4 p-2 rounded-lg transition-all hover:scale-110"
  style={{
    background: darkMode 
      ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' 
      : 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
    border: darkMode ? '1px solid #334155' : '1px solid #cbd5e1'
  }}
  aria-label="Toggle dark mode"
>
  {darkMode ? '☀️' : '🌙'}
</button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            {['Experience', 'Education', 'Achievements', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left px-6 py-3 text-gray-300 hover:bg-slate-700 hover:text-cyan-400 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-400 tracking-wide">AVAILABLE FOR IMMEDIATE HIRE • OPEN TO RELOCATION WITHIN USA</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            ML Engineer &<br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
              AI Systems Architect
            </span>
          </h1>
          
          <p className={`text-2xl mb-8 max-w-4xl font-light ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Deploying production-grade AI systems that drive measurable business impact
          </p>
          
          <p className={`text-lg mb-12 max-w-3xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            4+ years building LLM-powered agents, deep learning pipelines, and real-time ML systems across healthcare and manufacturing. 
            Specialized in turning research into scalable production systems with proven ROI.
          </p>

          {/* Key Value Propositions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Award, label: 'Cloud ML Certified', value: 'AWS ML Specialist', detail: 'Google Cloud Professional ML Engineer' },
              { icon: Award, label: 'Recognition', value: 'Chancellor\'s Award', detail: 'International Competitions' },
              { icon: Briefcase, label: 'Experience', value: '4+ Years', detail: 'Industry (Including USA)' },
              { icon: TrendingUp, label: 'Academic', value: '3.94 GPA', detail: 'MS Data Science' }
            ].map((stat, idx) => (
              <div key={idx} className={`backdrop-blur p-6 rounded-xl border transition-all group ${darkMode ? 'bg-gradient-to-br from-slate-800/80 to-slate-800/40 border-slate-700 hover:border-cyan-500' : 'bg-gradient-to-br from-white to-gray-50 border-gray-200 hover:border-cyan-500 shadow-md'}`}>
                <stat.icon className="text-cyan-400 mb-3 group-hover:scale-110 transition-transform" size={28} />
                <div className={`text-3xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</div>
                <div className={`text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                <div className="text-xs text-cyan-400">{stat.detail}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-gradient-to-r from-blue-700 to-cyan-600 hover:from-blue-800 hover:to-cyan-700 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg text-white"
            >
              Let's Talk →
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className={`px-8 py-4 rounded-lg font-semibold transition-all ${darkMode ? 'bg-slate-800 hover:bg-slate-700 border border-slate-600' : 'bg-white hover:bg-gray-50 border-2 border-gray-300 text-gray-900'}`}
            >
              View Projects
            </button>
          </div>
        </div>
      </section>

      {/* Scrolling Testimonials */}
      <section className={`py-12 border-y overflow-hidden ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-gray-100 border-gray-200'}`}>
        <div className="relative">
          <div className="flex animate-scroll gap-8">
            {[...testimonials, ...testimonials].map((testimonial, idx) => (
              <div key={idx} className={`flex-shrink-0 w-96 backdrop-blur p-6 rounded-xl border ${darkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-white border-gray-200 shadow-md'}`}>
                <div className={`mb-4 italic ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>"{testimonial.quote}"</div>
                <div className="text-sm text-cyan-400">— {testimonial.author}</div>
              </div>
            ))}
          </div>
        </div>
        <style jsx>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 40s linear infinite;
          }
        `}</style>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="text-cyan-400" size={24} />
            <h2 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Professional Experience</h2>
          </div>
          <p className={`mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Deploying AI/ML systems that deliver measurable business outcomes</p>
          
          <div className="space-y-12">
            {[
              {
                period: 'May 2025 - Dec 2025',
                company: 'Wellist',
                role: 'Data Scientist',
                location: 'Boston, MA',
                impact: 'Built production LLM-powered AI agents achieving 92% accuracy in clinical data extraction, deployed RAG systems processing 150GB+ healthcare datasets, and reduced manual processing by 40%.',
                tags: ['PyTorch', 'LLM Agents', 'RAG', 'AWS', 'Multi-Agent Systems', 'Production ML', 'Healthcare AI']
              },
              {
                period: 'Aug 2024 - Apr 2025',
                company: 'Northeastern University',
                role: 'Graduate Research Assistant',
                location: 'Boston, MA',
                impact: 'Developed deep learning models for social media analytics and multi-modal ML pipelines combining NLP and computer vision for content analysis and trend forecasting.',
                tags: ['Deep Learning', 'Transformers', 'Multi-Modal ML', 'Research', 'MLOps', 'Computer Vision']
              },
              {
                period: 'May 2022 - Dec 2023',
                company: 'Euler Motors',
                role: 'Data Scientist',
                location: 'Delhi, India',
                impact: 'Engineered real-time anomaly detection system processing 5M+ daily events using PySpark and deep learning, improving detection accuracy by 28% through multi-agent reinforcement learning.',
                tags: ['PySpark', 'Real-Time ML', 'Reinforcement Learning', 'Multi-Agent', 'Production Systems', 'Anomaly Detection']
              },
              {
                period: 'Jan 2021 - May 2022',
                company: 'Spinny',
                role: 'Data Science Intern → Data Analyst',
                location: 'Hyderabad, India',
                impact: 'Implemented NLP pipelines using BERT and T5 transformers achieving 89% precision in document classification and structured data extraction from unstructured text.',
                tags: ['BERT', 'T5', 'NLP', 'PyTorch', 'Information Extraction', 'Business Analytics']
              }
            ].map((job, idx) => (
              <div key={idx} className={`relative pl-8 border-l-2 border-cyan-500`}>
                <div className="absolute -left-2.5 top-0 w-5 h-5 bg-cyan-500 rounded-full border-4" style={{borderColor: darkMode ? '#0f172a' : '#f8fafc'}}></div>
                
                <div className={`backdrop-blur p-8 rounded-xl border transition-all ${darkMode ? 'bg-slate-800/50 border-slate-700 hover:border-cyan-500' : 'bg-white border-gray-200 hover:border-cyan-500 shadow-md'}`}>
                  <div className="flex flex-wrap justify-between items-start mb-4">
                    <div>
                      <h3 className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{job.company}</h3>
                      <div className="text-lg text-cyan-400 mb-2">{job.role}</div>
                      <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{job.location}</div>
                    </div>
                    <div className={`text-sm px-4 py-2 rounded-lg ${darkMode ? 'text-gray-400 bg-slate-700' : 'text-gray-700 bg-gray-100'}`}>{job.period}</div>
                  </div>
                  
                  <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{job.impact}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag, i) => (
                      <span key={i} className={`px-3 py-1.5 rounded-lg text-xs border ${darkMode ? 'bg-slate-700/70 text-cyan-300 border-slate-600' : 'bg-cyan-50 text-cyan-700 border-cyan-200'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-24 px-6 ${darkMode ? 'bg-slate-800/30' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="text-cyan-400" size={24} />
            <h2 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Education</h2>
          </div>
          <p className={`mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Strong theoretical foundation in machine learning and data science</p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                degree: 'Master of Science in Data Science',
                school: 'Northeastern University',
                location: 'Boston, MA',
                period: 'Apr 2024 - Apr 2026',
                gpa: '3.94/4.0',
                coursework: ['Deep Learning', 'Natural Language Processing', 'MLOps & Production ML', 'Reinforcement Learning', 'Computer Vision', 'Advanced Algorithms'],
                highlights: ['Graduate Research Assistant', 'Published Research on ML Systems']
              },
              {
                degree: 'Bachelor of Technology',
                school: 'Vellore Institute of Technology',
                location: 'India',
                period: 'Jun 2019 - May 2023',
                gpa: '4.0/4.0',
                coursework: ['Data Structures & Algorithms', 'Statistical Analysis', 'Optimization Theory', 'Applied Mathematics'],
                highlights: ['Chancellor\'s Award for International Competitions', 'Foundation in Engineering & Analytics']
              }
            ].map((edu, idx) => (
              <div key={idx} className={`backdrop-blur p-8 rounded-xl border transition-all ${darkMode ? 'bg-gradient-to-br from-slate-800/80 to-slate-800/40 border-slate-700 hover:border-cyan-500' : 'bg-gradient-to-br from-white to-gray-50 border-gray-200 hover:border-cyan-500 shadow-md'}`}>
                <div className="text-3xl font-bold text-cyan-400 mb-2">{edu.gpa}</div>
                <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{edu.degree}</h3>
                <div className={`text-lg mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{edu.school}</div>
                <div className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{edu.location} | {edu.period}</div>
                
                <div className="mb-4">
                  <div className="text-sm font-semibold text-cyan-400 mb-2">Key Coursework:</div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, i) => (
                      <span key={i} className={`text-xs px-2 py-1 rounded ${darkMode ? 'text-gray-300 bg-slate-700/50' : 'text-gray-700 bg-gray-100'}`}>
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  {edu.highlights.map((highlight, i) => (
                    <div key={i} className={`text-sm flex items-start mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <span className="text-cyan-400 mr-2">✓</span>
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Projects Section */}
      <section id="projects" className={`py-24 px-6 ${darkMode ? 'bg-slate-800/30' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-sm text-cyan-400 mb-4">PORTFOLIO</div>
          <h2 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Production-Ready ML Systems</h2>
          <p className={`mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>End-to-end projects demonstrating technical depth and business impact</p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                category: 'Agentic AI · RAG System',
                title: 'NuBot: Intelligent Knowledge Assistant',
                description: 'Scalable RAG-powered chatbot with configurable content sources and real-time retrieval. Dockerized architecture with orchestrated pipelines for context-aware question answering across multiple domains.',
                metrics: ['Multi-Source RAG', 'Dockerized Deployment', 'Real-Time Retrieval'],
                flow: 'User Query → Embedding → Vector Search (FAISS) → LLM Generation → Context-Aware Response',
                tags: ['RAG', 'LangChain', 'FAISS', 'Docker', 'LLM', 'Streamlit']
              },
              {
                category: 'Agentic AI · Production System',
                title: 'Multi-Agent Clinical Intelligence Platform',
                description: 'Production AI orchestration framework deployed on AWS processing 150GB+ healthcare data. Implements tool-use patterns, multi-step reasoning, and RAG for autonomous workflow navigation.',
                metrics: ['92% Extraction Accuracy', '40% Time Reduction', 'AWS Deployed'],
                flow: 'Data → LLM Agents → Vector DB (FAISS) → Multi-Agent Orchestration → Structured Output',
                tags: ['PyTorch', 'LLM Orchestration', 'RAG', 'AWS', 'Production ML']
              },
              {
                category: 'Deep Learning · NLP',
                title: 'Intelligent Document Processing Engine',
                description: 'Transformer-based system for automated information extraction. Reinforcement learning optimization (PPO) reduced computational costs by 35% while maintaining accuracy.',
                metrics: ['35% Cost Reduction', 'Multi-Modal Processing', 'Real-Time Inference'],
                flow: 'Documents → Transformers → Attention → RL Optimization → Structured Data',
                tags: ['PyTorch', 'Transformers', 'PPO', 'RL', 'Document AI', 'Production']
              },
              {
                category: 'Real-Time ML · Manufacturing',
                title: 'Multi-Agent Anomaly Detection System',
                description: 'Scalable PySpark pipeline processing 5M+ daily events with deep learning models. Multi-agent reinforcement learning coordination improved detection accuracy by 28%.',
                metrics: ['28% Accuracy Gain', '5M+ Events/Day', 'Real-Time Processing'],
                flow: 'Streaming Data → PySpark → Multi-Agent DL → RL Coordination → Alert System',
                tags: ['PySpark', 'Deep Learning', 'Multi-Agent RL', 'Real-Time', 'Production Scale']
              }
            ].map((project, idx) => (
              <div key={idx} className={`backdrop-blur p-8 rounded-xl border transition-all group ${darkMode ? 'bg-gradient-to-br from-slate-800/80 to-slate-800/40 border-slate-700 hover:border-cyan-500' : 'bg-gradient-to-br from-white to-gray-50 border-gray-200 hover:border-cyan-500 shadow-md'}`}>
                <div className="text-xs text-cyan-400 uppercase tracking-wide mb-3">{project.category}</div>
                <h3 className={`text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors ${darkMode ? 'text-white' : 'text-gray-900'}`}>{project.title}</h3>
                <p className={`mb-4 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{project.description}</p>
                
                <div className="flex flex-wrap gap-3 mb-4">
                  {project.metrics.map((metric, i) => (
                    <span key={i} className={`text-xs px-3 py-1.5 rounded-lg border ${darkMode ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' : 'bg-cyan-50 text-cyan-700 border-cyan-200'}`}>
                      {metric}
                    </span>
                  ))}
                </div>
                
                <div className={`text-xs mb-4 font-mono p-3 rounded overflow-x-auto ${darkMode ? 'text-gray-500 bg-slate-900/50' : 'text-gray-600 bg-gray-100'}`}>
                  {project.flow}
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className={`px-2 py-1 rounded text-xs border ${darkMode ? 'bg-slate-700/50 text-gray-300 border-slate-600' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-sm text-cyan-400 mb-4 tracking-widest">TOOLKIT</div>
          <h2 className={`text-4xl md:text-5xl font-bold mb-16 ${darkMode ? 'text-white' : 'text-gray-900'}`}>The technical foundation</h2>
          
          {/* Skills Table */}
          <div className="overflow-x-auto">
            <div className="grid grid-cols-3 gap-8 min-w-full">
              {/* Headers */}
              <div className={`text-xl font-bold text-cyan-400 tracking-wide border-b-2 border-cyan-400 pb-4`}>PROGRAMMING</div>
              <div className={`text-xl font-bold text-cyan-400 tracking-wide border-b-2 border-cyan-400 pb-4`}>ML & ANALYTICS</div>
              <div className={`text-xl font-bold text-cyan-400 tracking-wide border-b-2 border-cyan-400 pb-4`}>CLOUD & DEVOPS</div>
              
              {/* Row 1 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Python (Expert)</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Scikit-learn</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>AWS (S3, Glue, Redshift)</div>
              
              {/* Row 2 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>R</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>XGBoost</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>GCP (Cloud Run)</div>
              
              {/* Row 3 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>SQL</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>PyTorch</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Docker</div>
              
              {/* Row 4 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Git / GitHub</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>TensorFlow</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Kubernetes</div>
              
              {/* Row 5 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Pandas, NumPy</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>MLflow</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Terraform</div>
              
              {/* Row 6 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Object-Oriented Programming</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>FAISS / RAG</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>GitHub Actions</div>
              
              {/* Row 7 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}></div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Tableau</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}></div>
              
              {/* Row 8 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}></div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Power BI</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}></div>
              
              {/* Row 9 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}></div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Sigma</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}></div>
            </div>
          </div>

          {/* Second Table */}
          <div className={`overflow-x-auto mt-16 pt-16 border-t ${darkMode ? 'border-slate-700' : 'border-gray-200'}`}>
            <div className="grid grid-cols-3 gap-8 min-w-full">
              {/* Headers */}
              <div className={`text-xl font-bold text-cyan-400 tracking-wide border-b-2 border-cyan-400 pb-4`}>DATA ENGINEERING</div>
              <div className={`text-xl font-bold text-cyan-400 tracking-wide border-b-2 border-cyan-400 pb-4`}>MLOPS & TOOLS</div>
              <div className={`text-xl font-bold text-cyan-400 tracking-wide border-b-2 border-cyan-400 pb-4`}>SPECIALIZATIONS</div>
              
              {/* Row 1 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Apache Kafka</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Weights & Biases</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>LLM Fine-tuning</div>
              
              {/* Row 2 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Spark / PySpark</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>DVC</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Multi-Agent Systems</div>
              
              {/* Row 3 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Airflow / Prefect</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Experiment Tracking</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Reinforcement Learning</div>
              
              {/* Row 4 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>dbt</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Model Registry</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Time-Series Forecasting</div>
              
              {/* Row 5 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Snowflake</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Feature Stores</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Anomaly Detection</div>
              
              {/* Row 6 */}
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>ETL/ELT Pipelines</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>CI/CD for ML</div>
              <div className={`text-lg py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Recommendation Systems</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-br from-slate-900/50 to-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Let's Build Something Impactful</h2>
          <p className="text-xl text-gray-300 mb-4">
            Looking for an ML Engineer who ships production systems?
          </p>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
            Available for full-time roles in Machine Learning, AI Engineering, and Data Science. 
            Open to discussing how my experience in healthcare AI, multi-agent systems, and production ML can drive your team's success.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { icon: Mail, label: 'pesaru.a@northeastern.edu', href: 'mailto:pesaru.a@northeastern.edu' },
              { icon: Phone, label: '+1 617-304-9757', href: 'tel:+16173049757' },
              { icon: Linkedin, label: 'LinkedIn Profile', href: '#' },
              { icon: Github, label: 'GitHub Portfolio', href: '#' }
            ].map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-gradient-to-r hover:from-blue-700 hover:to-cyan-600 rounded-lg transition-all group border border-slate-700 hover:border-transparent"
              >
                <link.icon size={20} className="group-hover:scale-110 transition-transform" />
                <span className="font-medium">{link.label}</span>
              </a>
            ))}
          </div>

          <div className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
            <p className="mb-2">📍 Based in Boston, MA | Open to relocation within USA</p>
            <p>💼 Available for immediate start</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          <p>© 2025 Arjun Pesaru · ML Engineer & AI Systems Architect</p>
          <p className="mt-2 text-xs">Built with React · Designed for recruiters seeking production ML expertise</p>
        </div>
      </footer>
    </div>
  );
}