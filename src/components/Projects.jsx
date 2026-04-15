const Projects = () => {
  return (
    <section id="projects" className="py-20 relative z-10 bg-dark-800/50">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="mb-12">
          <h3 className="section-subheading">My Work</h3>
          <h2 className="section-heading">Featured Projects</h2>
          <div className="gradient-line"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Project Card */}
          <div className="card group cursor-pointer p-0 overflow-hidden flex flex-col h-full">
            <div className="h-48 border-b border-white/5 relative overflow-hidden bg-gradient-to-br from-dark-800 to-dark-900 group-hover:from-dark-700 group-hover:to-primary-900/30 transition-colors flex items-center justify-center">
              {/* Abstract project cover */}
              <svg className="w-24 h-24 text-white/5 group-hover:text-primary-500/20 group-hover:scale-110 transition-all duration-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 2H3c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 18H3V4h18v16zM11 6h2v12h-2zm-4 4h2v8H7zm8-8h2v16h-2z" />
              </svg>
              
              <div className="absolute inset-0 bg-gradient-to-t from-dark-800 to-transparent opacity-80"></div>
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex gap-2 mb-4">
                <span className="badge text-xs">JavaScript</span>
                <span className="badge text-xs">Web Dev</span>
              </div>
              
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary-400 transition-colors">
                Online College Management System
              </h3>
              
              <p className="text-gray-400 text-sm mb-6 flex-grow">
                A comprehensive web application to streamline college operations, manage student records, and facilitate communication between faculty and students.
              </p>
              
              <div className="flex items-center gap-4 text-sm font-semibold text-primary-400 group-hover:text-primary-300">
                <span>View Details</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </div>

          {/* Placeholder for future projects */}
          <div className="card border border-white/5 border-dashed flex flex-col items-center justify-center text-center p-8 h-full min-h-[350px]">
            <div className="w-16 h-16 rounded-full bg-dark-800 flex items-center justify-center mb-4 text-gray-500">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-300 mb-2">More Projects Coming Soon</h3>
            <p className="text-gray-500 text-sm">Currently working on new and exciting web experiences.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
