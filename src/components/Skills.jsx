const Skills = () => {
  const skills = [
    { name: 'HTML5', category: 'Frontend', icon: '🌐', level: '90%' },
    { name: 'CSS3 / Tailwind', category: 'Frontend', icon: '🎨', level: '85%' },
    { name: 'JavaScript', category: 'Frontend', icon: '⚡', level: '80%' },
    { name: 'React.js', category: 'Frontend', icon: '⚛️', level: '75%' },
    { name: 'Java Programming', category: 'Backend/Core', icon: '☕', level: '85%' },
    { name: 'C Programming', category: 'Core', icon: '🖨️', level: '80%' },
    { name: 'SQL / Databases', category: 'Backend', icon: '🗄️', level: '75%' },
  ];

  return (
    <section id="skills" className="py-20 relative z-10 bg-dark-800/50">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="mb-12">
          <h3 className="section-subheading">My Toolkit</h3>
          <h2 className="section-heading">Technical Skills</h2>
          <div className="gradient-line"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div key={index} className="card group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-2xl border border-white/5 group-hover:border-primary-500/30 transition-colors">
                  {skill.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{skill.name}</h4>
                  <span className="text-xs text-primary-400">{skill.category}</span>
                </div>
              </div>
              
              <div className="w-full bg-dark-900 rounded-full h-1.5 mb-1 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-primary-600 to-primary-400 h-1.5 rounded-full relative"
                  style={{ width: skill.level }}
                >
                  <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/20 blur-[2px]"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Skills;
