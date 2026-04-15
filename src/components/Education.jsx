const Education = () => {
  return (
    <section id="education" className="py-20 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="mb-12 text-center md:text-left">
          <h3 className="section-subheading">Academic Background</h3>
          <h2 className="section-heading">Education</h2>
          <div className="gradient-line mx-auto md:mx-0"></div>
        </div>

        <div className="relative border-l border-white/10 ml-3 md:ml-0 md:pl-0 space-y-12">
          
          {/* Degree */}
          <div className="relative pl-8 md:pl-0">
            <div className="hidden md:block absolute left-1/2 -ml-px w-px h-full bg-white/10 top-0"></div>
            
            <div className="md:flex items-center justify-between w-full">
              <div className="md:w-5/12 text-left md:text-right md:pr-12 mb-4 md:mb-0">
                <h4 className="text-2xl font-bold text-primary-300">B.E. Information Technology</h4>
                <p className="text-gray-400 text-lg mt-1">Sambhram Institute of Technology</p>
                <p className="text-gray-500 mt-2 flex items-center md:justify-end gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  Bangalore
                </p>
              </div>
              
              <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary-500 border-4 border-dark-900 shadow-[0_0_15px_rgba(90,98,245,0.5)] z-10 mt-1 md:mt-0"></div>
              
              <div className="md:w-5/12 md:pl-12">
                <div className="card">
                  <div className="flex justify-between items-start mb-4">
                    <span className="badge">Expected: Aug 2027</span>
                  </div>
                  <div className="bg-dark-900/50 rounded-lg p-4 inline-block border border-white/5">
                    <span className="text-gray-400 text-sm block mb-1">Current CGPA</span>
                    <span className="text-2xl font-bold text-white">8.45</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PUC */}
          <div className="relative pl-8 md:pl-0">
            <div className="hidden md:block absolute left-1/2 -ml-px w-px h-full bg-white/10 top-0"></div>
            
            <div className="md:flex items-center justify-between w-full flex-row-reverse">
              <div className="md:w-5/12 text-left md:pl-12 mb-4 md:mb-0">
                <h4 className="text-2xl font-bold text-primary-300">Pre-University (PUC)</h4>
                <p className="text-gray-400 text-lg mt-1">Government Girls P U College</p>
                <p className="text-gray-500 mt-2 flex items-center gap-2">
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  Bangalore
                </p>
              </div>
              
              <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-dark-700 border-4 border-dark-900 z-10 mt-1 md:mt-0"></div>
              
              <div className="md:w-5/12 text-left md:text-right md:pr-12 md:flex md:justify-end">
                <div className="card w-full md:w-auto md:min-w-[250px]">
                  <div className="bg-dark-900/50 rounded-lg p-4 mb-3 border border-white/5 md:text-right">
                    <span className="text-gray-400 text-sm block mb-1">PUC Percentage</span>
                    <span className="text-2xl font-bold text-white">84.53%</span>
                  </div>
                  <div className="bg-dark-900/50 rounded-lg p-4 border border-white/5 md:text-right">
                    <span className="text-gray-400 text-sm block mb-1">SSLC Percentage</span>
                    <span className="text-lg font-semibold text-gray-300">79%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;
