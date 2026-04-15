const Experience = () => {
  return (
    <section id="experience" className="py-20 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Accomplishments */}
          <div>
            <div className="mb-10">
              <h3 className="section-subheading">Certifications & Learning</h3>
              <h2 className="section-heading">Accomplishments</h2>
              <div className="gradient-line"></div>
            </div>

            <div className="space-y-4">
              <div className="card p-5 group flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-400 mt-1">
                  🏆
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-200 group-hover:text-white transition-colors">IBM-Enterprise Design Thinking Practitioner</h4>
                  <p className="text-sm text-gray-400 mt-1">IBM Certification for design thinking methodologies.</p>
                </div>
              </div>

              <div className="card p-5 group flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-400 mt-1">
                  🎓
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-200 group-hover:text-white transition-colors">ComedKares Workshop</h4>
                  <p className="text-sm text-gray-400 mt-1">Participated in technical skill development workshop.</p>
                </div>
              </div>

              <div className="card p-5 group flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-400 mt-1">
                  💻
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-200 group-hover:text-white transition-colors">VTricks</h4>
                  <p className="text-sm text-gray-400 mt-1">Modules: Java & SQL, Database Design</p>
                </div>
              </div>
            </div>
          </div>

          {/* Involvement */}
          <div>
            <div className="mb-10">
              <h3 className="section-subheading">Extracurricular</h3>
              <h2 className="section-heading">Involvement</h2>
              <div className="gradient-line"></div>
            </div>

            <div className="space-y-6">
              
              <div className="relative pl-6 border-l-2 border-primary-500/30">
                <div className="absolute w-3 h-3 bg-primary-500 rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(90,98,245,0.8)]"></div>
                <h4 className="text-xl font-bold">Smart India Hackathon (SIH) 2024</h4>
                <div className="text-sm text-primary-400 mb-2 font-medium">Phase 1 Participant</div>
                <p className="text-gray-400 text-sm">Collaborated with a team to brainstorm and develop innovative solutions for real-world problems during the national level hackathon.</p>
              </div>

              <div className="relative pl-6 border-l-2 border-primary-500/30">
                <div className="absolute w-3 h-3 bg-primary-500 rounded-full -left-[7px] top-1.5"></div>
                <h4 className="text-xl font-bold">Ideathons by Microsoft & IBM</h4>
                <div className="text-sm text-primary-400 mb-2 font-medium">Participant</div>
                <p className="text-gray-400 text-sm">Engaged in conceptualizing and presenting technology-driven solutions to industry experts.</p>
              </div>

              <div className="relative pl-6 border-l-2 border-primary-500/30">
                <div className="absolute w-3 h-3 bg-primary-500 rounded-full -left-[7px] top-1.5"></div>
                <h4 className="text-xl font-bold">SHE Innovates</h4>
                <div className="text-sm text-primary-400 mb-2 font-medium">VTUVRIF</div>
                <p className="text-gray-400 text-sm">Active participant in the initiative fostering innovation and technical excellence among women engineers.</p>
              </div>

            </div>
          </div>

        </div>
        
      </div>
    </section>
  );
};

export default Experience;
