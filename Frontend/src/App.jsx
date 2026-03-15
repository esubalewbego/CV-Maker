import React, { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { 
  Mail, MapPin, Phone, Github, Globe, Printer, Plus, Trash2, 
  User, FileText, Cpu, Briefcase, GraduationCap, BookOpen, Languages, ChevronDown,
  Linkedin, Twitter, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL_DATA = {
  name: "ESUBALEW BEGO",
  email: "esubalewbego9@gmail.com",
  location: "Addis Ababa, AA 1000",
  phone: "09 674 9198",
  links: [
    { label: "Github", url: "https://github.com/esubalewbego", icon: "github" },
    { label: "Website", url: "https://esubalewbego.vercel.app", icon: "globe" }
  ],
  summary: "Detail-oriented individual with expertise in supporting project teams and documenting processes. Excellent at developing innovative solutions while ensuring compliance and enhancing team productivity. \n\nRecent graduate with foundational knowledge in Information System and hands-on experience gained through academic projects and internships. Demonstrates strong teamwork, problem-solving, and time-management skills. Prepared to start career and make meaningful contributions with commitment and drive.\n\nTech-savvy innovator with hands-on experience in emerging technologies and passion for continuous improvement. Skilled in identifying opportunities for technological enhancements and implementing effective solutions. Adept at leveraging new tools and methods to solve problems and enhance productivity. Excels in adapting to fast-paced environments and driving technological advancements.",
  skills: ["Quick learner", "Interpersonal and social skills", "Project management", "Goal-oriented mindset", "Media Content Creation", "Junior Software Development"],
  experience: [
    {
      title: "Intern",
      company: "Ministry of Innovation and Technology of Ethiopia",
      location: "Addis Ababa, Ethiopia",
      date: "Jun 2025 - Sep 2025",
      description: [
        "Assisted in developing innovative technology solutions to address community challenges.",
        "Conducted research on emerging technologies and their potential applications in Ethiopia.",
        "Supported staff members in their daily tasks, reducing workload burden and allowing for increased focus on higher-priority assignments.",
        "Gained valuable experience working within a specific industry, applying learned concepts directly into relevant work situations.",
        "Explored new technologies and approaches to streamline processes.",
        "Improved coding efficiency with introduction of automated testing scripts."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Science: Computer Information Systems",
      school: "Debre Berhan University",
      location: "Debre Berhan, Ethiopia",
      date: "Mar 2026",
      details: [
        "2.92 GPA",
        "Completed University-level Coursework: Information System, Debre Berhan University",
        "Member of HoHe Tesfa Arts Club, 2023 to 2026",
        "Mobile App Development, MINT, Completed 2025"
      ]
    },
    {
      degree: "High School Diploma",
      school: "Batu Post-Secondary School",
      location: "Bale-Goba, Oromia, Ethiopia",
      date: "Jul 2022",
      details: ["EUEEE 494 Score"]
    }
  ],
  readingLearning: [
    { category: "Reading", text: "I treat theory as a blueprint, studying MERN/Flutter architecture and technical documentation to ensure every system I build is scalable and data-efficient." },
    { category: "Learning", text: "My growth is project-driven. I've transitioned from Java to Modern Android (Kotlin/Jetpack Compose) via Udacity and specialize in full-stack security and cloud deployment." },
    { category: "Creating", text: "I transform knowledge into a 'Curated Archive' of production-ready systems like Auditta and cinematic multimedia content that bridges technical engineering with professional storytelling." }
  ],
  languages: [
    { name: "English", level: "Professional Working", score: 4 },
    { name: "Amharic", level: "Native or Bilingual", score: 5 },
    { name: "French", level: "Elementary", score: 1 },
    { name: "Oromic", level: "Elementary", score: 1 }
  ]
};

function App() {
  const [data, setData] = useState(INITIAL_DATA);
  const [activeSection, setActiveSection] = useState('Personal Details');
  const componentRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
  });

  const handleChange = (path, value) => {
    const newData = { ...data };
    const keys = path.split('.');
    let current = newData;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    setData(newData);
  };

  const addItem = (listPath, defaultItem) => {
    const newData = { ...data };
    const keys = listPath.split('.');
    let current = newData;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]].push(defaultItem);
    setData(newData);
  };

  const removeItem = (listPath, index) => {
    const newData = { ...data };
    const keys = listPath.split('.');
    let current = newData;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]].splice(index, 1);
    setData(newData);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Premium Editor Sidebar */}
      <div className="w-full md:w-[400px] editor-sidebar no-print">
        <div className="editor-header">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <FileText className="text-blue-600" size={24} /> CV Builder
            </h1>
            <button 
              onClick={handlePrint}
              className="premium-button btn-primary shadow-lg shadow-blue-500/20"
            >
              <Printer size={18} /> Export
            </button>
          </div>
        </div>

        <div className="editor-content">
          <Accordion 
            title="Personal Details" 
            icon={<User size={18} />} 
            isOpen={activeSection === 'Personal Details'} 
            onClick={() => setActiveSection(activeSection === 'Personal Details' ? null : 'Personal Details')}
          >
            <div className="space-y-4">
              <Input label="Full Name" value={data.name} onChange={(v) => handleChange('name', v)} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Email" value={data.email} onChange={(v) => handleChange('email', v)} />
                <Input label="Phone" value={data.phone} onChange={(v) => handleChange('phone', v)} />
              </div>
              <Input label="Location" value={data.location} onChange={(v) => handleChange('location', v)} />
              
              <div className="mt-4 pt-4 border-t border-slate-100">
                <label className="input-label mb-2 block text-xs">Social & Portfolio Links</label>
                <div className="space-y-3">
                  {data.links.map((link, i) => (
                    <div key={i} className="p-3 border rounded-lg bg-orange-50/30 border-orange-100/50 relative group">
                      <button 
                        onClick={() => {
                          const newLinks = [...data.links];
                          newLinks.splice(i, 1);
                          handleChange('links', newLinks);
                        }}
                        className="absolute -top-2 -right-2 p-1 bg-white text-red-400 rounded-full border shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 size={12} />
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        <Input label="Label" value={link.label} onChange={(v) => {
                          const newLinks = [...data.links];
                          newLinks[i].label = v;
                          handleChange('links', newLinks);
                        }} />
                        <div className="input-group">
                          <label className="input-label">Icon</label>
                          <select 
                            className="premium-input text-xs h-[42px] cursor-pointer"
                            value={link.icon}
                            onChange={(e) => {
                              const newLinks = [...data.links];
                              newLinks[i].icon = e.target.value;
                              handleChange('links', newLinks);
                            }}
                          >
                            <option value="globe">Globe/Website</option>
                            <option value="github">GitHub</option>
                            <option value="linkedin">LinkedIn</option>
                            <option value="twitter">Twitter/X</option>
                            <option value="mail">Email</option>
                            <option value="external-link">External Link</option>
                          </select>
                        </div>
                      </div>
                      <Input label="URL" value={link.url} onChange={(v) => {
                        const newLinks = [...data.links];
                        newLinks[i].url = v;
                        handleChange('links', newLinks);
                      }} />
                    </div>
                  ))}
                  <button 
                    onClick={() => addItem('links', { label: '', url: '', icon: 'globe' })}
                    className="text-xs font-bold text-orange-600 flex items-center gap-1 mt-1 hover:underline"
                  >
                    <Plus size={12} /> Add Other Link
                  </button>
                </div>
              </div>
            </div>
          </Accordion>

          <Accordion 
            title="Professional Summary" 
            icon={<FileText size={18} />} 
            isOpen={activeSection === 'Summary'} 
            onClick={() => setActiveSection(activeSection === 'Summary' ? null : 'Summary')}
          >
            <textarea 
              className="premium-input h-40 resize-none"
              placeholder="Write a brief professional summary..."
              value={data.summary}
              onChange={(e) => handleChange('summary', e.target.value)}
            />
          </Accordion>

          <Accordion 
            title="Skills" 
            icon={<Cpu size={18} />} 
            isOpen={activeSection === 'Skills'} 
            onClick={() => setActiveSection(activeSection === 'Skills' ? null : 'Skills')}
          >
            <div className="space-y-2">
              <AnimatePresence>
                {data.skills.map((skill, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex gap-2"
                  >
                    <input 
                      className="premium-input"
                      value={skill}
                      onChange={(e) => {
                        const newSkills = [...data.skills];
                        newSkills[i] = e.target.value;
                        handleChange('skills', newSkills);
                      }}
                    />
                    <button onClick={() => removeItem('skills', i)} className="btn-ghost-danger">
                      <Trash2 size={16} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              <button 
                onClick={() => addItem('skills', '')}
                className="premium-button btn-outline w-full mt-2"
              >
                <Plus size={16} /> Add Skill
              </button>
            </div>
          </Accordion>

          <Accordion 
            title="Experience" 
            icon={<Briefcase size={18} />} 
            isOpen={activeSection === 'Experience'} 
            onClick={() => setActiveSection(activeSection === 'Experience' ? null : 'Experience')}
          >
            {data.experience.map((exp, i) => (
              <div key={i} className="p-4 border rounded-lg bg-white mb-6 shadow-sm relative group border-slate-200">
                <button 
                  onClick={() => removeItem('experience', i)}
                  className="absolute -top-3 -right-3 p-2 bg-red-50 text-red-500 rounded-full border border-red-100 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={16} />
                </button>
                <div className="space-y-4">
                  <Input label="Job Title" value={exp.title} onChange={(v) => {
                    const newExp = [...data.experience];
                    newExp[i].title = v;
                    handleChange('experience', newExp);
                  }} />
                  <Input label="Company" value={exp.company} onChange={(v) => {
                    const newExp = [...data.experience];
                    newExp[i].company = v;
                    handleChange('experience', newExp);
                  }} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Date Range" value={exp.date} onChange={(v) => {
                      const newExp = [...data.experience];
                      newExp[i].date = v;
                      handleChange('experience', newExp);
                    }} />
                    <Input label="Location" value={exp.location} onChange={(v) => {
                      const newExp = [...data.experience];
                      newExp[i].location = v;
                      handleChange('experience', newExp);
                    }} />
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <label className="input-label mb-2 block">Bullet Points</label>
                    <div className="space-y-2">
                      {exp.description.map((desc, j) => (
                        <div key={j} className="flex gap-2">
                          <textarea 
                            className="premium-input text-xs py-2 h-16 resize-none"
                            value={desc}
                            onChange={(e) => {
                              const newExp = [...data.experience];
                              newExp[i].description[j] = e.target.value;
                              handleChange('experience', newExp);
                            }}
                          />
                          <button 
                            onClick={() => {
                              const newExp = [...data.experience];
                              newExp[i].description.splice(j, 1);
                              handleChange('experience', newExp);
                            }} 
                            className="btn-ghost-danger self-start"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                      <button 
                        onClick={() => {
                          const newExp = [...data.experience];
                          newExp[i].description.push("");
                          handleChange('experience', newExp);
                        }}
                        className="text-xs font-bold text-blue-600 flex items-center gap-1 mt-1 hover:underline"
                      >
                        <Plus size={12} /> Add Point
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <button 
              onClick={() => addItem('experience', { title: '', company: '', location: '', date: '', description: [""] })}
              className="premium-button btn-outline w-full shadow-sm"
            >
              <Plus size={16} /> Add Position
            </button>
          </Accordion>

          <Accordion 
            title="Education" 
            icon={<GraduationCap size={18} />} 
            isOpen={activeSection === 'Education'} 
            onClick={() => setActiveSection(activeSection === 'Education' ? null : 'Education')}
          >
             {data.education.map((edu, i) => (
              <div key={i} className="p-4 border rounded-lg bg-white mb-6 shadow-sm relative group border-slate-200">
                <button 
                  onClick={() => removeItem('education', i)}
                  className="absolute -top-3 -right-3 p-2 bg-red-50 text-red-500 rounded-full border border-red-100 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={16} />
                </button>
                <div className="space-y-4">
                  <Input label="Degree / Diploma" value={edu.degree} onChange={(v) => {
                    const newEdu = [...data.education];
                    newEdu[i].degree = v;
                    handleChange('education', newEdu);
                  }} />
                  <Input label="School / University" value={edu.school} onChange={(v) => {
                    const newEdu = [...data.education];
                    newEdu[i].school = v;
                    handleChange('education', newEdu);
                  }} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Date" value={edu.date} onChange={(v) => {
                      const newEdu = [...data.education];
                      newEdu[i].date = v;
                      handleChange('education', newEdu);
                    }} />
                    <Input label="Location" value={edu.location} onChange={(v) => {
                      const newEdu = [...data.education];
                      newEdu[i].location = v;
                      handleChange('education', newEdu);
                    }} />
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <label className="input-label mb-2 block">Detail Points (GPA, Clubs, etc.)</label>
                    <div className="space-y-2">
                      {edu.details.map((detail, j) => (
                        <div key={j} className="flex gap-2">
                          <input 
                            className="premium-input text-xs"
                            value={detail}
                            onChange={(e) => {
                              const newEdu = [...data.education];
                              newEdu[i].details[j] = e.target.value;
                              handleChange('education', newEdu);
                            }}
                          />
                          <button 
                            onClick={() => {
                              const newEdu = [...data.education];
                              newEdu[i].details.splice(j, 1);
                              handleChange('education', newEdu);
                            }} 
                            className="btn-ghost-danger"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                      <button 
                        onClick={() => {
                          const newEdu = [...data.education];
                          newEdu[i].details.push("");
                          handleChange('education', newEdu);
                        }}
                        className="text-xs font-bold text-blue-600 flex items-center gap-1 mt-1 hover:underline"
                      >
                        <Plus size={12} /> Add Detail
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <button 
              onClick={() => addItem('education', { degree: '', school: '', location: '', date: '', details: [""] })}
              className="premium-button btn-outline w-full shadow-sm"
            >
              <Plus size={16} /> Add Education
            </button>
          </Accordion>

          <Accordion 
            title="Reading, Learning, Creating" 
            icon={<BookOpen size={18} />} 
            isOpen={activeSection === 'RLC'} 
            onClick={() => setActiveSection(activeSection === 'RLC' ? null : 'RLC')}
          >
            {data.readingLearning.map((item, i) => (
              <div key={i} className="p-4 border rounded-lg bg-white mb-4 shadow-sm relative group border-slate-100">
                <button 
                  onClick={() => removeItem('readingLearning', i)}
                  className="absolute top-2 right-2 p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={14} />
                </button>
                <Input label="Category" value={item.category} onChange={(v) => {
                  const newRLC = [...data.readingLearning];
                  newRLC[i].category = v;
                  handleChange('readingLearning', newRLC);
                }} />
                <textarea 
                  className="premium-input text-xs h-24 resize-none mt-2"
                  value={item.text}
                  onChange={(e) => {
                    const newRLC = [...data.readingLearning];
                    newRLC[i].text = e.target.value;
                    handleChange('readingLearning', newRLC);
                  }}
                  placeholder="Description..."
                />
              </div>
            ))}
            <button 
              onClick={() => addItem('readingLearning', { category: '', text: '' })}
              className="premium-button btn-outline w-full shadow-sm"
            >
              <Plus size={16} /> Add Item
            </button>
          </Accordion>

          <Accordion 
            title="Languages" 
            icon={<Languages size={18} />} 
            isOpen={activeSection === 'Languages'} 
            onClick={() => setActiveSection(activeSection === 'Languages' ? null : 'Languages')}
          >
            {data.languages.map((lang, i) => (
              <div key={i} className="grid grid-cols-[1fr,80px,40px] gap-2 mb-3 items-end p-2 border border-slate-50 rounded-lg">
                <div className="space-y-2">
                  <Input label="Language" value={lang.name} onChange={(v) => {
                    const newLang = [...data.languages];
                    newLang[i].name = v;
                    handleChange('languages', newLang);
                  }} />
                  <Input label="Level" value={lang.level} onChange={(v) => {
                    const newLang = [...data.languages];
                    newLang[i].level = v;
                    handleChange('languages', newLang);
                  }} />
                </div>
                <div className="input-group">
                  <label className="input-label">Score (1-5)</label>
                  <input 
                    type="number" 
                    min="0" max="5" 
                    className="premium-input" 
                    value={lang.score} 
                    onChange={(e) => {
                      const newLang = [...data.languages];
                      newLang[i].score = parseInt(e.target.value) || 0;
                      handleChange('languages', newLang);
                    }}
                  />
                </div>
                <button onClick={() => removeItem('languages', i)} className="btn-ghost-danger mb-4">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button 
              onClick={() => addItem('languages', { name: '', level: 'Elementary', score: 1 })}
              className="premium-button btn-outline w-full shadow-sm"
            >
              <Plus size={16} /> Add Language
            </button>
          </Accordion>
        </div>
        
        <div className="p-4 border-t bg-white text-center">
            <p className="text-[10px] text-slate-400 font-medium">DESIGNED & DEVELOPED WITH ❤️</p>
        </div>
      </div>

      {/* CV Preview Section */}
      <div className="flex-1 p-4 md:p-12 overflow-y-auto bg-slate-100 flex justify-center">
        <div ref={componentRef} className="cv-container">
          <div className="cv-sidebar">
            <h1 className="vertical-name">{data.name}</h1>
          </div>
          <div className="cv-content">
            {/* Contact Info */}
            <div className="contact-info">
              <ContactItem icon={<Mail size={14} />} text={data.email} />
              <ContactItem icon={<MapPin size={14} />} text={data.location} />
              <ContactItem icon={<Phone size={14} />} text={data.phone} />
              {data.links.map((link, i) => (
                <ContactItem 
                  key={i} 
                  icon={getLinkIcon(link.icon, 14)} 
                  text={formatUrl(link.url)} 
                  link={link.url} 
                />
              ))}
            </div>

            {/* Summary */}
            <div className="section-header">Professional Summary</div>
            <div className="summary-text whitespace-pre-wrap">{data.summary}</div>

            {/* Skills */}
            <div className="section-header">Skills</div>
            <div className="skills-grid">
              {data.skills.map((skill, i) => (
                <div key={i} className="skill-item">{skill}</div>
              ))}
            </div>

            {/* Experience */}
            <div className="section-header">Experience</div>
            {data.experience.map((exp, i) => (
              <div key={i} className="experience-item">
                <div className="item-date">{exp.date}</div>
                <div className="item-title">{exp.title}</div>
                <div className="item-subtitle">{exp.company}{exp.location ? ` | ${exp.location}` : ''}</div>
                <ul className="item-description">
                  {exp.description.map((desc, j) => <li key={j}>{desc}</li>)}
                </ul>
              </div>
            ))}

            {/* Education */}
            <div className="section-header">Education</div>
            {data.education.map((edu, i) => (
              <div key={i} className="education-item">
                <div className="item-date">{edu.date}</div>
                <div className="item-title">{edu.degree}</div>
                <div className="item-subtitle">{edu.school}{edu.location ? ` | ${edu.location}` : ''}</div>
                <ul className="item-description">
                  {edu.details.map((detail, j) => <li key={j} className={detail.toLowerCase().includes('gpa') ? 'font-bold' : ''}>{detail}</li>)}
                </ul>
              </div>
            ))}

            {/* Reading, Learning, Creating */}
            <div className="section-header">Reading, Learning, Creating</div>
            <div className="space-y-2 mt-2">
              {data.readingLearning.map((item, i) => (
                <div key={i} className="text-[0.85rem] leading-snug">
                  {item.category && <span className="font-bold underline mr-2">{item.category}:</span>}
                  <span className="text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div className="section-header">Languages</div>
            <div className="grid grid-cols-2 gap-x-12 gap-y-2 mt-2">
              {data.languages.map((lang, i) => (
                <div key={i} className="language-item">
                  <div className="flex justify-between items-end">
                    <span className="language-name">{lang.name}</span>
                    <span className="language-level">{lang.level}</span>
                  </div>
                  <div className="progress-bar">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <div key={s} className={`progress-segment ${s > lang.score ? 'empty' : ''}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 1024px) {
           .editor-sidebar {
             width: 100%;
             max-height: 50vh;
           }
        }
        @media (max-width: 768px) {
          .cv-container {
            width: 100%;
            margin: 0;
            box-shadow: none;
          }
          .vertical-name {
            font-size: 3rem;
          }
          .cv-sidebar {
            width: 60px;
          }
        }
      `}} />
    </div>
  );
}

function Accordion({ title, icon, children, isOpen, onClick }) {
  return (
    <div className={`accordion-item ${isOpen ? 'open ring-1 ring-blue-100 shadow-md' : ''}`}>
      <button className="accordion-header" onClick={onClick}>
        <div className="flex items-center gap-3">
          <span className={`${isOpen ? 'text-blue-600 scale-110' : 'text-slate-400'} transition-all duration-300`}>{icon}</span>
          <span className={`${isOpen ? 'font-bold text-slate-900 font-heading' : 'font-medium'}`}>{title}</span>
        </div>
        <ChevronDown 
          className={`accordion-icon ${isOpen ? 'text-blue-500' : ''}`} 
          size={18} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="accordion-content border-t border-slate-50">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Input({ label, value, onChange, placeholder }) {
  return (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <input 
        className="premium-input focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || `Enter ${label}...`}
      />
    </div>
  );
}

const formatUrl = (url) => {
  return url.replace('https://', '').replace('http://', '').replace(/\/$/, '').replace(/^www\./, '');
};

const getLinkIcon = (name, size) => {
  switch (name) {
    case 'github': return <Github size={size} />;
    case 'globe': return <Globe size={size} />;
    case 'linkedin': return <Linkedin size={size} />;
    case 'twitter': return <Twitter size={size} />;
    case 'mail': return <Mail size={size} />;
    default: return <ExternalLink size={size} />;
  }
};

function ContactItem({ icon, text, link }) {
  const content = (
    <div className="contact-item">
      <span className="text-red-800">{icon}</span>
      <span className="truncate max-w-[200px]">{text}</span>
    </div>
  );
  return link ? <a href={link} target="_blank" rel="noopener noreferrer">{content}</a> : content;
}

export default App;
