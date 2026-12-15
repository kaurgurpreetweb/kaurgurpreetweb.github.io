import React from 'react';

export default function Skills() {
  const skillCategories = [
  // Frontend Core
  {
    heading: 'Frontend Core',
    skills: [
      { name: 'HTML5', level: 'Expert' },
      { name: 'CSS3', level: 'Expert' },
      { name: 'JavaScript (ES6+)', level: 'Advanced' },
      { name: 'jQuery', level: 'Advanced' },
      { name: 'Sass (SCSS)', level: 'Advanced' },
      { name: 'TypeScript', level: 'Proficient' },
    ],
  },

  // Frameworks & Libraries
  {
    heading: 'Frameworks & Libraries',
    skills: [
      { name: 'React.js', level: 'Intermediate' },
      { name: 'React Hooks', level: 'Intermediate' },
      { name: 'React Router', level: 'Intermediate' },
      { name: 'Context API', level: 'Intermediate' },
      { name: 'Redux', level: 'Basics' },
      { name: 'Redux Toolkit', level: 'Basics' },
      { name: 'State Management', level: 'Intermediate' },
      { name: 'Next.js', level: 'Basics' },
      { name: 'Tailwind CSS', level: 'Advanced' },
      { name: 'Bootstrap 3/4/5', level: 'Proficient' },
    ]
  },

  // Advanced Frontend Architecture
   {
    heading: 'Advanced Frontend Architecture',
    skills: [
  { name: 'Micro Frontend (MFE) Architecture', level: 'Basics' },
  { name: 'Reusable Components', level: 'Advanced' },
  { name: 'Component-Based Architecture', level: 'Intermediate' },
  { name: 'Design Systems', level: 'Basics' },
  { name: 'Webpack', level: 'Basics' },
  { name: 'Webpack Module Federation', level: 'Basics' },
  // { name: 'Monorepo Management', level: 'Basics' },
  // { name: 'Shared Module Configuration', level: 'Basics' },
  { name: 'MFE Navigation & Data Sharing', level: 'Basics' },
  { name: 'Managing Multiple React MFE Versions', level: 'Basics' },
  { name: 'Micro Frontend Integration', level: 'Basics' },
    ]
  },

  // Web Development & Performance
   {
    heading: 'Web Development & Performance',
    skills: [
      { name: 'React.memo', level: 'Intermediate' },
      { name: 'useMemo', level: 'Intermediate' },
      { name: 'useCallback', level: 'Intermediate' },
      { name: 'Responsive Web Design', level: 'Advanced' },
      { name: 'Mobile-First Design', level: 'Advanced' },
      { name: 'Cross-Browser Compatibility', level: 'Advanced' },
      { name: 'Web Accessibility (WCAG)', level: 'Intermediate' },
      { name: 'Core Web Vitals', level: 'Intermediate' },
      { name: 'React Performance Optimization', level: 'Intermediate' },
      { name: 'Code Splitting & Lazy Loading', level: 'Intermediate' },
      // { name: 'Dynamic Caching', level: 'Basics' },
    ]
  },

  // Testing
   {
    heading: 'Testing',
    skills: [
  { name: 'Jest', level: 'Basics' },
  { name: 'React Testing Library', level: 'Basics' },
    ]
  },

  // API & Backend Integration
   {
    heading: 'API & Backend Integration',
    skills: [
  { name: 'REST API Integration', level: 'Intermediate' },
  { name: 'Frontend Security', level: 'Basics' },
  { name: 'XSS Prevention', level: 'Basics' },
  { name: 'Secure API Integration', level: 'Intermediate' },
  { name: 'Axios', level: 'Intermediate' },
  { name: 'Fetch API', level: 'Intermediate' },
  { name: 'JSON', level: 'Advanced' },
  { name: 'Third-Party Application Integration', level: 'Intermediate' },
  { name: 'Node.js', level: 'Basics' },
  { name: 'Express.js', level: 'Basics' },
  { name: 'Laravel Blade', level: 'Proficient' },
  { name: 'WordPress', level: 'Proficient' },
  { name: 'SEO Implementation', level: 'Intermediate' },
    ]
  },

  // Tools, Version Control & CI/CD
   {
    heading: 'Tools, Version Control & CI/CD',
    skills: [
  { name: 'Git', level: 'Intermediate' },
  { name: 'GitHub', level: 'Intermediate' },
  { name: 'GitHub Actions (CI/CD)', level: 'Basics' },
  // { name: 'GitLab CI/CD', level: 'Basics' },
  // { name: 'Jenkins', level: 'Basics' },
  // { name: 'Azure DevOps', level: 'Basics' },
  { name: 'Agile', level: 'Proficient' },
  { name: 'Vite', level: 'Proficient' },
  { name: 'npm', level: 'Intermediate' },
  { name: 'VS Code', level: 'Advanced' },
  { name: 'Chrome DevTools', level: 'Proficient' },
  { name: 'Figma', level: 'Proficient' },
  { name: 'Adobe XD', level: 'Proficient' },
    ]
  },

  // Server & Infrastructure
  //  {
  //   heading: 'Server & Infrastructure',
  //   skills: [
  // { name: 'Nginx Performance Tuning', level: 'Basics' },
  // { name: 'IIS Performance Tuning', level: 'Basics' },
  //   ]
  // },

  // AI Developer Workflows
   {
    heading: 'AI Developer Workflows',
    skills: [
  { name: 'ChatGPT', level: 'Advanced' },
  { name: 'Claude', level: 'Proficient' },
  { name: 'Google Gemini', level: 'Proficient' },
  { name: 'AI-Assisted Coding', level: 'Advanced' },
  { name: 'AI-Assisted Debugging', level: 'Advanced' },
  { name: 'AI-Based Code Optimization', level: 'Proficient' },
    ]
  },


  ];

  return (
    <section id="skills" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Heading */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            My <span className="text-cyan-400">Skills</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">Technologies and tools I work with</p>
        </div>

        {/* Skills Grid */}
        <div className="gap-4">
          {skillCategories.map((category) => (
            <div key={category.heading}>
              <h3 className='mb-4 text-2xl font-bold mt-5'>{category.heading}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mb-5 border-b-2 border-zinc-500 pb-5">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="bg-slate-900 border border-slate-800 p-5 rounded-xl hover:border-cyan-500/50 transition-all flex flex-col justify-between group">
                    <span className="text-white font-semibold group-hover:text-cyan-400 transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-xs text-slate-500 mt-2">{skill.level}</span>
                  </div>
                
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}